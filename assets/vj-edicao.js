(() => {
  const reader = document.querySelector('.vj-edition');
  if (!reader) return;
  const poems = Array.from(reader.querySelectorAll('.vj-poem'));
  const select = reader.querySelector('#vj-poem-select');
  const prev = reader.querySelector('#vj-previous');
  const next = reader.querySelector('#vj-next');
  const count = reader.querySelector('#vj-edition-count');
  let index = 0;
  function show(target, focus) {
    if (!Number.isInteger(target) || target < 0 || target >= poems.length) return;
    index = target;
    poems.forEach((poem,i) => {poem.hidden = i !== index;});
    select.value = String(index);
    prev.disabled = index === 0;
    next.disabled = index === poems.length-1;
    count.textContent = (index+1) + ' / ' + poems.length;
    if (focus) {
      const title = poems[index].querySelector('h3');
      title.focus({preventScroll:true});
      title.scrollIntoView({behavior:'instant',block:'start'});
    }
  }
  prev.addEventListener('click',() => show(index-1,true));
  next.addEventListener('click',() => show(index+1,true));
  select.addEventListener('change',() => show(Number(select.value),true));
  document.querySelectorAll('.vj-edition-tools,.vj-edition-controls').forEach(el => {el.hidden=false;});
  function route() {
    const match = location.hash.match(/^#poema-(\d+)$/);
    if (match) show(Number(match[1])-1,true);
  }
  show(0,false);
  window.addEventListener('hashchange',route);
  route();
  const lang = new URLSearchParams(location.search).get('lang');
  if (lang==='en'||lang==='es') document.querySelector('[data-lang="'+lang+'"]')?.click();
})();
