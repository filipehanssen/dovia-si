const questions = ["A sua empresa implementou inteligência artificial ou os seus colaboradores começaram a utilizá-la por iniciativa própria?", "Quando a IA recomenda uma decisão, o que ela realmente sabe sobre a sua empresa para fazer essa recomendação?", "Se um colaborador sair amanhã, o conhecimento que construiu com a IA fica na empresa ou sai com ele?", "A IA está a melhorar a forma de trabalhar ou apenas a acelerar processos que precisavam de ser repensados?", "Se a IA estiver a repetir trabalho desnecessário, como é que a sua empresa percebe isso?", "Como distingue uma resposta que parece boa de uma resposta que serve realmente o seu negócio?", "O que a sua empresa ainda não perguntou porque acredita que já sabe a resposta?"];
export function mountSolucoes(root) {
 const button=root.querySelector('#ds-next'), question=root.querySelector('#ds-question');
 if(!button||!question)return ()=>{};
 let index=0;
 const next=()=>{ index=(index+1)%questions.length; question.textContent=questions[index]; };
 button.addEventListener('click',next);
 return ()=>button.removeEventListener('click',next);
}
