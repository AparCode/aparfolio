/* The instrumentals player in the Music header. Nothing loads or plays until someone presses Play. Playback moves to
   the next one by itself and stops after the last one. Switching to Tech or opening an outside link pauses it. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const player = $('player'), audio = new Audio();
  audio.preload = 'none';
  let current = 0;

  function label(button, name, icon) {
    button.setAttribute('aria-label', name);
    button.querySelector('use').setAttribute('href', '#' + icon);
  }
  function render() {
    label($('playerToggle'), audio.paused ? 'Play' : 'Pause', audio.paused ? 'icon-play' : 'icon-pause');
    label($('playerMute'), audio.muted ? 'Unmute' : 'Mute', audio.muted ? 'icon-muted' : 'icon-sound');
  }
  function show(index) {
    current = (index + INSTRUMENTALS.length) % INSTRUMENTALS.length;
    $('playerTitle').textContent = INSTRUMENTALS[current].title;
    $('playerCredit').textContent = INSTRUMENTALS[current].credit;
  }
  function play() {
    if (!audio.src || audio.error) audio.src = INSTRUMENTALS[current].src;
    player.classList.add('started');
    // A failed load is reported by the error event; a play() interrupted by Skip needs no message.
    audio.play().catch(() => {});
  }
  function go(step) {
    show(current + step);
    audio.src = INSTRUMENTALS[current].src;
    play();
  }

  ['play', 'pause', 'volumechange'].forEach(type => audio.addEventListener(type, render));
  audio.addEventListener('ended', () => { if (current < INSTRUMENTALS.length - 1) go(1); });
  audio.addEventListener('error', () => {
    audio.pause();
    $('playerTitle').textContent = 'Couldn’t load';
  });

  $('playerBack').addEventListener('click', () => go(-1));
  $('playerSkip').addEventListener('click', () => go(1));
  $('playerToggle').addEventListener('click', () => {
    if (!audio.paused) return audio.pause();
    if (audio.error) show(current);
    play();
  });
  $('playerMute').addEventListener('click', () => { audio.muted = !audio.muted; });
  document.addEventListener('modechange', () => audio.pause());
  document.addEventListener('click', event => { if (event.target.closest('a[target=_blank]')) audio.pause(); });
  show(0);
  render();
})();
