const chapters = [
  {n:1,title:"O Início",text:`A história começa com Kayle, um jovem espadachim que sonha em se tornar o maior herói do mundo. Para alcançar seu objetivo, ele parte de casa e inicia uma jornada que o levará até a montanha onde vive Drethar, o homem mais poderoso que já conheceu.`},
  {n:2,title:"O Aprendiz",text:`Ao encontrar Drethar, Kayle é derrotado com facilidade. Quando um demônio surge e o captura, Drethar decide salvá-lo sob uma condição: Kayle deverá se tornar seu aluno. Mesmo como aprendiz, Kayle mantém seu sonho de superar o Arquimago.`},
  {n:3,title:"A Jornada",text:`O caminho leva Drethar e Kayle até o passado da família. Aether, irmão de Drethar e um dos maiores heróis do mundo, pede ajuda. Lumi entra para a jornada, e acontecimentos antigos começam a voltar à superfície.`},
  {n:4,title:"O Retorno do Passado",text:`Uma figura misteriosa surge, Aether é levado e a jornada ganha um novo objetivo. Entre cidades, tavernas, batalhas e alianças improváveis, o grupo descobre que o passado de Drethar é muito mais perigoso do que imaginava.`},
  {n:5,title:"A Magia Absoluta",text:`Billy, o corvo de Drethar, revela que é muito mais importante do que aparenta. A Magia Absoluta, ligada à família, pode alterar o destino do mundo. O grupo parte para enfrentar uma ameaça que deveria estar morta.`},
  {n:6,title:"O Último Arquimago",text:`A batalha final coloca Drethar, Aether e seus aliados contra o pai dos irmãos. A Magia Absoluta é usada até o limite. Drethar escolhe proteger Kayle e deixa para trás seu maior legado: a chance de seu aprendiz construir um futuro diferente.`},
];

const chapterWrap=document.querySelector("#chapters"), title=document.querySelector("#chapterTitle"), text=document.querySelector("#chapterText");
const likeBtn=document.querySelector("#likeBtn"), likeCount=document.querySelector("#likeCount"), commentForm=document.querySelector("#commentForm"), commentList=document.querySelector("#commentList");
let currentChapter=1;

chapters.forEach(c=>{
  const b=document.createElement("button"); b.className="chapter-btn"; b.textContent=`Capítulo ${c.n} — ${c.title}`;
  b.onclick=()=>loadChapter(c.n); chapterWrap.appendChild(b);
});

function loadChapter(n){
  currentChapter=n; const c=chapters.find(x=>x.n===n);
  title.textContent=`Capítulo ${c.n} — ${c.title}`;
  text.innerHTML=`<p>${c.text}</p>`;
  document.querySelectorAll(".chapter-btn").forEach((b,i)=>b.classList.toggle("active",i===n-1));
  updateLikes(); renderComments();
  document.querySelector("#readingBox").scrollIntoView({behavior:"smooth",block:"start"});
}
function likeKey(){return `drethar-likes-${currentChapter}`}
function updateLikes(){likeCount.textContent=localStorage.getItem(likeKey())||0; likeBtn.classList.toggle("liked",localStorage.getItem(likeKey()+"-me")==="1");}
likeBtn.onclick=()=>{let n=Number(localStorage.getItem(likeKey())||0);if(localStorage.getItem(likeKey()+"-me")==="1"){n=Math.max(0,n-1);localStorage.removeItem(likeKey()+"-me")}else{n++;localStorage.setItem(likeKey()+"-me","1")}localStorage.setItem(likeKey(),n);updateLikes()};

function commentsKey(){return `drethar-comments-${currentChapter}`}
function renderComments(){
  const arr=JSON.parse(localStorage.getItem(commentsKey())||"[]");
  commentList.innerHTML=arr.length?arr.map(c=>`<div class="comment"><strong>${escapeHtml(c.name)}</strong><p>${escapeHtml(c.text)}</p></div>`).join(""):"<p class='small'>Ainda não há comentários.</p>";
}
commentForm.onsubmit=e=>{
  e.preventDefault();
  const arr=JSON.parse(localStorage.getItem(commentsKey())||"[]");
  arr.push({name:commentName.value.trim(),text:commentText.value.trim()});
  localStorage.setItem(commentsKey(),JSON.stringify(arr)); commentForm.reset(); renderComments();
};
function escapeHtml(s){return s.replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[m]))}

const data={
 drethar:["Drethar","O Último Arquimago","O homem mais poderoso da obra. Viveu isolado em uma montanha e carregou uma reputação de vilão. Tornou-se mestre de Kayle e, no fim, sacrificou-se para protegê-lo. Seus poderes incluem os quatro elementos, escuridão, manipulação temporal e a Magia Absoluta."],
 kayle:["Kayle","O Jovem Espadachim","Saiu de casa para se tornar o maior herói do mundo. Começa com uma espada flamejante e evolui durante a jornada, chegando a manifestar uma lâmina de escuridão na batalha final. O legado de Drethar passa para ele."],
 aether:["Aether","O Herói da Luz","Irmão de Drethar e um dos maiores heróis de sua geração. Domina a luz em um nível extraordinário e luta ao lado do irmão contra o próprio pai. Sobrevive à batalha final."],
 lumi:["Lumi","Jovem Heroína","Aprendiz de Aether, veloz e habilidosa com a luz. Protege seus aliados e demonstra grande potencial ao longo da jornada."],
 balthor:["Balthor","O Monge","Um dos dez heróis mais fortes. Usa sua Aura de Buda e combate com enorme força física. Começa como adversário de Kayle e posteriormente se torna aliado do grupo."],
 billy:["Billy","O Corvo","Companheiro de Drethar. Além de conseguir falar, guarda um segredo ligado à Magia Absoluta e à linhagem da família. Sua segurança é uma das maiores prioridades de Drethar."],
 velha:["A Velha","Companheira do passado","Uma antiga conhecida da família. Apesar de sua aparência tranquila, possui velocidade e habilidade excepcionais com duas adagas e participa da batalha contra o pai dos irmãos."],
 pai:["O Pai","A origem da escuridão","O pai de Drethar e Aether, um homem responsável por espalhar caos e desespero. Após ser dado como morto, retorna como a maior ameaça enfrentada pelo grupo."]
};
const modal=document.querySelector("#modal"), modalBody=document.querySelector("#modalBody");
document.querySelectorAll("[data-modal]").forEach(b=>b.onclick=()=>{
 const d=data[b.dataset.modal]; modalBody.innerHTML=`<p class="eyebrow">PERSONAGEM</p><h2>${d[0]}</h2><h3>${d[1]}</h3><p>${d[2]}</p>`;modal.classList.add("show");
});
document.querySelector("#closeModal").onclick=()=>modal.classList.remove("show");
modal.onclick=e=>{if(e.target===modal)modal.classList.remove("show")};

loadChapter(1);
