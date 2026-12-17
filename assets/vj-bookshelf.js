/* Valdir Jr — interactive bookshelf. Add future published editions to catalog/rows only. */
(() => {
  'use strict';
  const root = document.getElementById('estante');
  if (!root) return;
  const en = document.documentElement.lang.toLowerCase().startsWith('en');
  const t = (pt, eng) => en ? eng : pt;
  const base = 'https://eqbcaxrkuscgclzbexpl.supabase.co/storage/v1/object/public/literary-webbook-release/';
  const catalog = {
    nostalgia: {title:'Nenhum Traço de Nostalgia', format:'pdf', url:base+'nenhum-traco-de-nostalgia.pdf', color:'#632f30', h:94, w:1.24},
    quase: {title:'Quase Inteiro', format:'pdf', url:base+'quase-inteiro.pdf.pdf', color:'#304e58', h:88, w:1.13},
    infinito: {title:'O Infinito Não Cabe em Verso', format:'web', url:'infinito-nao-cabe-em-verso.html', color:'#34475b', h:98, w:1.31},
    '125-dimensao': {title:'125ª Dimensão', format:'web', external:true, url:'https://125-dimensao.netlify.app/', color:'#394b50', h:93, w:1.18},
    serancia: {title:t('Serância','Serancia'), format:'web', external:true, url:'https://serancia.ozadiamusic.workers.dev/', color:'#694b32', h:91, w:1.17}
  };
  // Strings designate published books; arrays are decorative volumes awaiting future editions.
  const originalRows = [
    [['#3e4c43',83,.85],['#7c5134',92,.70],'nostalgia',['#3b454d',85,.91],['#645844',72,.69],'quase',['#654638',95,.78],['#34383f',79,.87]],
    [['#514f3d',95,.92],'infinito',['#6e4540',77,.80],['#404b50',89,.75],['#8c6a42',83,.74],'serancia','125-dimensao',['#57413a',74,.82]]
  ];
  const rows=originalRows.flatMap(row=>[row.slice(0,4),row.slice(4)]);
  const dialog = document.getElementById('vj-bookshelf-dialog');
  const q = s => dialog.querySelector(s);
  const title = q('.vj-book-heading'), cover = q('.vj-front img'), volume=q('.vj-volume');
  const stage=q('.vj-stage'), reader=q('.vj-reader'), frame=q('iframe'), external=q('.vj-direct'), close=q('.vj-close'), skip=q('.vj-skip'), note=q('.vj-reader-note');
  let active, flight, timer, generation=0, previousOverflow='';
  root.querySelectorAll('.vj-row').forEach((row,i) => {
    rows[i].forEach(entry => {
      const book = typeof entry === 'string' ? catalog[entry] : null;
      const el=document.createElement(book?'button':'span');
      el.className='vj-spine'+(book?'':' vj-stock');
      const [color,h,w] = book?[book.color,book.h,book.w]:entry;
      el.style.setProperty('--c',color); el.style.setProperty('--h',h+'%'); el.style.setProperty('--w',w);
      if(book){
        el.type='button';el.dataset.book=entry;el.dataset.format=book.format;el.setAttribute('aria-haspopup','dialog');
        el.setAttribute('aria-label',book.title+' — '+t(book.format==='pdf'?'ler PDF':'edição interativa',book.format==='pdf'?'read PDF':'interactive edition'));
        el.title=el.getAttribute('aria-label');
        const label=document.createElement('span');label.className='vj-title';label.textContent=book.title;
        const dot=document.createElement('span');dot.className='vj-dot';dot.setAttribute('aria-hidden','true');
        const hint=document.createElement('span');hint.className='vj-invite';hint.textContent=t('Abrir ↗','Open ↗');hint.setAttribute('aria-hidden','true');el.append(label,dot,hint);el.addEventListener('click',()=>openBook(entry,el));
      } else el.setAttribute('aria-hidden','true');
      row.append(el);
    });
  });
  const intro=root.querySelector('.vj-intro p');if(intro)intro.textContent=t('Cada lombada guarda um universo. Escolha uma obra, retire-a da estante e descubra o que existe além da capa.','Every spine holds a world. Choose a book, lift it from the shelf and discover what lies beyond its cover.');
  function showReader(token){
    if(token!==generation||!active||!dialog.open||!reader.hidden) return;
    clearTimeout(timer);
    if(active.book.external){
      if(flight){flight.cancel();flight=null;}
      const destination=active.book.url;dialog.close();location.assign(destination);return;
    }
    if(flight){flight.cancel();flight=null;}
    stage.hidden=true;reader.hidden=false;external.hidden=false;
    const b=active.book;
    frame.title=b.title+' — '+t('leitura','reading');
    frame.src=b.url;
    note.textContent=b.format==='pdf'?t('No celular ou se o PDF não aparecer, use “Abrir PDF” para ler em outra aba.','On mobile or if the PDF does not display, use “Open PDF” to read in a new tab.'):t('A edição interativa também pode ser aberta em uma nova aba.','The interactive edition can also be opened in a new tab.');
    close.focus({preventScroll:true});
  }
  function openBook(id,button){
    if(active) return;
    const book=catalog[id], source=document.querySelector('#'+id+' .plate img');
    if(typeof dialog.showModal!=='function'){location.href=book.url;return;}
    const origin=button.getBoundingClientRect();const token=++generation;
    active={book,button};title.textContent=book.title;
    if(source){cover.src=source.getAttribute('src');cover.alt=source.alt||book.title;}else{
      const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 425"><rect width="300" height="425" fill="#202a2d"/><rect x="15" y="15" width="270" height="395" fill="none" stroke="#bda77e"/><text x="150" y="205" fill="#f1ede1" font-family="Georgia" font-size="92" text-anchor="middle">125</text><text x="150" y="250" fill="#f1ede1" font-family="Georgia" font-size="24" text-anchor="middle">DIMENSÃO</text><text x="150" y="365" fill="#bda77e" font-family="Georgia" font-size="18" text-anchor="middle">Valdir Jr</text></svg>';
      cover.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);cover.alt=book.title;
    }
    external.href=book.url;external.textContent=book.format==='pdf'?t('Abrir PDF ↗','Open PDF ↗'):t('Abrir edição ↗','Open edition ↗');
    external.hidden=!book.external;stage.hidden=false;reader.hidden=true;skip.hidden=false;
    skip.textContent=book.external?t('Abrir edição','Open edition'):t('Ler agora','Read now');
    previousOverflow=document.documentElement.style.overflow;
    dialog.showModal();document.documentElement.style.overflow='hidden';
    button.classList.add('vj-out');close.focus({preventScroll:true});
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('motion-off');
    if(book.external)timer=setTimeout(()=>showReader(token),2500);
    if(!reduced&&typeof volume.animate==='function'){
      const final=volume.getBoundingClientRect();
      const dx=origin.left+origin.width/2-(final.left+final.width/2),dy=origin.top+origin.height/2-(final.top+final.height/2);
      const scale=Math.min(1,origin.height/Math.max(1,final.height));
      const start='translate(-50%,-50%) translate('+dx+'px,'+dy+'px) scale('+scale+') perspective(1000px) rotateY(-86deg)';
      flight=volume.animate([
        {transform:start,offset:0},
        {transform:'translate(-50%,-50%) translate('+dx*.62+'px,'+(dy*.6-18)+'px) scale('+Math.min(1,scale+.12)+') perspective(1000px) rotateY(-52deg)',offset:.3},
        {transform:'translate(-50%,-50%) perspective(1000px) scale(1.04) rotateY(18deg)',offset:.82},
        {transform:'translate(-50%,-50%) perspective(1000px) rotateY(0deg)',offset:1}
      ],{duration:1150,easing:'cubic-bezier(.25,.7,.24,1)',fill:'both'});
      flight.finished.then(()=>{if(token===generation&&active&&!book.external)timer=setTimeout(()=>showReader(token),1350);}).catch(()=>{});
    }else if(!book.external)timer=setTimeout(()=>showReader(token),1350);
  }
  function reset(){
    ++generation;clearTimeout(timer);if(flight){flight.cancel();flight=null;}
    frame.removeAttribute('src');reader.hidden=true;stage.hidden=false;cover.removeAttribute('src');
    if(active){active.button.classList.remove('vj-out');document.documentElement.style.overflow=previousOverflow;const button=active.button;active=null;button.focus({preventScroll:true});}
  }
  close.addEventListener('click',()=>dialog.close());
  skip.addEventListener('click',()=>{showReader(generation);});
  dialog.addEventListener('close',reset);
})();
