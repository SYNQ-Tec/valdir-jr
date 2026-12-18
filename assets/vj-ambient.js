(() => {
  'use strict';
  const audio = document.getElementById('ambient-audio');
  const toggle = document.getElementById('ambient-toggle');
  const slider = document.getElementById('ambient-volume');
  const status = document.getElementById('ambient-status');
  if (!audio || !toggle || !slider || !status) return;

  const en = document.documentElement.lang.toLowerCase().startsWith('en');
  const text = en ? {
    play: '♫ Play ambient music', pause: '♫ Pause ambient music',
    blocked: 'Press Play to start the soundtrack.',
    error: 'The soundtrack is unavailable. Press Play to retry.'
  } : {
    play: '♫ Ativar música ambiente', pause: '♫ Pausar música ambiente',
    blocked: 'Pressione Ativar para ouvir a trilha.',
    error: 'Não foi possível tocar a trilha. Pressione Ativar para tentar novamente.'
  };

  const get = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
  const set = (key, value) => { try { localStorage.setItem(key, value); } catch {} };
  const prefKey = 'vj-ambient-music';
  const volumeKey = 'ambient-volume';
  const saved = get(volumeKey);
  const initial = saved !== null && Number.isFinite(Number(saved))
    ? Math.max(0, Math.min(100, Number(saved))) : 18;
  slider.value = String(initial);
  audio.volume = initial / 100;
  let revision = 0;
  const source = './assets/vj-calm-ambiente.mp3';

  function sync() {
    const playing = !audio.paused && !audio.ended;
    toggle.setAttribute('aria-pressed', String(playing));
    toggle.textContent = playing ? text.pause : text.play;
  }

  async function start(manual) {
    const attempt = ++revision;
    if (!audio.getAttribute('src') || audio.error) audio.src = source;
    try {
      await audio.play();
      if (attempt !== revision) return;
      if (manual) set(prefKey, 'on');
      status.textContent = '';
    } catch (error) {
      if (attempt !== revision || error.name === 'AbortError') return;
      status.textContent = error.name === 'NotAllowedError' ? text.blocked : text.error;
    } finally {
      sync();
    }
  }

  toggle.addEventListener('click', () => {
    if (audio.paused) { void start(true); return; }
    ++revision;
    set(prefKey, 'off');
    audio.pause();
    status.textContent = '';
    sync();
  });
  slider.addEventListener('input', () => {
    audio.volume = Number(slider.value) / 100;
    set(volumeKey, slider.value);
  });
  audio.addEventListener('play', sync);
  audio.addEventListener('playing', () => { status.textContent = ''; sync(); });
  audio.addEventListener('pause', sync);
  audio.addEventListener('error', () => { status.textContent = text.error; sync(); });
  sync();

  // Never override a visitor's pause or try to bypass autoplay restrictions.
  // Some mobile browsers control volume only from the device itself.
  if (get(prefKey) !== 'off' && Math.abs(audio.volume - initial / 100) < .02) void start(false);
})();
