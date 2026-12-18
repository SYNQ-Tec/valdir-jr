const pdfjsRoot = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@6.5.438/legacy/build/';
const storage = 'https://eqbcaxrkuscgclzbexpl.supabase.co/storage/v1/object/public/literary-webbook-release/';
const editions = new Map([
  ['quase', ['Quase Inteiro','quase-inteiro.pdf.pdf']],
  ['nostalgia', ['Nenhum Traço de Nostalgia','nenhum-traco-de-nostalgia.pdf']],
]);
const params = new URLSearchParams(location.search);
const langEn = params.get('lang') === 'en';
const t = (pt,en) => langEn ? en : pt;
const slug = params.get('obra');
const edition = editions.get(slug);
const $ = id => document.getElementById(id);
document.documentElement.lang = langEn ? 'en' : 'pt-BR';
$('back').textContent = t('← Voltar ao site','← Back to site');
$('back').href = (langEn ? './en.html' : './') + (edition ? '#' + slug : '');
$('previous').textContent = t('Anterior','Previous');
$('next').textContent = t('Próxima','Next');
$('number-label').textContent = t('Página','Page');
$('retry').textContent = t('Tentar novamente','Try again');
$('transcript-label').textContent = t('Mostrar texto selecionável da página','Show selectable text from this page');
$('download').textContent = t('Baixar PDF','Download PDF');

let doc, displayed = 1, downloadUrl;
let sequence = 0, renderTask;
function showError(error) {
  console.error(error);
  $('status').textContent = t('Não foi possível carregar a leitura. Tente novamente ou baixe o PDF.','The reader could not load. Try again or download the PDF.');
  $('retry').hidden = false;
}
async function go(number) {
  if (!doc || !Number.isInteger(number)) return;
  const pageNumber = Math.max(1,Math.min(doc.numPages,number));
  const seq = ++sequence;
  renderTask?.cancel();
  displayed = pageNumber;
  $('number').value = pageNumber;
  $('previous').disabled = pageNumber === 1;
  $('next').disabled = pageNumber === doc.numPages;
  $('page').hidden = true;
  $('transcript').hidden = true;
  $('status').textContent = t('Carregando a página…','Loading the page…');
  try {
    const page = await doc.getPage(pageNumber);
    if (seq !== sequence) return;
    const prepared = document.createElement('canvas');
    const base = page.getViewport({scale:1});
    const viewport = page.getViewport({scale:Math.min(1600/base.width,2300/base.height)});
    prepared.width = Math.ceil(viewport.width);
    prepared.height = Math.ceil(viewport.height);
    renderTask = page.render({canvas:prepared,viewport});
    await renderTask.promise;
    if (seq !== sequence) return;
    const visible = $('canvas');
    visible.width = prepared.width;
    visible.height = prepared.height;
    visible.getContext('2d').drawImage(prepared,0,0);
    const label = t('Página ','Page ') + pageNumber + t(' de ',' of ') + doc.numPages;
    visible.setAttribute('aria-label',label);
    $('page').hidden = false;
    $('status').textContent = label;
    $('retry').hidden = true;
    try {
      const text = await page.getTextContent();
      if (seq !== sequence) return;
      $('selectable').textContent = text.items.map(item => (item.str ?? '') + (item.hasEOL ? '\n' : ' ')).join('').trim();
      $('transcript').hidden = !$('selectable').textContent;
    } catch {}
  } catch(error) {
    if (seq === sequence && error?.name !== 'RenderingCancelledException') showError(error);
  }
}
async function start() {
  $('retry').hidden = true;
  $('status').textContent = t('Carregando a edição…','Loading the edition…');
  try {
    const pdfjs = await import(pdfjsRoot + 'pdf.min.mjs');
    pdfjs.GlobalWorkerOptions.workerSrc = pdfjsRoot + 'pdf.worker.min.mjs';
    doc = await pdfjs.getDocument({url:storage+edition[1],isEvalSupported:false,enableXfa:false}).promise;
    $('number').max = doc.numPages;
    $('total').textContent = '/ ' + doc.numPages;
    $('controls').hidden = false;
    await go(displayed);
  } catch(error) { showError(error); }
}
if (!edition) {
  $('status').textContent = t('Selecione uma obra no site.','Select a book on the site.');
} else {
  document.title = edition[0] + ' | Valdir Jr';
  $('book').textContent = edition[0];
  const download = $('download');
  download.href = storage+edition[1] + '?download=';
  download.hidden = false;
  download.addEventListener('click',async event => {
    if (downloadUrl) return;
    event.preventDefault();
    if (download.dataset.busy) return;
    download.dataset.busy = '1';
    try {
      const response = await fetch(storage+edition[1]);
      if (!response.ok) throw Error('PDF unavailable');
      downloadUrl = URL.createObjectURL(await response.blob());
      download.href = downloadUrl;
      download.download = slug === 'quase' ? 'quase-inteiro.pdf' : 'nenhum-traco-de-nostalgia.pdf';
      download.click();
    } catch { location.href = storage+edition[1]+'?download='; }
    finally { delete download.dataset.busy; }
  });
  $('retry').addEventListener('click',() => doc ? go(displayed) : start());
  $('previous').addEventListener('click',() => go(displayed-1));
  $('next').addEventListener('click',() => go(displayed+1));
  $('controls').addEventListener('submit',event => {event.preventDefault();go($('number').valueAsNumber);});
  $('number').addEventListener('change',() => go($('number').valueAsNumber));
  start();
}
