'use strict';

// Landscape changes, spatial panels, snowfall and the project player.
(() => {
  const root = document.documentElement;
  const clamp = (value) => Math.min(1, Math.max(0, value));

  // Each section brings in its own landscape as it enters the screen.
  const scenes = Array.from(document.querySelectorAll('.scene'), (element) => ({
    element,
    section: document.getElementById(element.dataset.scene),
    shown: 0,
  }));
  const winter = scenes.findIndex(({ element }) => element.dataset.scene === 'projects');
  const winterShown = () => (scenes[winter]?.shown ?? 0) * (1 - (scenes[winter + 1]?.shown ?? 0));
  let sceneFrame = 0;
  function updateScenes() {
    sceneFrame = 0;
    const height = window.innerHeight;
    scenes.forEach((scene) => {
      const top = scene.section.getBoundingClientRect().top;
      if (top < height * 2.2) scene.element.classList.add('is-ready');
      const step = clamp((height * 0.95 - top) / (height * 0.6));
      scene.shown = step * step * (3 - 2 * step);
      scene.element.style.setProperty('--shown', scene.shown.toFixed(3));
    });
    // Only paint the photos that can still be seen behind the current one.
    const covering = scenes.findLastIndex(({ shown }) => shown === 1);
    scenes.forEach(({ element, shown }, index) => {
      element.classList.toggle('is-visible', shown > 0 && index >= covering);
    });
    syncSnow();
  }
  function requestScenes() {
    if (!sceneFrame) sceneFrame = requestAnimationFrame(updateScenes);
  }
  window.addEventListener('scroll', requestScenes, { passive: true });
  window.addEventListener('resize', requestScenes, { passive: true });
  window.addEventListener('load', requestScenes);

  // The panels and the name answer to the mouse at different depths.
  let driftFrame = 0;
  function setDrift(x, y) {
    cancelAnimationFrame(driftFrame);
    driftFrame = requestAnimationFrame(() => {
      root.style.setProperty('--drift-x', x.toFixed(3));
      root.style.setProperty('--drift-y', y.toFixed(3));
    });
  }
  window.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse' || !motionAllowed() || window.scrollY > window.innerHeight) return;
    setDrift(event.clientX / window.innerWidth * 2 - 1, event.clientY / window.innerHeight * 2 - 1);
  }, { passive: true });
  root.addEventListener('pointerleave', () => setDrift(0, 0));

  // Snowfall: always on around the chalet, and anywhere through the slider.
  const canvas = document.querySelector('.snowfall');
  const context = canvas.getContext('2d');
  const flakes = [];
  let snowLevel = 0;
  let snowFrame = 0;
  let lastTime = 0;
  let width = 0;
  let height = 0;
  function resizeSnow() {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.fillStyle = '#fff';
  }
  const snowTarget = () => Math.max(snowLevel, winterShown() * 0.42);
  function drawSnow(time) {
    const elapsed = Math.min(50, time - (lastTime || time)) / 1000;
    lastTime = time;
    const target = motionAllowed() ? Math.round(snowTarget() * Math.min(260, width * height / 4200)) : 0;
    while (flakes.length < target) {
      const depth = Math.random();
      flakes.push({ x: Math.random() * width, y: Math.random() * height, depth, phase: Math.random() * 6.28 });
    }
    if (flakes.length > target) flakes.length = target;
    context.clearRect(0, 0, width, height);
    flakes.forEach((flake) => {
      flake.y += (24 + flake.depth * 66) * elapsed;
      flake.phase += elapsed * 0.9;
      flake.x += (Math.sin(flake.phase) * 13 + 7) * (0.4 + flake.depth) * elapsed;
      if (flake.y > height + 5) { flake.y = -5; flake.x = Math.random() * width; }
      if (flake.x > width + 5) flake.x = -5;
      context.globalAlpha = 0.35 + flake.depth * 0.55;
      context.beginPath();
      context.arc(flake.x, flake.y, 0.7 + flake.depth * 2.1, 0, 6.283);
      context.fill();
    });
    snowFrame = target && !document.hidden ? requestAnimationFrame(drawSnow) : 0;
    if (!snowFrame) lastTime = 0;
  }
  function syncSnow() {
    if (!snowFrame && motionAllowed() && !document.hidden && snowTarget() > 0.01) snowFrame = requestAnimationFrame(drawSnow);
  }
  window.addEventListener('resize', resizeSnow, { passive: true });
  document.addEventListener('visibilitychange', syncSnow);
  resizeSnow();

  // Control center sliders
  document.querySelectorAll('[data-control]').forEach((input) => {
    const slider = input.closest('.cc-slider');
    const apply = () => {
      const level = (input.value - input.min) / (input.max - input.min);
      slider.style.setProperty('--level', level.toFixed(3));
      if (input.dataset.control === 'light') root.style.setProperty('--light', input.value / 100);
      else { snowLevel = level; syncSnow(); }
    };
    // Drag anywhere on the tile, like the native control.
    const drag = (event) => {
      const { top, bottom } = slider.getBoundingClientRect();
      const level = clamp((bottom - event.clientY) / (bottom - top));
      input.value = Number(input.min) + level * (input.max - input.min);
      apply();
    };
    slider.addEventListener('pointerdown', (event) => {
      event.preventDefault();
      input.focus({ preventScroll: true });
      slider.setPointerCapture(event.pointerId);
      drag(event);
    });
    slider.addEventListener('pointermove', (event) => {
      if (slider.hasPointerCapture(event.pointerId)) drag(event);
    });
    input.addEventListener('input', apply);
    apply();
  });

  // GitHub activity: the latest weeks of the public contribution calendar.
  const activity = document.querySelector('.cc-activity');
  const activityGraph = activity.querySelector('.activity-graph');
  const activityWeeks = 12;
  function paintActivity(levels) {
    const weeks = Math.ceil(levels.length / 7);
    const recent = levels.slice(Math.max(0, weeks - activityWeeks) * 7);
    activityGraph.replaceChildren(...Array.from({ length: activityWeeks * 7 }, (_, index) => {
      const day = document.createElement('i');
      day.className = index < recent.length ? `is-${recent[index]}` : 'is-later';
      day.style.setProperty('--week', Math.floor(index / 7));
      return day;
    }));
  }
  paintActivity('0'.repeat(activityWeeks * 7));
  fetch('api/contributions')
    .then((response) => (response.ok ? response.json() : Promise.reject(new Error(response.status))))
    .then(({ total, levels }) => {
      const count = total.toLocaleString('pt-BR');
      const noun = total === 1 ? 'contribuição' : 'contribuições';
      paintActivity(levels);
      activityGraph.classList.add('is-ready');
      activity.querySelector('strong').textContent = `${count} ${noun}`;
      activity.querySelector('.activity-label span').textContent = 'no último ano';
      activity.setAttribute('aria-label', `Atividade no GitHub: ${count} ${noun} no último ano`);
    })
    .catch(() => {}); // Without the data, the panel is still a link to the profile.

  const motionButton = document.querySelector('.cc-motion');
  const footerToggle = document.querySelector('#effects-toggle');
  function syncMotion() {
    const paused = !motionAllowed();
    motionButton.disabled = motionQuery.matches;
    motionButton.setAttribute('aria-pressed', String(paused));
    if (paused) {
      setDrift(0, 0);
      cancelAnimationFrame(snowFrame);
      snowFrame = 0;
      lastTime = 0;
      context.clearRect(0, 0, width, height);
      setPlaying(false);
    } else syncSnow();
  }
  motionButton.addEventListener('click', () => footerToggle.click());
  document.addEventListener('effectschange', syncMotion);
  motionQuery.addEventListener('change', syncMotion);

  // Focus replaces the control center, as on the phone.
  const controlCenter = document.querySelector('.control-center');
  const focusPanel = document.querySelector('.focus-panel');
  const focusButton = document.querySelector('.cc-focus');
  function toggleFocus(open) {
    controlCenter.classList.add('is-returning');
    controlCenter.hidden = open;
    focusPanel.hidden = !open;
    focusButton.setAttribute('aria-expanded', String(open));
    (open ? focusPanel.querySelector('.focus-pill') : focusButton).focus({ preventScroll: true });
  }
  focusButton.addEventListener('click', () => toggleFocus(true));
  focusPanel.querySelector('.focus-back').addEventListener('click', () => toggleFocus(false));
  focusPanel.addEventListener('keydown', (event) => { if (event.key === 'Escape') toggleFocus(false); });

  // Player: browse the same projects as the shelf.
  const player = document.querySelector('.player');
  const projects = window.portfolioProjects ?? [];
  const playButton = player.querySelector('[data-player="toggle"]');
  const trackTime = 7000;
  let track = 0;
  let played = 0;
  let playing = false;
  let playFrame = 0;
  let playTime = 0;
  function showTrack(index, direction = 1) {
    track = (index + projects.length) % projects.length;
    played = 0;
    const project = projects[track];
    const image = player.querySelector('.player-art img');
    player.style.setProperty('--tone', project.info?.color ?? '#3c6675');
    player.querySelector('#player-title').textContent = project.title;
    const type = project.type.toLocaleLowerCase('pt-BR');
    player.querySelector('.player-type').textContent = type.charAt(0).toLocaleUpperCase('pt-BR') + type.slice(1).replace(/\b(api|ia|mvc)\b/g, (word) => word.toLocaleUpperCase('pt-BR'));
    player.querySelector('.player-count').innerHTML = `<span>${track + 1} de ${projects.length}</span><span>${project.tags[0] ?? ''}</span>`;
    player.querySelector('.player-open').hash = project.id;
    if (project.image) image.src = project.image;
    if (motionAllowed()) {
      image.animate([
        { opacity: 0, transform: `translateX(${direction * 34}px) scale(.94)` },
        { opacity: 1, transform: 'none' },
      ], { duration: 420, easing: 'cubic-bezier(.22,1,.36,1)' });
    }
    paintProgress();
  }
  function paintProgress() {
    player.style.setProperty('--progress', clamp(played / trackTime).toFixed(4));
  }
  function play(time) {
    if (!playing) return;
    const away = window.scrollY > window.innerHeight * 1.5;
    if (!away) played += Math.min(100, time - (playTime || time));
    playTime = time;
    if (played >= trackTime) showTrack(track + 1);
    else paintProgress();
    playFrame = requestAnimationFrame(play);
  }
  function setPlaying(next) {
    playing = next && projects.length > 1;
    playTime = 0;
    cancelAnimationFrame(playFrame);
    playButton.setAttribute('aria-pressed', String(playing));
    playButton.querySelector('use').setAttribute('href', playing ? '#ui-pause' : '#ui-play');
    if (playing) playFrame = requestAnimationFrame(play);
  }
  if (projects.length) {
    player.querySelector('.player-controls').hidden = false;
    player.querySelector('[data-player="prev"]').addEventListener('click', () => showTrack(track - 1, -1));
    player.querySelector('[data-player="next"]').addEventListener('click', () => showTrack(track + 1));
    playButton.addEventListener('click', () => setPlaying(!playing));
    showTrack(0);
    setPlaying(motionAllowed());
  }

  syncMotion();
  updateScenes();
})();
