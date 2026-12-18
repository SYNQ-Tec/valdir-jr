const $ = id => document.getElementById(id);
const panel = $('leitura');
const stage = $('qi-stage');
const pageSelect = $('qi-page');
const canvas = $('qi-canvas');
const nativeReader = $('texto');
const index = $('qi-index');
const jump = $('qi-jump');
const prev = $('qi-prev'), next = $('qi-next');
const actPages = [9,25,39,48,60];
const contents = [[2, "Tekó", 10], [2, "Eu Interior", 11], [2, "Pirata", 12], [2, "Brachy's", 13], [2, "A Aritmética da Invisibilidade", 14], [2, "Não Saber", 15], [2, "Papel de Parede", 16], [2, "Incerteza", 17], [2, "Idem", 18], [2, "A Guerra que Me Habita", 19], [2, "Ira", 20], [2, "Dizer Não", 21], [2, "Distante dos Meus Olhos", 22], [2, "Surto", 23], [2, "Filosofia", 24], [2, "Anauê", 26], [2, "Poucos Segundos", 27], [2, "Ocasionalmente", 28], [2, "Um Dia de Cada Vez", 29], [2, "Mórbida Semelhança", 30], [2, "Muitas Voltas", 31], [2, "Distopia", 32], [2, "Mensagem Alguma", 33], [2, "Vagando pela Noite", 34], [2, "O Começo e o Fim de Tudo", 35], [2, "Escuridão", 36], [2, "Um Dia no Tempo", 37], [2, "Pra Valer", 38], [2, "Circuito Aberto", 40], [2, "Tátil", 41], [2, "Posaúsuba", 42], [2, "Uma Ilha", 43], [2, "Dias de Cão", 44], [2, "Subida da Serra", 45], [2, "Mais Que um Sonho", 46], [2, "Ver por Cima", 47], [2, "Andub", 49], [2, "Eco Vazio", 50], [2, "Discos Voadores", 51], [2, "A Melodia do Vazio", 52], [2, "Grito Porque Preciso", 53], [2, "Insatisfação", 54], [2, "Tem Cada Maluco Nesse Mundo", 55], [2, "Rotulado", 56], [2, "Nosso Mundo", 57], [2, "Olhando para Longe", 58], [2, "Deus", 59], [2, "Momento", 61], [2, "Terrível Viver", 62], [2, "Sol Nascente", 63], [2, "Alternativa", 64], [2, "Estamos N'Água", 65], [2, "Fobia", 66], [2, "Problemas Demais", 67], [2, "Olhos Anfíbios", 68], [2, "A Geometria do Porvir", 69], [2, "Liga", 70], [2, "A Gente Tenta Todo Dia", 71], [2, "Prolixo", 73], [2, "Turva Paisagem", 74], [2, "O Vento Desfaz", 76], [2, "Ybaté", 77]];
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
  label.dataset.pt='Ato '+group.dataset.optPt.replace(' / ',' · ');
  label.dataset.en='Act '+group.dataset.optEn.replace(' / ',' · ');
  label.dataset.es='Acto '+group.dataset.optEs.replace(' / ',' · ');
  label.textContent=local(label.dataset.pt,label.dataset.en,label.dataset.es);
  poem.prepend(label);
}
const total=78;
for(let n=1;n<=total;n++) pageSelect.add(new Option(String(n),String(n)));
let serial=0, pageNum=1;
const sheets = new Map();
const width = 880, height = 1320;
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
const hotspots={"4":[[10,7.056,24.194,85.637,2.772],[11,7.056,28.058,85.637,2.772],[12,7.056,31.922,85.637,2.772],[13,7.056,35.786,85.637,2.772],[14,7.056,39.649,85.637,2.772],[15,7.056,43.513,85.637,2.772],[16,7.056,47.377,85.637,2.772],[17,7.056,51.241,85.637,2.772],[18,7.056,55.104,85.637,2.772],[19,7.056,58.968,85.637,2.772],[20,7.056,62.832,85.637,2.772],[21,7.056,66.696,85.637,2.772],[22,7.056,70.559,85.637,2.772],[23,7.056,74.423,85.637,2.772],[24,7.056,78.287,85.637,2.772],[9,7.056,11.337,24.534,4.536]],"5":[[26,7.056,24.194,85.637,2.772],[27,7.056,28.058,85.637,2.772],[28,7.056,31.922,85.637,2.772],[29,7.056,35.786,85.637,2.772],[30,7.056,39.649,85.637,2.772],[31,7.056,43.513,85.637,2.772],[32,7.056,47.377,85.637,2.772],[33,7.056,51.241,85.637,2.772],[34,7.056,55.104,85.637,2.772],[35,7.056,58.968,85.637,2.772],[36,7.056,62.832,85.637,2.772],[37,7.056,66.696,85.637,2.772],[38,7.056,70.559,85.637,2.772],[25,7.056,11.337,39.107,4.536]],"6":[[40,7.056,24.194,85.637,2.772],[41,7.056,28.058,85.637,2.772],[42,7.056,31.922,85.637,2.772],[43,7.056,35.786,85.637,2.772],[44,7.056,39.649,85.637,2.772],[45,7.056,43.513,85.637,2.772],[46,7.056,47.377,85.637,2.772],[47,7.056,51.241,85.637,2.772],[39,7.056,11.337,47.387,4.536]],"7":[[49,7.056,24.194,85.637,2.772],[50,7.056,28.058,85.637,2.772],[51,7.056,31.922,85.637,2.772],[52,7.056,35.786,85.637,2.772],[53,7.056,39.649,85.637,2.772],[54,7.056,43.513,85.637,2.772],[55,7.056,47.377,85.637,2.772],[56,7.056,51.241,85.637,2.772],[57,7.056,55.104,85.637,2.772],[58,7.056,58.968,85.637,2.772],[59,7.056,62.832,85.637,2.772],[48,7.056,11.337,42.665,4.536]],"8":[[61,7.056,24.194,85.637,2.772],[62,7.056,28.058,85.637,2.772],[63,7.056,31.922,85.637,2.772],[64,7.056,35.786,85.637,2.772],[65,7.056,39.649,85.637,2.772],[66,7.056,43.513,85.637,2.772],[67,7.056,47.377,85.637,2.772],[68,7.056,51.241,85.637,2.772],[69,7.056,55.104,85.637,2.772],[70,7.056,58.968,85.637,2.772],[71,7.056,62.832,85.637,2.772],[73,7.056,66.696,85.637,2.772],[74,7.056,70.559,85.637,2.772],[76,7.056,74.423,85.637,2.772],[77,7.056,78.287,85.637,2.772],[60,7.056,11.848,58.855,3.864]],"9":[[4,42.627,96.09,14.746,1.848]],"10":[[4,42.627,96.09,14.746,1.848]],"11":[[4,42.627,96.09,14.746,1.848]],"12":[[4,42.627,96.09,14.746,1.848]],"13":[[4,42.627,96.09,14.746,1.848]],"14":[[4,42.627,96.09,14.746,1.848]],"15":[[4,42.627,96.09,14.746,1.848]],"16":[[4,42.627,96.09,14.746,1.848]],"17":[[4,42.627,96.09,14.746,1.848]],"18":[[4,42.627,96.09,14.746,1.848]],"19":[[4,42.627,96.09,14.746,1.848]],"20":[[4,42.627,96.09,14.746,1.848]],"21":[[4,42.627,96.09,14.746,1.848]],"22":[[4,42.627,96.09,14.746,1.848]],"23":[[4,42.627,96.09,14.746,1.848]],"24":[[4,42.627,96.09,14.746,1.848]],"25":[[5,42.627,96.09,14.746,1.848]],"26":[[5,42.627,96.09,14.746,1.848]],"27":[[5,42.627,96.09,14.746,1.848]],"28":[[5,42.627,96.09,14.746,1.848]],"29":[[5,42.627,96.09,14.746,1.848]],"30":[[5,42.627,96.09,14.746,1.848]],"31":[[5,42.627,96.09,14.746,1.848]],"32":[[5,42.627,96.09,14.746,1.848]],"33":[[5,42.627,96.09,14.746,1.848]],"34":[[5,42.627,96.09,14.746,1.848]],"35":[[5,42.627,96.09,14.746,1.848]],"36":[[5,42.627,96.09,14.746,1.848]],"37":[[5,42.627,96.09,14.746,1.848]],"38":[[5,42.627,96.09,14.746,1.848]],"39":[[6,42.627,96.09,14.746,1.848]],"40":[[6,42.627,96.09,14.746,1.848]],"41":[[6,42.627,96.09,14.746,1.848]],"42":[[6,42.627,96.09,14.746,1.848]],"43":[[6,42.627,96.09,14.746,1.848]],"44":[[6,42.627,96.09,14.746,1.848]],"45":[[6,42.627,96.09,14.746,1.848]],"46":[[6,42.627,96.09,14.746,1.848]],"47":[[6,42.627,96.09,14.746,1.848]],"48":[[7,42.627,96.09,14.746,1.848]],"49":[[7,42.627,96.09,14.746,1.848]],"50":[[7,42.627,96.09,14.746,1.848]],"51":[[7,42.627,96.09,14.746,1.848]],"52":[[7,42.627,96.09,14.746,1.848]],"53":[[7,42.627,96.09,14.746,1.848]],"54":[[7,42.627,96.09,14.746,1.848]],"55":[[7,42.627,96.09,14.746,1.848]],"56":[[7,42.627,96.09,14.746,1.848]],"57":[[7,42.627,96.09,14.746,1.848]],"58":[[7,42.627,96.09,14.746,1.848]],"59":[[7,42.627,96.09,14.746,1.848]],"60":[[8,42.627,96.09,14.746,1.848]],"61":[[8,42.627,96.09,14.746,1.848]],"62":[[8,42.627,96.09,14.746,1.848]],"63":[[8,42.627,96.09,14.746,1.848]],"64":[[8,42.627,96.09,14.746,1.848]],"65":[[8,42.627,96.09,14.746,1.848]],"66":[[8,42.627,96.09,14.746,1.848]],"67":[[8,42.627,96.09,14.746,1.848]],"68":[[8,42.627,96.09,14.746,1.848]],"69":[[8,42.627,96.09,14.746,1.848]],"70":[[8,42.627,96.09,14.746,1.848]],"71":[[8,42.627,96.09,14.746,1.848]],"72":[[8,42.627,96.09,14.746,1.848]],"73":[[8,42.627,96.09,14.746,1.848]],"74":[[8,42.627,96.09,14.746,1.848]],"75":[[8,42.627,96.09,14.746,1.848]],"76":[[8,42.627,96.09,14.746,1.848]],"77":[[8,42.627,96.09,14.746,1.848]]};
function caption(n){
  if (n === 1) return local('Capa original','Original cover','Cubierta original');
  if (n === 78) return local('Ilustração de encerramento','Closing illustration','Ilustración final');
  if (n >= 4 && n <= 8) return local('Sumário','Contents','Índice');
  const act = actPages.indexOf(n);
  if (act>=0) return local('Abertura: ','Act opener: ','Apertura: ')+nativeSelect.querySelectorAll('optgroup')[act].label;
  return contents.findLast(row=>row[2]<=n)?.[1] || local('Páginas iniciais','Opening pages','Páginas iniciales');
}
function labels(){
  const n=pageNum;
  pageSelect.value=String(n);
  $('qi-count').value=local('Página ','Page ','Página ')+n+' / '+total+' · '+caption(n);
  jump.value=contents.find(row=>row[2]===n)?.[2]||'';
  canvas.setAttribute('aria-label',local('Página ','Page ','Página ')+n+': '+caption(n));
  prev.disabled=n===1;
  next.disabled=n===total;
  const poem=contents.findLastIndex(row=>row[2]<=n);
  const opener=actPages.indexOf(n);
  const start=opener<0?poem:contents.findIndex(row=>row[2]>n);
  $('qi-text').href=n>=9&&n<78&&start>=0?'#poema-'+String(start+1).padStart(2,'0'):'#texto';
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
    for(const [link,x,y,w,h] of hotspots[n]||[]){
      const a=document.createElement('a');
      a.href='#pagina-'+link;
      a.className='qi-turn qi-hotspot';
      a.setAttribute('aria-label',caption(link));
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
  const n=location.hash==='#leitura' ? 1 : m ? Number(m[1]) : 0;
  if(n<1||n>total){
    if(!panel.hidden){
      ++serial;panel.hidden=true;nativeReader.hidden=false;
      const match=location.hash.match(/^#poema-(\d+)$/);
      const target=match?$(match[0].slice(1))?.querySelector('h3'):location.hash==='#texto'?$('vj-edition-title'):null;
      if (target){target.focus({preventScroll:true});target.scrollIntoView({block:'start'});}
    }
    return;
  }
  const opening=panel.hidden;
  panel.hidden=false;
  nativeReader.hidden=true;
  if(opening) stage.focus({preventScroll:true});
  show(n);
  frame();
}
function frame(){
  requestAnimationFrame(()=>{if(!panel.hidden) stage.scrollIntoView({block:'start',behavior:'instant'});});
}
function go(n){
  if(n<1||n>total||n===pageNum) return;
  history.replaceState(null,'','#pagina-'+n);
  show(n);
  frame();
}
prev.onclick=()=>go(pageNum-1);
next.onclick=()=>go(pageNum+1);
pageSelect.onchange=()=>go(Number(pageSelect.value));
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
