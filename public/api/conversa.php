<?php
declare(strict_types=1);
/*
 * Dovia.si · conversa pública com o Dovia (modo vendedor).
 * Só POST da própria origem (dovia.si). A chave e os contadores ficam FORA do public_html:
 *   /home/<conta>/domains/dovia.si/private/dovia-si-config.php   (chave xAI, modelo)
 *   /home/<conta>/domains/dovia.si/private/conversa/             (contadores por IP anonimizado e total do dia)
 * Não guarda conversas. Só contadores (hash diário do IP, sem o IP).
 */

const ORIGENS = ['dovia.si'];
const MAX_MSGS = 10;          // histórico que o cliente pode enviar
const MAX_TXT = 800;          // caracteres por mensagem
const MAX_TOTAL = 6000;       // caracteres no histórico inteiro
const LIM_HORA = 20;          // mensagens por IP por hora
const LIM_DIA = 60;           // mensagens por IP por dia
const LIM_GLOBAL_DIA = 500;   // pedidos ao modelo por dia (todos os visitantes)
const MAX_TOKENS = 450;

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: same-origin');

function sair(int $c, array $d): never { http_response_code($c); echo json_encode($d, JSON_UNESCAPED_UNICODE); exit; }
function falha(int $c, string $m): never { sair($c, ['ok' => false, 'erro' => $m]); }

function privado(string $rel = ''): string { return dirname(__DIR__, 2) . '/private' . ($rel === '' ? '' : '/' . ltrim($rel, '/')); }
function dev(): bool { return PHP_SAPI === 'cli-server' && getenv('DOVIA_SI_DEV') === '1'; }

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') { header('Allow: POST'); falha(405, 'Método não permitido.'); }

/* Mesma origem: Origin (ou Referer, se não houver Origin) tem de ser dovia.si. */
$host = static function (?string $u): string { $h = $u ? parse_url($u, PHP_URL_HOST) : ''; return is_string($h) ? strtolower($h) : ''; };
$ok = ORIGENS; if (dev() && getenv('DOVIA_SI_DEV_HOST')) $ok[] = getenv('DOVIA_SI_DEV_HOST');
$o = $host($_SERVER['HTTP_ORIGIN'] ?? null); $r = $host($_SERVER['HTTP_REFERER'] ?? null);
if (!in_array($o, $ok, true) && !($o === '' && in_array($r, $ok, true))) falha(403, 'Origem não autorizada.');
if (stripos((string)($_SERVER['CONTENT_TYPE'] ?? ''), 'application/json') !== 0) falha(415, 'Formato não suportado.');

$bruto = file_get_contents('php://input', false, null, 0, 20001);
if ($bruto === false || strlen($bruto) > 20000) falha(413, 'Mensagem demasiado longa.');
$c = json_decode($bruto, true);
$lista = is_array($c) && isset($c['mensagens']) && is_array($c['mensagens']) ? array_slice(array_values($c['mensagens']), -MAX_MSGS) : null;
if (!$lista) falha(400, 'Conversa vazia.');
$msgs = []; $total = 0;
foreach ($lista as $m) {
    if (!is_array($m)) falha(400, 'Mensagem inválida.');
    $papel = ($m['papel'] ?? '') === 'dovia' ? 'assistant' : (($m['papel'] ?? '') === 'visitante' ? 'user' : '');
    $t = trim(str_replace("\0", '', (string)($m['texto'] ?? '')));
    if ($papel === '' || $t === '') falha(400, 'Mensagem inválida.');
    if (mb_strlen($t) > MAX_TXT) falha(413, 'Mensagem demasiado longa. Máximo ' . MAX_TXT . ' caracteres.');
    $total += mb_strlen($t);
    $msgs[] = ['role' => $papel, 'content' => $t];
}
if ($total > MAX_TOTAL) falha(413, 'A conversa ficou longa. Recomece ou escreva para agente@dovia.si.');
if (end($msgs)['role'] !== 'user') falha(400, 'Falta a sua mensagem.');

$cfgf = privado('dovia-si-config.php');
$cfg = is_file($cfgf) ? (require $cfgf) : [];
$chave = (string)($cfg['xai_api_key'] ?? '');
if ($chave === '') falha(503, 'A conversa está indisponível. Escreva para agente@dovia.si.');

/* Limites: por IP (hash diário com sal, nunca o IP) e teto global diário. */
function contar(string $nome, int $limite, int $janela): bool {
    $dir = privado('conversa');
    if (!is_dir($dir) && !@mkdir($dir, 0700, true) && !is_dir($dir)) return false;
    $f = $dir . '/' . $nome . '.json';
    $novo = !is_file($f);
    $h = @fopen($f, 'c+'); if (!$h) return false;
    if ($novo) @chmod($f, 0600);
    flock($h, LOCK_EX);
    $agora = time();
    $v = json_decode((string)stream_get_contents($h), true);
    $v = is_array($v) ? array_values(array_filter($v, fn($t) => is_int($t) && $t > $agora - $janela)) : [];
    $passa = count($v) < $limite;
    if ($passa) $v[] = $agora;
    ftruncate($h, 0); rewind($h); fwrite($h, json_encode($v)); fflush($h);
    flock($h, LOCK_UN); fclose($h);
    return $passa;
}
function sal(): string {
    $f = privado('conversa/.sal');
    if (!is_file($f)) { @mkdir(dirname($f), 0700, true); @file_put_contents($f, bin2hex(random_bytes(32))); @chmod($f, 0600); }
    return (string)@file_get_contents($f);
}
function arrumar(): void {   // apaga contadores com mais de 2 dias (1 vez em ~50 pedidos)
    if (random_int(1, 50) !== 1) return;
    foreach (glob(privado('conversa/*.json')) ?: [] as $f) if (filemtime($f) < time() - 172800) @unlink($f);
}
$ip = (string)($_SERVER['REMOTE_ADDR'] ?? '');
$id = substr(hash('sha256', sal() . '|' . gmdate('Y-m-d') . '|' . $ip), 0, 24);
if (!contar('ip-' . $id, LIM_HORA, 3600) || !contar('ipd-' . $id, LIM_DIA, 86400))
    falha(429, 'Chegou ao limite de conversa por agora. Para continuar, escreva para agente@dovia.si.');
if (!contar('global-' . gmdate('Y-m-d'), LIM_GLOBAL_DIA, 86400))
    falha(429, 'Hoje a conversa já teve muita procura. Escreva para agente@dovia.si e respondemos.');
arrumar();

define('DOVIA_SI', true);
require __DIR__ . '/_sistema.php';
$corpo = [
    'model' => (string)($cfg['modelo'] ?? 'grok-4.20-0309-non-reasoning'),
    'messages' => array_merge([['role' => 'system', 'content' => SISTEMA]], $msgs),
    'max_tokens' => MAX_TOKENS,
    'temperature' => 0.3,
];
$ch = curl_init((string)($cfg['api_url'] ?? 'https://api.x.ai/v1/chat/completions'));
curl_setopt_array($ch, [
    CURLOPT_POST => true, CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 40, CURLOPT_CONNECTTIMEOUT => 8,
    CURLOPT_HTTPHEADER => ['Content-Type: application/json', 'Authorization: Bearer ' . $chave],
    CURLOPT_POSTFIELDS => json_encode($corpo, JSON_UNESCAPED_UNICODE),
]);
$resp = curl_exec($ch); $cod = (int)curl_getinfo($ch, CURLINFO_RESPONSE_CODE); curl_close($ch);
$d = is_string($resp) ? json_decode($resp, true) : null;
$texto = trim((string)($d['choices'][0]['message']['content'] ?? ''));
if ($cod !== 200 || $texto === '') { error_log('dovia.si conversa: xAI ' . $cod); falha(502, 'Não consegui responder agora. Tente daqui a pouco ou escreva para agente@dovia.si.'); }

$saida = ['ok' => true, 'resposta' => $texto];
if (dev()) $saida['uso'] = $d['usage'] ?? null;   // só no servidor de testes local
sair(200, $saida);
