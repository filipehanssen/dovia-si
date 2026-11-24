export function mountDovia(root, openConversation) {
  const page=root.querySelector('.dv-page'); if(!page)return ()=>{};
  document.documentElement.classList.add('dv-document');
  const theme=root.querySelector('.dv-theme');
  const applyTheme=(value)=>{page.dataset.theme=value;document.documentElement.dataset.theme=value;theme.setAttribute('aria-label',value==='claro'?'Ativar tema escuro':'Ativar tema claro');};
  let previousTheme=document.documentElement.dataset.theme;
  try{applyTheme(localStorage.getItem('dovia-tema')==='claro'?'claro':'escuro');}catch{applyTheme('escuro');}
  const onTheme=()=>{const value=page.dataset.theme==='claro'?'escuro':'claro';applyTheme(value);try{localStorage.setItem('dovia-tema',value)}catch{}};
  theme.addEventListener('click',onTheme);
  const sections=[...root.querySelectorAll('.dv-stage')];
  const nav=[...root.querySelectorAll('.dv-dots a')];
  const progress=root.querySelector('.dv-progress i');
  const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{e.target.classList.toggle('dv-visible',e.isIntersecting);});const center=innerHeight/2;let active=0,distance=Infinity;sections.forEach((s,i)=>{const box=s.getBoundingClientRect();const d=box.top<=center&&box.bottom>=center?0:Math.min(Math.abs(box.top-center),Math.abs(box.bottom-center));if(d<distance){distance=d;active=i;}});nav.forEach((a,i)=>i===active?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));progress.style.width=((active+1)/sections.length*100)+'%';},{threshold:[0,.1,.3,.5,.7],rootMargin:'-5% 0px -5% 0px'});
  sections.forEach(s=>observer.observe(s));page.classList.add('dv-ready');
  const onMode=(event)=>{const button=event.target.closest('[data-mode]');if(!button)return;const coordinated=button.dataset.mode==='coordenado';root.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));const flow=root.querySelector('.dv-token-flow');flow.dataset.coordinated=String(coordinated);const labels=coordinated?['Pedido com contexto','Informação selecionada','Responsabilidade definida']:['Pedido repetido','Documento relido','Trabalho duplicado'];[...flow.children].forEach((el,i)=>el.textContent=labels[i]);root.querySelector('.dv-token-note').textContent=coordinated?'Organizar o fluxo ajuda a evitar repetições desnecessárias. Não representa uma estimativa de poupança.':'O mesmo trabalho pode consumir recursos várias vezes.';};
  root.addEventListener('click',onMode);
  const onContact=(event)=>{if(openConversation&&event.target.closest('.dv-contact')){event.preventDefault();openConversation();}};
  root.addEventListener('click',onContact);
  return ()=>{observer.disconnect();theme.removeEventListener('click',onTheme);root.removeEventListener('click',onMode);root.removeEventListener('click',onContact);document.documentElement.classList.remove('dv-document');if(previousTheme)document.documentElement.dataset.theme=previousTheme;else delete document.documentElement.dataset.theme;};
}
