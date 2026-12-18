(() => {
  const languages = document.querySelectorAll('[data-lang]');
  const labels = {
    pt:['pt-BR','Nesta página','Idiomas da interface'],
    en:['en','On this page','Interface languages'],
    es:['es','En esta página','Idiomas de la interfaz'],
  };
  function change(lang) {
    if (!Object.hasOwn(labels,lang)) return;
    const label = labels[lang];
    document.documentElement.lang = label[0];
    document.querySelector('.site-nav').setAttribute('aria-label',label[1]);
    document.querySelector('.languages').setAttribute('aria-label',label[2]);
    for(const el of document.querySelectorAll('[data-pt]')){
      const value = el.getAttribute('data-'+lang);
      if (value !== null) el.textContent = value;
    }
    for(const group of document.querySelectorAll('[data-opt-pt]'))group.label=group.getAttribute('data-opt-'+lang);
    for(const img of document.querySelectorAll('[data-alt-pt]')){
      const alt = img.getAttribute('data-alt-'+lang);
      if (alt !== null) img.alt = alt;
    }
    for(const button of languages) button.setAttribute('aria-pressed',String(button.dataset.lang === lang));
  }
  for(const button of languages)button.addEventListener('click',()=>change(button.dataset.lang));
  if(location.hash==='#fragmentos') document.getElementById('fragmentos').open=true;
})();
