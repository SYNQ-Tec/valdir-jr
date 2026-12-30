(() => {
  'use strict';
  const hero = document.querySelector('main > .hero');
  const shelf = hero?.querySelector('#estante');
  const copy = hero?.querySelector('h1')?.parentElement;
  if (!hero || !shelf || !copy || typeof HTMLDialogElement === 'undefined' || !('showModal' in HTMLDialogElement.prototype)) return;

  const en = document.documentElement.lang.toLowerCase().startsWith('en');
  const t = (pt, english) => en ? english : pt;
  const local = id => document.getElementById(id)?.querySelector('.plate img')?.getAttribute('src');
  const link = (id, anchor) => document.getElementById(id)?.querySelector(anchor)?.getAttribute('href');
  const readLabel = t('Leia','Read');
  const originalCovers = {
    quase:'./assets/quase-inteiro/capa.webp',
    nostalgia:'./assets/nenhum-traco/capa.webp'
  };
  const books = [
    {id:'chance', title:'The Weight of Chance: The Echo of Our Choices', type:t('Romance · Kindle (EN)','Novel · English Kindle edition'), desc:t('Joseph Baptiste, família, memória e a música que sonha tocar.','Joseph Baptiste, family, memory and the music he longs to play.'), imageAlt:t('Capa de The Weight of Chance','Official English Kindle cover'), image:'./assets/the-weight-of-chance-capa-r02.webp', url:link('chance','a.button'), action:t('Amazon Kindle (EN)','Amazon Kindle')},
    {id:'anjo', title:t('O Ponto Cego do Anjo','The Angel’s Blind Spot'), type:t('Romance · Kindle','Novel · Portuguese Kindle edition'), desc:t('Emily quer reunir a antiga banda do pai no casamento. As gravações da juventude guardam uma declaração de amor.','Emily wants her father’s old band to play at her wedding. Their old recordings hold a declaration of love.'), imageAlt:t('Capa oficial de O Ponto Cego do Anjo','Official Portuguese Kindle cover'), url:link('anjo','a.button'), action:t('Amazon Kindle','Amazon Kindle (Portuguese)')},
    {id:'quase', title:t('Quase Inteiro','Almost Whole'), type:t("Poesia · 62 poemas","Poetry · 62 poems"), desc:t("Sessenta e dois poemas sobre a distância entre quem somos e quem queremos ser.","Sixty-two poems about the distance between who we are and who we want to be."), url:link('quase','a.button')},
    {id:'nostalgia', title:t('Nenhum Traço de Nostalgia','Not a Trace of Nostalgia'), type:t("Sonetos · 32 poemas","Sonnets · 32 poems"), desc:t("Trinta e dois sonetos sobre quem somos quando a cidade muda e o tempo não devolve o que levou.","Thirty-two sonnets about who we become when the city changes and time gives nothing back."), url:link('nostalgia','a.button')},
    {id:'latido', title:t('Antes do Primeiro Latido','Before the First Bark'), type:t("Quadrinhos · Episódio-piloto","Comics · Pilot episode"), desc:t("Dois filhotes, um primeiro abrigo e um mundo inteiro à altura de quatro patas.","Two puppies, their first shelter and a whole world seen from four paws up."), imageAlt:t('Capa de Antes do Primeiro Latido — Episódio I, com os dois filhotes','Cover of Antes do Primeiro Latido — Episode I, featuring the two puppies'), image:'./assets/latido-capa-r02.webp', url:'https://synq-tec.github.io/antes-do-primeiro-latido/'},
    {id:'serancia', title:t('Serância','Serancia'), type:t("Quadrinhos · Estação 01","Comics · Station 01"), desc:t("Manchester, 1830. O Errante atravessa uma cidade que as fábricas estão mudando por dentro.","Manchester, 1830. The Wanderer crosses a city being transformed from within by its factories."), url:link('serancia','a.button')},
    {id:'125-dimensao', imageAlt:t('Capa oficial de 125ª Dimensão','Official cover of 125ª Dimensão'), title:t('125ª Dimensão','125 Dimensions'), type:t("Experiência literária","Literary experience"), desc:t("Três livros de poemas se cruzam. Dos encontros entre eles nasce uma quarta narrativa.","Three books of poems cross paths. Their encounters give rise to a fourth story."), url:link('125-dimensao','a.button')},
    {id:'infinito', title:t('O Infinito Não Cabe em Verso','Infinity Cannot Fit into Verse'), type:t("Poesia interativa · 30 poemas","Interactive poetry · 30 poems in Portuguese"), desc:t("Trinta poemas sobre o que sobra da cidade, das lembranças e de quem tenta mudar de rumo.","Thirty poems about what remains of a city, its memories and the people trying to change course."), url:link('infinito','a.button')}
  ].filter(book => book.url);
  const originalTitles={nostalgia:'Nenhum Traço de Nostalgia',quase:'Quase Inteiro',latido:'Antes do Primeiro Latido','125-dimensao':'125ª Dimensão',infinito:'O Infinito Não Cabe em Verso',anjo:'O Ponto Cego do Anjo'};
  for (const book of books) {
    if (!book.typographic) book.image ||= originalCovers[book.id] || local(book.id);
    book.access=['anjo','chance'].includes(book.id)?'kindle':['nostalgia','quase'].includes(book.id)?'free':'online';
    book.accessLabel=book.access==='kindle'?t('Kindle · Compra','Kindle · Purchase'):book.access==='free'?t('Leitura gratuita','Free reading'):t('Leitura online','Read online');
    book.action=book.access==='kindle'?t('Comprar no Kindle','Buy on Kindle')+(book.id==='anjo'&&en?' (PT)':book.id==='chance'&&!en?' (EN)':''):book.access==='free'?t('Ler gratuitamente','Read free'):t('Ler online','Read online')+(book.id==='infinito'&&en?' (PT)':'');
    book.originalTitle=en?originalTitles[book.id]:undefined;
    if(book.id==='infinito'&&en) book.type += ' · PT';
  }
  if (books.length < 5) return;

  const el = (tag, cls, value) => {
    const element = document.createElement(tag);
    if (cls) element.className = cls;
    if (value != null) element.textContent = value;
    return element;
  };
  const button = (cls, label, action) => {
    const result = el('button', cls, label);
    result.type = 'button';
    result.addEventListener('click', action);
    return result;
  };
  const setHref = (a, url) => {
    a.href = url;
    if (new URL(url, document.baseURI).origin !== location.origin) {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    } else {
      a.removeAttribute('target');
      a.removeAttribute('rel');
    }
  };
  const catalog = el('dialog','vj-catalog');
  catalog.setAttribute('aria-labelledby','vj-catalog-heading');
  const ch = el('div','vj-catalog-head');
  const title = el('h2','',t('Estante','Bookshelf'));
  title.id = 'vj-catalog-heading';
  const close = button('vj-quiet',t('Fechar ×','Close ×'),() => catalog.close());
  const catalogTitle = el('div','vj-catalog-title');
  catalogTitle.append(title,el('p','vj-catalog-total',t(books.length+' obras publicadas',books.length+' published works')));
  ch.append(catalogTitle,close);
  const hint = el('p','vj-library-hint',t('Passe o cursor sobre a capa ou toque para conhecer a obra.','Hover over a cover or tap to discover the book.'));
  const list = el('ul','vj-catalog-list vj-library-grid');
  for (const [i,book] of books.entries()) {
    const item = el('li','vj-library-compartment');
    const shelfBook = button('vj-library-cover','',() => {
      const wasOpen = item.classList.contains('is-selected');
      for (const other of list.querySelectorAll('.is-selected')) {
        other.classList.remove('is-selected');
        other.querySelector('button')?.setAttribute('aria-expanded','false');
      }
      item.classList.toggle('is-selected',!wasOpen);
      shelfBook.setAttribute('aria-expanded',String(!wasOpen));
    });
    shelfBook.setAttribute('aria-label',t('Conhecer ','Discover ')+book.title+' · '+book.accessLabel);
    shelfBook.setAttribute('aria-expanded','false');
    const id='vj-library-detail-'+i;
    shelfBook.setAttribute('aria-controls',id);
    const img = el('img','vj-library-art');
    img.alt = book.imageAlt || t('Capa original de ','Original cover of ')+book.title;
    img.src = book.image;
    img.decoding = 'async';
    shelfBook.append(img);
    const detail = el('div','vj-library-detail'); detail.id=id;
    const title = el('strong','vj-library-book-title',book.title);
    const type = el('span','vj-library-kind',book.type);
    const synopsis = el('p','vj-library-synopsis',book.desc);
    const a = el('a','vj-library-read',(book.action || readLabel)+' ↗');
    setHref(a,book.url);
    if (book.url.startsWith('#')) a.addEventListener('click',event => {
      if (!event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) catalog.close();
    });
    const facts = el('a','vj-library-facts',t('Sinopse e ficha ↓','Synopsis & details ↓'));
    facts.href='#'+book.id;
    facts.addEventListener('click',() => catalog.close());
    const actions=el('div','vj-library-actions'); actions.append(a,facts);
    const dismiss = button('vj-library-dismiss', '×', event => {
      event.stopPropagation();
      item.classList.remove('is-selected');
      shelfBook.setAttribute('aria-expanded','false');
      event.currentTarget.blur();
      shelfBook.blur();
    });
    dismiss.setAttribute('aria-label',t('Fechar informações','Close details'));
    detail.append(dismiss,title,type); if(book.originalTitle) detail.append(el('span','vj-library-original',t('Título original: ','Original title: ')+book.originalTitle)); detail.append(synopsis,actions);
    const plaque=el('span','vj-library-plaque'); plaque.append(el('span','vj-library-plaque-title',book.title),el('span','vj-library-access vj-access-'+book.access,book.accessLabel));
    plaque.setAttribute('aria-hidden','true');
    item.append(shelfBook,plaque,detail);
    list.append(item);
  }
  catalog.classList.add('vj-library');
  const archiveLink = el('a','vj-archive-link',t('Sinopses e fichas das obras ↓','Synopses and book details ↓'));
  archiveLink.href = '#obras';
  archiveLink.addEventListener('click',() => catalog.close());
  catalog.append(ch,hint,list,archiveLink);
  document.body.append(catalog);

  const feature = el('section','vj-feature');
  feature.setAttribute('aria-labelledby','vj-feature-caption');
  const featureTop = el('div','vj-feature-top');
  const featureCaption = el('span','vj-feature-caption',t('Em destaque','Featured'));
  featureCaption.id = 'vj-feature-caption';
  const frame = el('div','vj-feature-frame');
  const cover = el('div','vj-feature-cover');
  const coverText = el('span','vj-cover-letter');
  coverText.setAttribute('aria-hidden','true');
  cover.append(coverText);
  const details = el('div','vj-feature-body');
  const kind = el('div','vj-feature-kind');
  const heading = el('h2','vj-feature-title');
  const description = el('p','vj-feature-description');
  const read = el('a','vj-feature-read');
  details.append(kind,heading,description,read);
  frame.append(cover,details);
  const controls = el('div','vj-feature-controls');
  const prefersLess = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = prefersLess.matches, timer, hovering = false;
  let manualPause = false, active = 0;
  const order = books.slice();
  for (let i = order.length-1; i > 0; i--) {
    const j = Math.floor(Math.random()*(i+1));
    [order[i],order[j]] = [order[j],order[i]];
  }
  const count = el('span','vj-feature-count');
  featureTop.append(featureCaption,count);
  const stop = () => { clearTimeout(timer); timer = undefined; };
  const schedule = () => {
    stop();
    if (!paused && !hovering && !document.hidden && !catalog.open && !document.getElementById('reader')?.open && !document.body.classList.contains('vj-archive')) {
      timer = setTimeout(() => move(1),12000);
    }
  };
  const paint = () => {
    const book = order[active];
    kind.textContent = book.type+' · '+(book.access==='kindle'?t('Compra','Purchase'):book.accessLabel);
    heading.textContent = book.title;
    description.textContent = book.desc;
    const actionLabel = book.action || readLabel;
    read.textContent = actionLabel + ' →';
    read.setAttribute('aria-label',actionLabel + ' — ' + book.title);
    setHref(read,book.url);
    cover.classList.toggle('vj-puppies',book.id === 'latido');
    cover.classList.toggle('vj-125-cover',book.id === '125-dimensao');
    coverText.textContent = book.title;
    coverText.hidden = Boolean(book.image);
    cover.replaceChildren(coverText);
    if (book.image) {
      const art = el('img');
      art.alt = book.imageAlt || '';
      art.decoding = 'async';
      art.addEventListener('error', () => {
        if (!cover.contains(art)) return;
        art.remove();
        coverText.hidden = false;
      });
      art.src = book.image;
      cover.prepend(art);
    }
    count.textContent = t((active+1)+' de '+books.length,(active+1)+' of '+books.length);
    details.setAttribute('aria-live',paused ? 'polite' : 'off');
  };
  const move = dir => { active = (active+dir+order.length)%order.length; paint(); schedule(); };
  const prev = button('vj-quiet','‹',() => { manualPause = paused = true; label(); move(-1); });
  const next = button('vj-quiet','›',() => { manualPause = paused = true; label(); move(1); });
  prev.setAttribute('aria-label',t('Obra anterior','Previous work'));
  next.setAttribute('aria-label',t('Próxima obra','Next work'));
  const toggle = button('vj-quiet vj-rotation','',() => {
    paused = !paused;
    manualPause = paused;
    label();
    schedule();
  });
  const label = () => {
    toggle.textContent = paused ? t('Retomar rotação','Resume rotation') : t('Pausar rotação','Pause rotation');
    toggle.setAttribute('aria-label',paused ? t('Retomar rotação','Resume rotation') : t('Pausar rotação','Pause rotation'));
    details.setAttribute('aria-live',paused ? 'polite' : 'off');
  };
  controls.append(prev,next,toggle);
  const openShelf = (trigger) => {
    if (catalog.open) return;
    const origin = trigger || document.activeElement;
    stop();
    catalog.showModal();
    close.focus();
    catalog.addEventListener('close',() => {
      if (!document.getElementById('reader')?.open && origin?.getClientRects().length) origin.focus({preventScroll:true});
      if (location.hash === '#estante') history.replaceState(null,'',location.pathname+location.search);
      schedule();
    },{once:true});
  };
  const shelfLink = button('vj-primary vj-shelf-link',t('Minha estante','My bookshelf'),event => openShelf(event.currentTarget));
  const shelfArrow = el('span','', '→');
  shelfArrow.setAttribute('aria-hidden','true');
  shelfLink.append(shelfArrow);
  shelfLink.setAttribute('aria-haspopup','dialog');
  shelfLink.setAttribute('aria-controls','vj-live-catalog');
  catalog.id = 'vj-live-catalog';
  feature.append(featureTop,frame,controls);
  shelf.replaceWith(feature);
  copy.classList.add('vj-intro-copy');
  const pageTitle = copy.querySelector('h1');
  const oldTagline = copy.querySelector(':scope > p');
  pageTitle.textContent = t('Entre o inteiro e o ausente.','Between the whole and the absent.');
  if (oldTagline) {
    oldTagline.textContent = t('Poesia, quadrinhos e histórias interativas.','Poetry, comics and interactive stories.');
    oldTagline.classList.add('vj-intro-note');
  } 
  const picker = document.querySelector('header .language-picker');
  for (const a of picker?.querySelectorAll('a[lang]') || []) {
    const language = a.lang.startsWith('pt') ? 'Português' : 'English';
    a.setAttribute('aria-label',language);
    const flag = a.querySelector('svg');
    const abbreviation = document.createTextNode(a.lang.startsWith('pt') ? 'PT' : 'EN');
    a.replaceChildren(...(flag ? [flag, abbreviation] : [abbreviation]));
  }
  hero.classList.add('vj-hero');
  document.body.classList.add('vj-vitrine');

  const archive = [...document.querySelectorAll('header nav a[href^="#"]')];
  for (const a of archive) {
    if (a.hash === '#obras' || a.hash === '#estante') {
      if(a.hash === '#obras') { a.textContent = t('Obras','Works'); a.href = '#estante'; }
      else a.classList.add('vj-redundant');
      a.addEventListener('click',event => {event.preventDefault();openShelf(a);});
    }
  }
  const heroEntry = copy.querySelector('a[href="#obras"]');
  if (heroEntry) heroEntry.hidden = true;
  const discover = document.getElementById('discover');
  const actions = el('div','vj-intro-actions');
  actions.append(shelfLink);
  copy.append(actions);
  const tools = el('details','vj-preferences');
  tools.open = true;
  tools.append(el('summary','vj-quiet',t('Som e movimento','Sound and motion')));
  if (discover) {
    discover.textContent = t('Comece por um poema','Start with a poem');
    discover.classList.add('vj-secondary');
    discover.addEventListener('click',stop);
    document.getElementById('reader')?.addEventListener('close',schedule);
    actions.append(discover);
    for(const control of copy.querySelectorAll('.sound-controls, .sensory-tools')) tools.append(control);
    feature.append(tools);
  }
  for (const a of archive) {
    if (['#125-dimensao','#serancia'].includes(a.hash)) a.classList.add('vj-archive-nav');
  }
  const route = () => {
    const id = location.hash.slice(1);
    const target = id && document.getElementById(id);
    const show = !!target && !hero.contains(target);
    document.body.classList.toggle('vj-archive',show);
    if (show) requestAnimationFrame(() => target.scrollIntoView());
    else if (!id) window.scrollTo({top:0,behavior:'instant'});
    if (id === 'estante') openShelf(shelfLink);
    schedule();
  };
  window.addEventListener('hashchange',route);
  document.addEventListener('click',event => {
    if(event.target.closest?.('a[href^="#ler-"]')) stop();
  });
  document.addEventListener('visibilitychange',schedule);
  frame.addEventListener('pointerenter',event => { if(event.pointerType === 'mouse') {hovering=true; stop();} });
  frame.addEventListener('pointerleave',() => {hovering=false; schedule();});
  frame.addEventListener('focusin',() => { if (!paused) { paused=true; label(); stop(); } });
  prefersLess.addEventListener('change',event => { if (event.matches || !manualPause) { paused=event.matches; label(); schedule(); } });
  document.getElementById('motion')?.addEventListener('click',() => {
    if (document.documentElement.classList.contains('motion-off') || document.getElementById('motion').getAttribute('aria-pressed') === 'true') {
      paused=true; manualPause=true; label(); stop();
    }
  });
  paint();
  label();
  route();
})();
