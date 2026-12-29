(() => {
  for (const card of document.querySelectorAll('.five-featured-video')) {
    const video = card.querySelector('video'), button = card.querySelector('.five-featured-video-sound'), help = card.querySelector('.five-featured-video-help');
    if (!video || !button || !help) continue;
    const silent = () => video.muted || video.volume === 0;
    function refresh() {
      if (video.ended) {
        button.textContent = 'Volver a ver con sonido';
        help.textContent = 'Disfruta nuevamente la locución del Five.';
      } else if (silent()) {
        button.textContent = '🔊 Ver con sonido desde el inicio';
        help.textContent = video.paused ? 'Pulsa para reproducir el video con la locución.' : 'Reproducción automática sin sonido.';
      } else if (video.paused) {
        button.textContent = '▶ Continuar con sonido';
        help.textContent = 'El video está en pausa.';
      } else {
        button.textContent = 'Silenciar video';
        help.textContent = 'Reproduciendo con locución deportiva.';
      }
    }
    button.hidden = false;
    button.addEventListener('click', () => {
      if (!video.paused && !silent() && !video.ended) { video.muted = true; refresh(); return; }
      const restart = silent() || video.ended;
      video.muted = false;
      if (video.volume === 0) video.volume = 1;
      if (restart) { try { video.currentTime = 0; } catch (_) {} }
      video.play().catch(() => { video.controls = true; refresh(); });
      refresh();
    });
    for (const event of ['play','playing','pause','ended','volumechange']) video.addEventListener(event, refresh);
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.autoplay = false;
      video.pause();
    }
    refresh();
  }
})();
