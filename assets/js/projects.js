'use strict';

(() => {
  const catalog = document.querySelector('#project-carousel');
  if (!catalog || typeof HTMLDialogElement === 'undefined') return;

  const media = {
    "eevee": {
      "date": "2026-09-25",
      "caption": "Captura do estudo de caso da EEVEE.",
      "color": "#9b2c26",
      "ink": "#fff0e4",
      "height": 174
    },
    "viral-bot": {
      "date": "2026-03-21",
      "caption": "Captura do estudo de caso do Viral Cuts Bot.",
      "color": "#e6d9bd",
      "ink": "#33230f",
      "height": 184
    },
    "olisnack": {
      "date": "2026-08-10",
      "caption": "Captura do estudo de caso da OliSnack API.",
      "color": "#d9a441",
      "ink": "#2a1a08",
      "height": 192
    },
    "ktalk": {
      "date": "2026-10-15",
      "caption": "Ilustração do fluxo de legendas no KTalk.",
      "color": "#1f6b74",
      "ink": "#effbfa",
      "height": 169
    },
    "graph-wars": {
      "date": "2026-11-23",
      "caption": "Ilustração de um desafio de caminhos em grafos.",
      "color": "#3d6b3f",
      "ink": "#f2f9ea",
      "height": 189
    },
    "calmamente": {
      "date": "2025-11-28",
      "caption": "Ilustração dos módulos do projeto em equipe.",
      "color": "#8fb7c6",
      "ink": "#10252e",
      "height": 174,
      "tags": [
        "Next.js",
        "Node.js",
        "Express",
        "MySQL"
      ]
    },
    "estoque": {
      "date": "2026-04-28",
      "caption": "Captura da tela de entrada do Sistema de estoque.",
      "color": "#5b3a24",
      "ink": "#ffeedd",
      "height": 151
    },
    "nutrisearch": {
      "date": "2026-03-31",
      "caption": "Captura da tela de busca do NutriSearch.",
      "color": "#8aa552",
      "ink": "#17200a",
      "height": 162
    },
    "dashboard": {
      "date": "2026-03-18",
      "caption": "Captura da interface do dashboard com dados de demonstração.",
      "color": "#c8683c",
      "ink": "#230d04",
      "height": 154,
      "shortTitle": "Dashboard"
    },
    "socratico": {
      "date": "2025-11-19",
      "caption": "Ilustração de uma sessão no terminal.",
      "color": "#27384a",
      "ink": "#e8f1f8",
      "height": 163,
      "shortTitle": "Conselheiro"
    },
    "portfolio": {
      "date": "2026-12-11",
      "caption": "Captura da abertura do portfólio.",
      "color": "#c9302c",
      "ink": "#fff5f2",
      "height": 148
    }
  };
  const projects = Array.from(catalog.querySelectorAll('.repository-project'), (card) => {
    const heading = card.querySelector('h3');
    const key = heading.id.replace(/-title$/, '');
    const info = media[key];
    const tags = Array.from(card.querySelectorAll('.tags span'), (tag) => tag.textContent);
    return {
      id: heading.id,
      title: heading.textContent,
      type: card.querySelector('.project-type').textContent,
      description: card.querySelector('.repository-description').textContent,
      tags: tags.length ? tags : info?.tags ?? [],
      actions: card.querySelectorAll('.repository-action, .case-link'),
      story: card.querySelector('.project-details'),
      info,
      image: info ? `assets/images/projects/${key}.webp` : null,
    };
  });
  if (!projects.length) return;
  window.portfolioProjects = projects;

  const shelf = document.createElement('div');
  shelf.className = 'project-shelf';
  shelf.innerHTML = `
    <div class="chalet-roof" aria-hidden="true"></div>
    <div class="project-shelf-frame">
      <div class="chalet-snow" aria-hidden="true"></div>
      <div class="project-shelf-rows" role="group" aria-label="Livros dos projetos" aria-describedby="project-shelf-hint"></div>
      <div class="project-shelf-display">
        <button type="button" class="project-shelf-cover" aria-haspopup="dialog" aria-controls="project-volume">
          <picture><img alt="" decoding="async" loading="lazy"></picture>
          <strong></strong>
        </button>
        <div class="project-shelf-selection">
          <p></p>
          <button type="button" class="project-shelf-action project-shelf-action--primary" aria-haspopup="dialog" aria-controls="project-volume">Abrir projeto <span aria-hidden="true">↗</span></button>
        </div>
      </div>
    </div>
    <p class="project-shelf-hint" id="project-shelf-hint">
      <span class="project-shelf-hint-mouse">Passe o mouse pela estante para explorar. Clique em um livro para abrir.</span>
      <span class="project-shelf-hint-touch">Deslize o dedo pelos livros para explorar. Toque de novo no livro para abrir.</span>
    </p>`;
  const cover = shelf.querySelector('.project-shelf-cover');
  const coverImage = cover.querySelector('img');
  const coverTitle = cover.querySelector('strong');
  const coverType = shelf.querySelector('.project-shelf-selection p');
  const openButton = shelf.querySelector('.project-shelf-selection button');

  const volume = document.createElement('dialog');
  volume.className = 'project-volume';
  volume.id = 'project-volume';
  volume.setAttribute('aria-labelledby', 'project-volume-title');
  volume.innerHTML = `
    <div class="project-volume-spread">
      <figure class="project-volume-media"><img alt="" decoding="async"><figcaption></figcaption></figure>
      <div class="project-volume-page">
        <div class="project-volume-top"><p class="project-volume-type"></p><button type="button" class="project-volume-close" aria-label="Fechar projeto" autofocus>×</button></div>
        <h2 id="project-volume-title"></h2>
        <p class="project-volume-description"></p>
        <dl class="project-volume-facts">
          <div class="project-volume-date"><dt>Último commit registrado</dt><dd><time></time></dd></div>
          <div class="project-volume-tools"><dt>Tecnologias</dt><dd><ul></ul></dd></div>
        </dl>
        <div class="project-volume-story"></div>
        <div class="project-volume-actions"></div>
      </div>
    </div>`;
  const volumeImage = volume.querySelector('img');
  const volumeTitle = volume.querySelector('h2');
  const volumeType = volume.querySelector('.project-volume-type');
  const volumeDescription = volume.querySelector('.project-volume-description');
  const volumeCaption = volume.querySelector('figcaption');
  const volumeDate = volume.querySelector('time');
  const volumeTools = volume.querySelector('ul');
  const volumeStory = volume.querySelector('.project-volume-story');
  const volumeActions = volume.querySelector('.project-volume-actions');
  const spread = volume.querySelector('.project-volume-spread');
  const dateFormat = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'long', timeZone: 'UTC' });
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const animationsEnabled = () => !reduceMotion.matches && !document.documentElement.classList.contains('motion-paused');
  let selected = -1;
  let previewing = false;
  let trigger = null;
  let coverTurn;

  function applyCoverStyle(element, info) {
    element.style.setProperty('--book-color', info?.color ?? '#3c6675');
    element.style.setProperty('--book-ink', info?.ink ?? '#f5fbfa');
    element.style.setProperty('--book-height', info?.height ?? 170);
  }

  function select(index) {
    if (selected === index) return;
    const project = projects[index];
    if (selected >= 0) books[selected].setAttribute('aria-pressed', 'false');
    books[index].setAttribute('aria-pressed', 'true');
    coverTitle.textContent = project.title;
    coverType.textContent = project.type;
    cover.setAttribute('aria-label', `Abrir ${project.title}`);
    coverImage.hidden = !project.image;
    if (project.image) coverImage.src = project.image;
    applyCoverStyle(cover, project.info);
    coverTurn?.cancel();
    if (selected >= 0 && animationsEnabled()) {
      coverTurn = cover.animate([
        { transform: 'perspective(580px) rotateY(-23deg) rotateZ(-5deg) translateX(4px)' },
        { transform: 'perspective(580px) rotateY(-6deg) rotateZ(-3deg)' },
      ], { duration: 235, easing: 'cubic-bezier(.2,.75,.2,1)' });
    }
    selected = index;
  }

  function openProject(index, button) {
    select(index);
    const project = projects[index];
    trigger = button;
    volumeTitle.textContent = project.title;
    volumeType.textContent = project.type;
    volumeDescription.textContent = project.description;
    volumeImage.closest('figure').hidden = !project.image;
    if (project.image) {
      volumeImage.src = project.image;
      volumeImage.alt = project.info.caption;
      volumeCaption.textContent = project.info.caption;
    }
    volumeDate.closest('.project-volume-date').hidden = !project.info?.date;
    if (project.info?.date) {
      volumeDate.dateTime = project.info.date;
      volumeDate.textContent = dateFormat.format(new Date(`${project.info.date}T00:00:00Z`));
    }
    volumeTools.closest('.project-volume-tools').hidden = !project.tags.length;
    volumeTools.replaceChildren(...project.tags.map((value) => {
      const item = document.createElement('li');
      item.textContent = value;
      return item;
    }));
    volumeStory.replaceChildren(...(project.story ? [project.story.cloneNode(true)] : []));
    volumeActions.replaceChildren(...Array.from(project.actions, (link) => {
      const action = link.cloneNode(true);
      action.className = link.classList.contains('repository-action')
        ? 'project-shelf-action project-shelf-action--primary' : 'project-shelf-action';
      return action;
    }));

    if (!volume.open) volume.showModal();
    volume.scrollTop = 0;
    if (animationsEnabled()) {
      const source = button.getBoundingClientRect();
      const target = volume.getBoundingClientRect();
      const inset = [source.top - target.top, target.right - source.right, target.bottom - source.bottom, source.left - target.left]
        .map((value) => `${Math.max(0, value)}px`).join(' ');
      spread.animate([
        { clipPath: `inset(${inset} round 6px)`, transform: 'perspective(1000px) rotateY(-9deg)' },
        { clipPath: 'inset(0 round 6px)', transform: 'none' },
      ], { duration: 360, easing: 'cubic-bezier(.2,.75,.2,1)' });
    }
  }

  const books = projects.map((project, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'project-spine';
    button.setAttribute('aria-label', project.title);
    button.setAttribute('aria-haspopup', 'dialog');
    button.setAttribute('aria-controls', volume.id);
    button.setAttribute('aria-pressed', 'false');
    button.innerHTML = '<span class="project-spine-label" aria-hidden="true"><span class="project-spine-title"></span></span>';
    button.querySelector('.project-spine-title').textContent = project.info?.shortTitle ?? project.title;
    applyCoverStyle(button, project.info);
    button.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'mouse') select(index);
    });
    button.addEventListener('focus', () => select(index));
    button.addEventListener('click', (event) => {
      // The first touch only shows the book below; keyboard clicks have no detail and always open.
      if (previewing && event.detail) { previewing = false; return; }
      openProject(index, button);
    });
    return button;
  });

  const rows = shelf.querySelector('.project-shelf-rows');
  for (let offset = 0; offset < books.length; offset += 6) {
    const row = document.createElement('div');
    row.className = 'project-shelf-row';
    row.append(...books.slice(offset, offset + 6));
    rows.append(row);
  }
  // A finger over the shelf works like the mouse: the book under it is shown below.
  const bookUnder = ({ clientX, clientY }) => books.indexOf(document.elementFromPoint(clientX, clientY)?.closest('.project-spine'));
  rows.addEventListener('pointerdown', (event) => {
    const index = bookUnder(event);
    previewing = event.pointerType !== 'mouse' && index >= 0 && index !== selected;
    if (previewing) select(index);
  });
  rows.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'mouse' || !event.isPrimary) return;
    const index = bookUnder(event);
    if (index < 0 || index === selected) return;
    previewing = true;
    select(index);
  }, { passive: true });
  rows.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    books[(selected + (event.key === 'ArrowRight' ? 1 : books.length - 1)) % books.length].focus();
  });

  cover.addEventListener('click', () => openProject(selected, cover));
  openButton.addEventListener('click', () => openProject(selected, openButton));
  volume.querySelector('button').addEventListener('click', () => volume.close());
  volume.addEventListener('click', (event) => { if (event.target === volume) volume.close(); });
  volume.addEventListener('close', () => trigger?.focus({ preventScroll: true }));

  function openFromHash() {
    const index = projects.findIndex(({ id }) => `#${id}` === window.location.hash);
    if (index < 0) return;
    document.querySelector('#projects').scrollIntoView({ block: 'start' });
    openProject(index, books[index]);
  }

  catalog.before(shelf);
  document.body.append(volume);
  catalog.hidden = true;
  select(0);
  window.addEventListener('hashchange', openFromHash);
  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    const link = event.target.closest('a[href^="#"]');
    if (!link || link.hash !== window.location.hash || !projects.some(({ id }) => `#${id}` === link.hash)) return;
    event.preventDefault();
    openFromHash();
  });
  openFromHash();
})();
