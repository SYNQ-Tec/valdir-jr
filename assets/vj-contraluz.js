(()=>{
'use strict';
const triples={
creditoIA:['Retrato elaborado com IA','AI-assisted portrait','Retrato elaborado con IA'],
contraluzAlt:['Retrato editorial em preto e branco','Black-and-white editorial portrait','Retrato editorial en blanco y negro'],
skip:['Ir para a leitura','Skip to reading','Ir a la lectura'],edicao:['Laboratório de leitura · Prévia privada','Reading lab · Private preview','Laboratorio de lectura · Vista privada'],
navLuz:['O Retrato em Contraluz','The Backlit Portrait','El retrato a contraluz'],navMesa:['A Mesa dos Vestígios','The Table of Traces','La mesa de los vestigios'],irObras:['Ver as obras','Browse the works','Ver las obras'],
labelLuz:['Prévia A · Retrato interativo','Preview A · Interactive portrait','Vista A · Retrato interactivo'],titleLuz:['O que a luz deixa de fora.','What the light leaves out.','Lo que la luz deja fuera.'],
leadLuz:['Mude o foco do retrato. Cada ponto de luz abre um caminho pelo acervo.','Shift the light across the portrait. Each point opens a different way into the work.','Cambia el foco del retrato. Cada punto de luz abre un camino por la obra.'],
rostos:['O rosto','The face','El rostro'],margem:['A margem','The edge','El margen'],intervalo:['O intervalo','The interval','El intervalo'],labelMesa:['Prévia B · Mesa de montagem','Preview B · Assembly table','Vista B · Mesa de montaje'],
titleMesa:['A Mesa dos Vestígios.','The Table of Traces.','La mesa de los vestigios.'],leadMesa:['Coloque duas obras lado a lado. Entre elas aparece uma passagem que nenhuma teria sozinha.','Set two works side by side. The space between them becomes another way to read both.','Coloca dos obras una al lado de la otra. El espacio entre ellas abre otra forma de leerlas.'],
entre:['Entre as duas','Between the two','Entre las dos'],direto:['Acesso direto','Direct access','Acceso directo'],catalogo:['Obras publicadas.','Published works.','Obras publicadas.'],
leadAcervo:['Se você já sabe o que quer ler, não precisa passar pela experiência.','If you already know what to read, go straight to it.','Si ya sabes qué leer, puedes ir directamente.'],
sala:['O autor','The author','El autor'],notaAutor:['A precisão do traço, a liberdade da palavra.','Precision in the line, freedom on the page.','La precisión del trazo, la libertad de la palabra.'],
sobreAutor:['Engenheiro e escritor, Valdir Jr trabalha com poesia, quadrinhos e narrativas interativas. Aqui, o retrato marca a entrada. As obras dizem o resto.','An engineer and writer, Valdir Jr works across poetry, comics and interactive storytelling. The portrait marks the entrance. The work does the rest.','Ingeniero y escritor, Valdir Jr trabaja con poesía, cómic y narrativa interactiva. El retrato marca la entrada. Las obras dicen el resto.'],
sobreMais:['Conhecer o autor','About the author','Conocer al autor'],nota:['Estudo de linguagem visual. As frases de ligação são propostas editoriais, não trechos dos livros.','A visual study. The connecting lines are editorial sketches, not excerpts from the books.','Estudio visual. Las frases de enlace son propuestas editoriales, no fragmentos de los libros.'],
siteOficial:['Site oficial','Official site','Sitio oficial'],one:['Escolha mais uma obra','Choose one more work','Elige otra obra'],zero:['Escolha duas obras','Choose two works','Elige dos obras'],placeholder:['A mesa deixa espaço para você testar uma combinação.','The table is open for you to try a pairing.','La mesa está abierta para que pruebes una combinación.'],
open:['Entrar em','Explore','Entrar en'],read:['Ler','Read','Leer'],switches:['Pontos de luz','Points of light','Puntos de luz'],pairs:['Obras para combinar','Works to pair','Obras para combinar'],previews:['Pré-visualizações','Previews','Vistas previas'],portraitAlt:['Retrato de Valdir Jr','Portrait of Valdir Jr','Retrato de Valdir Jr']
};
const obras=[
['Nenhum Traço de Nostalgia','nenhum-traco/capa.webp','#nostalgia',['Sonetos','Sonnets','Sonetos']],
['Quase Inteiro','quase-inteiro/capa.webp','#quase',['Poesia','Poetry','Poesía']],
['125ª Dimensão','125-capa-r43-1.webp','#125-dimensao',['WebBook','WebBook','WebBook']],
['Antes do Primeiro Latido','latido-capa-r02.webp','#latido',['Quadrinhos','Comics','Cómic']],
['O Infinito Não Cabe em Verso',null,'#infinito',['Poesia interativa','Interactive poetry','Poesía interactiva']],
['Serância',null,'#serancia',['Quadrinhos','Comics','Cómic']],
['O Ponto Cego do Anjo',null,'#anjo',['Romance · Kindle','Novel · Portuguese Kindle edition','Novela · Kindle']],
['The Weight of Chance: The Echo of Our Choices','the-weight-of-chance-capa-r02.webp','#chance',['Romance · Kindle (EN)','Novel · English Kindle edition','Novela · Kindle (EN)']]
];
const focos=[
[['Memória','Memory','Memoria'],['A cidade muda. A lembrança insiste no endereço antigo.','The city changes. Memory keeps returning to the old address.','La ciudad cambia. La memoria insiste en la antigua dirección.'],0],
[['Incompletude','Incompleteness','Incompletud'],['Há coisas que só aparecem quando a gente para de tentar completá-las.','Some things only come into view when we stop trying to make them whole.','Hay cosas que solo aparecen cuando dejamos de intentar completarlas.'],1],
[['Encontro','Encounter','Encuentro'],['Dois poemas não precisam concordar para começar uma conversa.','Two poems don’t have to agree to start a conversation.','Dos poemas no tienen que estar de acuerdo para empezar una conversación.'],2]
];
const ideias={
'0,1':[['O que resta entre nós','What remains between us','Lo que queda entre nosotros'],['Uma obra volta à cidade que mudou. A outra pergunta quem voltou no lugar de quem partiu.','One work returns to a city that has changed. The other asks who came back in place of the person who left.','Una obra vuelve a la ciudad que cambió. La otra pregunta quién regresó en lugar de quien se fue.']],
'0,2':[['Uma volta que não se repete','A return that never repeats','Un regreso que no se repite'],['O passado volta numa porta ou numa rua. No cubo, muda conforme o poema que você coloca diante dele.','The past returns in a doorway or a street. In the cube, it changes with the poem you set across from it.','El pasado vuelve en una puerta o una calle. En el cubo cambia según el poema que pongas enfrente.']],
'0,3':[['Quem encontra o caminho','Who finds the way','Quién encuentra el camino'],['Numa obra, a cidade guarda os lugares aos quais alguém tenta voltar. Na outra, dois filhotes ainda não sabem o que é voltar para casa.','In one work, a city holds the places someone tries to return to. In the other, two puppies have yet to learn what coming home means.','En una obra, la ciudad guarda los lugares a los que alguien intenta volver. En la otra, dos cachorros aún no saben lo que es volver a casa.']],
'1,2':[['O espaço que falta','The missing space','El espacio que falta'],['Quase Inteiro deixa a pergunta aberta. A 125ª Dimensão põe outro poema diante dela, em vez de fechar a resposta.','Almost Whole leaves the question open. In 125 Dimensions another poem answers it with a question of its own.','Quase Inteiro deja la pregunta abierta. En 125ª Dimensão otro poema responde con una pregunta propia.']],
'1,3':[['O tamanho do abrigo','The size of shelter','El tamaño del refugio'],['Nos sonetos, ser inteiro continua fora de alcance. Para dois filhotes, por uma noite, talvez baste ter o outro por perto.','In the sonnets, being whole stays out of reach. For two puppies, just for one night, having each other nearby might be enough.','En los sonetos, estar completo queda fuera de alcance. Para dos cachorros, por una noche, quizá baste tener al otro cerca.']],
'2,3':[['A altura do olhar','At eye level','A la altura de la mirada'],['O cubo muda o que você lê ao mudar de posição. Os filhotes fazem o mesmo com o mundo, só que de quatro patas.','The cube changes what you read as you move. The puppies do the same for the world, only on four paws.','El cubo cambia lo que lees al cambiar de posición. Los cachorros hacen lo mismo con el mundo, pero a cuatro patas.']]
};
const $=id=>document.getElementById(id);
let lang=document.documentElement.lang==='en-US'?1:0, focus=0, sel=[0,1];
const txt=k=>triples[k][lang];
function makeLink(href,text,cls){const a=document.createElement('a');a.href=href;a.textContent=text;if(cls)a.className=cls;return a;}
const enTitles=['Not a Trace of Nostalgia','Almost Whole','125 Dimensions','Before the First Bark','Infinity Cannot Fit into Verse','Serancia','The Angel’s Blind Spot','The Weight of Chance: The Echo of Our Choices'];
const workName=i=>lang===1?enTitles[i]:obras[i][0];
function readerLink(i){return document.getElementById(obras[i][2].slice(1))?.querySelector('a.vj-reading-primary')?.getAttribute('href')||obras[i][2];}
function renderFocus(){const [tag,line,i]=focos[focus];$('portrait').dataset.focus=focus;$('focus-label').textContent=tag[lang];$('focus-line').textContent=line[lang];$('focus-link').href=obras[i][2];$('focus-link').textContent=txt('open')+' '+workName(i);document.querySelectorAll('button[data-focus]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.focus===focus)));}
function renderPair(){document.querySelectorAll('[data-work]').forEach(b=>b.setAttribute('aria-pressed',String(sel.includes(+b.dataset.work))));$('mesa-links').replaceChildren(); if(sel.length<2){$('mesa-heading').textContent=txt(sel.length?'one':'zero');$('mesa-text').textContent=txt('placeholder');return;}const [h,p]=ideias[[...sel].sort((a,b)=>a-b).join(',')];$('mesa-heading').textContent=h[lang];$('mesa-text').textContent=p[lang];for(const i of sel){const a=makeLink(readerLink(i),(i<2?(lang===1?'Read free: ':'Ler gratuitamente: '):txt('read')+' ')+workName(i),'vj-mesa-read'); if(/^https?:/.test(a.getAttribute('href'))&&new URL(a.href).origin!==location.origin){a.target='_blank';a.rel='noopener noreferrer'} $('mesa-links').append(a);}}
function renderWorks(){const f=$('fichas');if(!f.children.length){obras.slice(0,4).forEach(([nome,img],i)=>{const b=document.createElement('button');b.className='ficha';b.dataset.work=i;const cover=document.createElement('img');cover.src='./assets/'+img;cover.alt='';cover.loading='lazy';const title=document.createElement('span');title.textContent=workName(i);b.append(cover,title);f.append(b);});}const list=$('catalog');list.replaceChildren();for(const [i,[nome,,url,tipo]] of obras.entries()){const row=document.createElement('li');const kind=document.createElement('span');const access=i<2?(lang===1?'Free reading':'Leitura gratuita'):i<6?(lang===1?'Read online':'Leitura online'):(lang===1?'Kindle · Purchase':'Kindle · Compra');kind.textContent=tipo[lang]+' · '+access;row.append(makeLink(url,workName(i)),kind);list.append(row);}}
function renderLang(){renderFocus();renderWorks();renderPair();}
function view(which){for(const k of ['luz','mesa'])$(k).hidden=k!==which;document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===which)));}
document.addEventListener('click',event=>{const b=event.target.closest('button');if(!b)return;if(b.dataset.view){view(b.dataset.view);if(location.hash!=='#'+b.dataset.view) history.pushState(null,'','#'+b.dataset.view);}if(b.dataset.focus!==undefined){focus=+b.dataset.focus;renderFocus();}if(b.dataset.work!==undefined){const i=+b.dataset.work;sel=sel.includes(i)?sel.filter(x=>x!==i):[...sel,i].slice(-2);renderPair();}});
addEventListener('hashchange',()=>{if(['#luz','#mesa',''].includes(location.hash))view(location.hash==='#mesa'?'mesa':'luz');});
renderLang();view(location.hash==='#mesa'?'mesa':'luz');
const menu=document.querySelector('.contraluz-ui details.extras');
menu?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.open=false;}));
document.addEventListener('click',e=>{if(menu?.open&&!menu.contains(e.target))menu.open=false;});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu?.open){menu.open=false;menu.querySelector('summary')?.focus();}});
document.querySelectorAll('.contraluz-ui .langs a').forEach(a=>a.addEventListener('click',()=>{a.hash=location.hash;}));

})();
