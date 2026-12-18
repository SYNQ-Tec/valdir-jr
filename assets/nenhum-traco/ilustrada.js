const $ = id => document.getElementById(id);
const panel = $('edicao-ilustrada');
const canvas = $('qi-canvas');
const nativeReader = $('leitura');
const index = $('qi-index');
const jump = $('qi-jump');
const prev = $('qi-prev'), next = $('qi-next');
const actPages = [5,14,21,29,39];
const contents = [[2, "Peso Falso da Razão", 6], [2, "O Mundo É Como um Ovo", 7], [2, "Abracadabra", 8], [2, "Totalmente por Fora", 9], [2, "A Jaula Aberta", 10], [2, "Silêncio", 11], [2, "Entre Extremos", 12], [2, "Os Sonhos dos Outros", 13], [2, "Muros Invisíveis", 15], [2, "Um Garoto Perdido na Guerra", 16], [2, "O Preço do Progresso", 17], [2, "Passagem pra Marte", 18], [2, "Morte Antes da Vida", 19], [2, "Há uma Selva Lá Fora", 20], [2, "Era Quase o Fim", 22], [2, "O Mundo Cai em Mim", 23], [2, "O Meu Tempo", 24], [2, "Mil Anos Como um Dia", 25], [2, "Nunca", 26], [2, "Alma Embriagada", 27], [2, "O Lugarejo Não Me Quis", 30], [2, "Lenta Aflição", 31], [2, "Reino dos Ausentes", 32], [2, "Dia em Branco", 34], [2, "Perecer", 36], [2, "Caminho o Tempo sem Me Ancorar", 37], [2, "Um Dia Destes", 38], [2, "Ponte", 40], [2, "Praia Vermelha", 42], [2, "Volta", 43], [2, "De Que Me Importa", 44], [2, "Lugar Melhor", 45]];
const nativeSelect = $('vj-poem-select');
const local = (pt,en,es) => document.documentElement.lang==='en'?en:document.documentElement.lang==='es'?es:pt;
const copyGroups = () => {
  [...jump.querySelectorAll('optgroup')].forEach(g=>g.remove());
  for(const optgroup of nativeSelect.querySelectorAll('optgroup')){
    const g = document.createElement('optgroup');
    g.label = optgroup.label;
    for(const opt of optgroup.children) g.append(new Option(opt.textContent,contents[Number(opt.value)][2]));
    jump.append(g);
  }
};
copyGroups();
const currentAct = i => nativeSelect.options[i]?.parentElement;
for (const [i, poem] of [...nativeReader.querySelectorAll('.vj-poem')].entries()){
  const group = currentAct(i);
  if (!group) continue;
  const label = document.createElement('span');
  label.className='qi-act-label';
  label.dataset.pt='Movimento '+group.dataset.optPt;
  label.dataset.en='Movement '+group.dataset.optEn;
  label.dataset.es='Movimiento '+group.dataset.optEs;
  label.textContent=local(label.dataset.pt,label.dataset.en,label.dataset.es);
  poem.prepend(label);
}
const total=46;
let serial=0, pageNum=1;
const sheets = new Map();
const width = 880, height = 1249;
function load(n) {
  const sheet=Math.floor((n-1)/6)+1;
  if(sheets.has(sheet)) return sheets.get(sheet);
  const img=new Image();
  const pending=new Promise((resolve,reject)=>{
    img.onload=()=>resolve(img);
    img.onerror=()=>reject(Error('Edition image unavailable'));
    img.src=new URL('paginas/'+String(sheet).padStart(2,'0')+'.webp',import.meta.url).href;
  }).catch(err=>{sheets.delete(sheet);throw err;});
  sheets.set(sheet,pending);
  if(sheets.size>3) sheets.delete(sheets.keys().next().value);
  return pending;
}
const hotspots={"2":[[5,10.25,70.892,25.171,2.856,"Leitura em sequência"],[10,10.25,76.939,17.62,2.856,"A Jaula Aberta"],[40,10.25,82.987,6.293,2.856,"Ponte"],[3,10.25,89.034,8.81,2.856,"Sumário"]],"3":[[6,9.535,22.007,83.427,2.352,"Peso Falso da Razão"],[7,9.535,24.862,83.427,2.352,"O Mundo É Como um Ovo"],[8,9.535,27.718,83.427,2.352,"Abracadabra"],[9,9.535,30.574,83.427,2.352,"Totalmente por Fora"],[10,9.535,33.43,83.427,2.352,"A Jaula Aberta"],[11,9.535,36.286,83.427,2.352,"Silêncio"],[12,9.535,39.142,83.427,2.352,"Entre Extremos"],[13,9.535,41.997,83.427,2.352,"Os Sonhos dos Outros"],[15,9.535,50.229,83.427,2.352,"Muros Invisíveis"],[16,9.535,53.085,83.427,2.352,"Um Garoto Perdido na Guerra"],[17,9.535,55.94,83.427,2.352,"O Preço do Progresso"],[18,9.535,58.796,83.427,2.352,"Passagem pra Marte"],[19,9.535,61.652,83.427,2.352,"Morte Antes da Vida"],[20,9.535,64.508,83.427,2.352,"Há uma Selva Lá Fora"],[22,9.535,72.739,83.427,2.352,"Era Quase o Fim"],[23,9.535,75.595,83.427,2.352,"O Mundo Cai em Mim"],[24,9.535,78.451,83.427,2.352,"O Meu Tempo"],[25,9.535,81.307,83.427,2.352,"Mil Anos Como um Dia"],[26,9.535,84.163,83.427,2.352,"Nunca"],[27,9.535,87.019,83.427,2.352,"Alma Embriagada"]],"4":[[30,9.535,22.007,83.427,2.352,"O Lugarejo Não Me Quis"],[31,9.535,24.862,83.427,2.352,"Lenta Aflição"],[32,9.535,27.718,83.427,2.352,"Reino dos Ausentes"],[34,9.535,30.574,83.427,2.352,"Dia em Branco"],[36,9.535,33.43,83.427,2.352,"Perecer"],[37,9.535,36.286,83.427,2.352,"Caminho o Tempo sem Me Ancorar"],[38,9.535,39.142,83.427,2.352,"Um Dia Destes"],[40,9.535,47.373,83.427,2.352,"Ponte"],[42,9.535,50.229,83.427,2.352,"Praia Vermelha"],[43,9.535,53.085,83.427,2.352,"Volta"],[44,9.535,55.94,83.427,2.352,"De Que Me Importa"],[45,9.535,58.796,83.427,2.352,"Lugar Melhor"]],"6":[[2,9.535,88.53,31.464,2.856,"Reabrir a entrada digital"]],"10":[[15,9.535,90.714,25.171,2.856,"Ler Muros Invisíveis"]],"15":[[34,9.535,90.882,21.395,2.856,"Ler Dia em Branco"]],"34":[[35,9.535,89.706,17.62,2.856,"Virar a página"]],"35":[[40,9.535,88.53,11.327,2.856,"Ler Ponte"]],"40":[[41,9.535,87.522,12.586,2.856,"Atravessar"]],"41":[[43,9.535,87.69,11.327,2.856,"Ler Volta"]],"43":[[46,9.535,84.499,36.498,2.856,"Leitura horizontal do terceto"],[45,9.535,90.042,31.464,2.856,"Continuar em Lugar Melhor"]],"45":[[6,9.535,88.53,31.464,2.856,"Voltar ao primeiro soneto"]],"46":[[45,9.296,86.011,31.464,2.856,"Continuar em Lugar Melhor"]]};
function caption(n){
  if (n === 1) return local('Capa original','Original cover','Cubierta original');
  if (n === 2) return local('Entrada e percursos','Opening and reading paths','Entrada y recorridos');
  if (n === 46) return local('Volta: leitura horizontal','Volta: horizontal reading','Volta: lectura horizontal');
  const artwork={28:local('Luz de janela numa parede','Window light on a wall','Luz de una ventana sobre una pared'),33:local('Meio-fio de pedra sob a luz','A stone curb in the light','Un bordillo de piedra bajo la luz')};
  if(artwork[n]) return artwork[n];
  if (n === 3 || n === 4) return local('Sumário','Contents','Índice');
  const act = actPages.indexOf(n);
  if (act>=0) return local('Abertura: ','Movement opener: ','Apertura: ')+nativeSelect.querySelectorAll('optgroup')[act].label;
  return contents.findLast(row=>row[2]<=n)?.[1] || local('Páginas iniciais','Opening pages','Páginas iniciales');
}
function labels(){
  const n=pageNum;
  $('qi-count').value=n+' / '+total;
  jump.value=contents.find(row=>row[2]===n)?.[2]||'';
  canvas.setAttribute('aria-label',local('Página ','Page ','Página ')+n+': '+caption(n));
  prev.disabled=n===1;
  next.disabled=n===total;
  const poem=n===46?contents.findIndex(row=>row[2]===43):contents.findLastIndex(row=>row[2]<=n);
  const opener=actPages.indexOf(n);
  const start=opener<0?poem:contents.findIndex(row=>row[2]>n);
  $('qi-text').href=n>=5&&start>=0?'#poema-'+String(start+1).padStart(2,'0'):'#leitura';
}
function message(state){
  $('qi-alert').dataset.state=state;
  $('qi-alert').textContent=state==='loading'?local('Carregando a página…','Loading page…','Cargando la página…'):
    state==='error'?local('A página ilustrada não carregou. A leitura em texto continua disponível.','The illustrated page could not load. The text version is still available.','No se pudo cargar la página ilustrada. La versión en texto sigue disponible.'):'';
}
async function show(n){
  pageNum=n;
  labels();
  const seq=++serial;
  canvas.hidden=true;
  $('qi-hotspots').replaceChildren();
  $('qi-retry').hidden=true;
  $('qi-stage').setAttribute('aria-busy','true');
  message('loading');
  try{
    const img=await load(n);
    if (seq!==serial) return;
    const slot=(n-1)%6;
    canvas.width=width;
    canvas.height=height;
    canvas.getContext('2d',{alpha:false}).drawImage(img,slot%3*width,Math.floor(slot/3)*height,width,height,0,0,width,height);
    for(const [link,x,y,w,h,label] of hotspots[n]||[]){
      const a=document.createElement('a');
      a.href='#pagina-'+link;
      a.className='qi-turn qi-hotspot';
      a.setAttribute('aria-label',label||caption(link));
      Object.assign(a.style,{left:x+'%',top:y+'%',width:w+'%',height:h+'%'});
      $('qi-hotspots').append(a);
    }
    canvas.hidden=false;
    message('');
  }catch(err){
    if(seq!==serial||err?.name==='RenderingCancelledException') return;
    message('error');
    $('qi-retry').hidden=false;
  }finally{
    if(seq===serial) $('qi-stage').setAttribute('aria-busy','false');
  }
}
function route(){
  const m=location.hash.match(/^#pagina-(\d+)$/);
  const n=m ? Number(m[1]) : 0;
  if(n<1||n>total){
    if(!panel.hidden){
      ++serial;panel.hidden=true;nativeReader.hidden=false;
      const match=location.hash.match(/^#poema-(\d+)$/);
      const target=match?$(match[0].slice(1))?.querySelector('h3'):location.hash==='#leitura'?$('vj-edition-title'):null;
      if (target){target.focus({preventScroll:true});target.scrollIntoView({block:'start'});}
    }
    return;
  }
  const opening=panel.hidden;
  panel.hidden=false;
  nativeReader.hidden=true;
  if(opening) {
    $('qi-title').focus({preventScroll:true});
    panel.scrollIntoView({block:'start'});
  }
  show(n);
}
function go(n){
  if(n<1||n>total||n===pageNum) return;
  history.replaceState(null,'','#pagina-'+n);
  show(n);
  $('qi-stage').scrollIntoView({block:'start'});
}
prev.onclick=()=>go(pageNum-1);
next.onclick=()=>go(pageNum+1);
jump.onchange=()=>{if(jump.value){const n=Number(jump.value);index.open=false;go(n);$('qi-title').focus({preventScroll:true});}};
panel.addEventListener('click',e=>{
  const a=e.target.closest('.qi-turn');
  if(!a||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey) return;
  e.preventDefault();
  index.open=false;
  go(Number(a.hash.slice(8)));
  $('qi-title').focus({preventScroll:true});
});
panel.addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.target.closest('select,summary'))return;
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(pageNum+(e.key==='ArrowRight'?1:-1));}
});
$('qi-retry').onclick=()=>show(pageNum);
document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>{
  copyGroups();labels();message($('qi-alert').dataset.state||'');
}));
window.addEventListener('hashchange',route);
route();
