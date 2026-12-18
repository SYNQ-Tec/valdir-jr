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
  const catalogKinds = {
    quase:t('Poesia · 62 poemas','Poetry · 62 poems'),
    nostalgia:t('Poesia · 32 sonetos','Poetry · 32 sonnets'),
    latido:t('Quadrinhos · Piloto','Comics · Pilot'),
    serancia:t('Quadrinhos · Estação 01','Comics · Station 01'),
    '125-dimensao':t('Experiência literária','Literary experience'),
    infinito:t('Poesia · 30 poemas','Poetry · 30 poems')
  };
  const shortActions = {
    quase:t('Ler','Read'), nostalgia:t('Ler','Read'), latido:t('Ver o piloto','See the pilot'),
    serancia:t('Abrir a estação','Open station'), '125-dimensao':t('Entrar na jornada','Begin the journey'),
    infinito:t('Ler','Read')
  };
  const originalCovers = {
    quase:'./assets/quase-inteiro/capa.webp',
    nostalgia:'./assets/nenhum-traco/capa.webp'
  };
  const books = [
    {id:'quase', title:'Quase Inteiro', type:t('Poesia · Edição gratuita','Poetry · Free edition'), desc:t('Sessenta e dois poemas sobre a distância entre quem somos e quem queremos ser.','Sixty-two poems about the distance between who we are and who we want to be.'), url:link('quase','a.button'), action:t('Ler na página da obra','Read on the book page')},
    {id:'nostalgia', title:'Nenhum Traço de Nostalgia', type:t('Sonetos · Edição gratuita','Sonnets · Free edition'), desc:t('Trinta e dois sonetos sobre identidade, cidade e o que o tempo não devolve.','Thirty-two sonnets about identity, the city and what time never gives back.'), url:link('nostalgia','a.button'), action:t('Ler na página da obra','Read on the book page')},
    {id:'latido', title:'Antes do Primeiro Latido', type:t('Quadrinhos · Episódio-piloto gratuito','Comics · Free pilot episode'), desc:t('Dois irmãos, um primeiro lar e um mundo visto à altura de quatro patas.','Two siblings, a first home and a world seen from the height of four paws.'), imageAlt:t('Capa de Antes do Primeiro Latido — Episódio I, com os dois filhotes','Cover of Antes do Primeiro Latido — Episode I, featuring the two puppies'), image:'./assets/latido-capa-r02.webp', url:'https://synq-tec.github.io/antes-do-primeiro-latido/', action:t('Ler o episódio-piloto','Read the pilot episode')},
    {id:'serancia', title:t('Serância','Serancia'), type:t('Quadrinhos interativos · Estação 01','Interactive comics · Station 01'), desc:t('Manchester, 1830. Siga o Errante por uma cidade em transformação.','Manchester, 1830. Follow the Wanderer through a city in transformation.'), url:link('serancia','a.button'), action:t('Abrir Estação 01','Open Station 01')},
    {id:'125-dimensao', imageAlt:t('Capa oficial de 125ª Dimensão','Official cover of 125ª Dimensão'), title:'125ª Dimensão', type:t('Experiência literária · Acesso gratuito','Literary experience · Free access'), desc:t('Três livros de poemas se cruzam e dão origem a uma quarta narrativa.','Three books of poems intersect to reveal a fourth narrative.'), url:link('125-dimensao','a.button'), action:t('Iniciar a jornada','Begin the journey')},
    {id:'infinito', title:'O Infinito Não Cabe em Verso', type:t('Poesia interativa · 30 poemas','Interactive poetry · 30 poems in Portuguese'), desc:t('Trinta poemas entre vestígios da cidade, marcas do tempo e novas saídas.','Thirty poems through traces of the city, the marks of time and new ways forward.'), url:link('infinito','a.button'), action:t('Abrir edição interativa','Open the interactive edition')}
  ].filter(book => book.url);
  for (const book of books) if (!book.typographic) book.image ||= originalCovers[book.id] || local(book.id);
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
  const list = el('ul','vj-catalog-list');
  for (const book of books) {
    const item = el('li');
    const a = el('a');
    setHref(a,book.url);
    if (book.url.startsWith('#ler-')) a.addEventListener('click',event => {
      if (!event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) catalog.close();
    });
    const action = el('span','vj-catalog-action',shortActions[book.id] || book.action);
    const icon = document.createElementNS('http://www.w3.org/2000/svg','svg');
    icon.setAttribute('class','vj-catalog-arrow');
    icon.setAttribute('aria-hidden','true');
    icon.setAttribute('viewBox','0 0 16 16');
    const stroke = document.createElementNS('http://www.w3.org/2000/svg','path');
    stroke.setAttribute('d',a.target === '_blank' ? 'M4 12 12 4M5 4h7v7' : 'M2 8h11M9 4l4 4-4 4');
    stroke.setAttribute('fill','none');
    stroke.setAttribute('stroke','currentColor');
    stroke.setAttribute('stroke-width','1.7');
    icon.append(stroke);
    action.append(' ',icon);
    a.append(el('strong','',book.title),el('span','vj-catalog-kind',catalogKinds[book.id] || book.type),action);
    item.append(a);
    list.append(item);
  }
  const archiveLink = el('a','vj-archive-link',t('Sinopses e fichas das obras ↓','Synopses and book details ↓'));
  archiveLink.href = '#obras';
  archiveLink.addEventListener('click',() => catalog.close());
  catalog.append(ch,list,archiveLink);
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
    kind.textContent = book.type;
    heading.textContent = book.title;
    description.textContent = book.desc;
    read.textContent = (shortActions[book.id] || book.action) + ' →';
    read.setAttribute('aria-label',(shortActions[book.id] || book.action) + ' — ' + book.title);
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
        const wrapper = art.parentElement;
        art.remove();
        if (wrapper?.classList.contains('vj-125-art-link') || wrapper?.classList.contains('vj-latido-cover-link')) wrapper.remove();
        coverText.hidden = false;
      });
      art.src = book.image;
      if (book.id === '125-dimensao' || book.id === 'latido') {
        const artLink = el('a',book.id === 'latido' ? 'vj-latido-cover-link' : 'vj-125-art-link');
        setHref(artLink,book.url);
        artLink.setAttribute('aria-label',book.action+' — '+book.title);
        artLink.append(art);
        cover.prepend(artLink);
      } else cover.prepend(art);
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
  const shelfLink = button('vj-primary vj-shelf-link',t('Ver todas as obras','View all works'),event => openShelf(event.currentTarget));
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
    a.textContent = a.lang.startsWith('pt') ? 'PT' : 'EN';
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
