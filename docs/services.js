(() => {
  const section = document.getElementById('services');
  const explorer = section.querySelector('.services-explorer');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = matchMedia('(min-width: 1024px)');
  const contact = document.getElementById('contact');
  const services = [...section.querySelectorAll('.service-list details')].map(record => ({
    id: record.dataset.service,
    illustration: record.dataset.illustration,
    video: record.dataset.video,
    poster: record.dataset.poster,
    number: record.querySelector('summary span').textContent,
    title: record.querySelector('summary h3').textContent,
    content: record.querySelector('.service-content'),
  }));

  for (const { content } of services) {
    const secondary = content.querySelector('[data-service-destination]');
    const id = secondary.dataset.serviceDestination;
    if (document.getElementById(id)) secondary.hash = id;
  }

  explorer.innerHTML =
    '<div class="services-selectors" role="tablist" aria-label="Service options" aria-orientation="vertical"></div>' +
    '<div class="services-panels" id="services-panels"></div>';
  const motionControl = document.createElement('button');
  motionControl.type = 'button';
  motionControl.className = 'services-motion-toggle';
  motionControl.setAttribute('aria-controls', 'services-panels');
  section.querySelector('.section-head').append(motionControl);
  const selectors = explorer.querySelector('.services-selectors');
  const panels = explorer.querySelector('.services-panels');

  const controls = services.map(({ id, number, title, content }) => {
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.className = 'services-tab';
    tab.id = 'service-tab-' + id;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', 'service-panel-' + id);
    tab.innerHTML = '<span class="services-number" aria-hidden="true"></span><span class="services-name"></span>' +
      '<span class="services-arrow" aria-hidden="true">→</span>';
    tab.querySelector('.services-number').textContent = number;
    tab.querySelector('.services-name').textContent = title;
    selectors.append(tab);

    const panel = document.createElement('div');
    panel.className = 'services-panel';
    panel.id = 'service-panel-' + id;
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    panel.innerHTML = '<div class="services-art"><div class="services-media">' +
      '<img alt="" width="640" height="480">' +
      '</div></div><div class="services-info"><h3></h3></div>';
    const art = panel.querySelector('.services-art');
    const media = art.querySelector('.services-media');
    const info = panel.querySelector('.services-info');
    const poster = media.querySelector('img');
    info.querySelector('h3').textContent = title;
    info.append(content.cloneNode(true));
    panels.append(panel);

    return { tab, panel, art, info, media, poster };
  });

  let active = -1;
  let panelInView = false;
  let playbackTarget;
  let motionPreference;
  let blocked = false;
  let player;
  let pendingSelection = 0;
  let mobileTransition;

  function updateOrientation() {
    selectors.setAttribute('aria-orientation', desktop.matches ? 'vertical' : 'horizontal');
  }

  function motionEnabled() {
    return motionPreference ?? !motion.matches;
  }

  function updateControl() {
    const action = !motionEnabled() ? 'Play' : blocked ? 'Retry' : 'Pause';
    const label = action + ' service motion';
    if (motionControl.textContent !== label) motionControl.textContent = label;
  }

  function pause(state) {
    state.attempt++;
    state.pending = false;
    clearTimeout(state.timer);
    state.video.pause();
  }

  function removeVideo() {
    if (!player) return;
    const state = player;
    player = undefined;
    pause(state);
    state.video.removeAttribute('src');
    state.video.load();
    state.video.remove();
    state.media.removeAttribute('data-video-ready');
  }

  function usePoster(state) {
    if (player !== state) return;
    blocked = true;
    removeVideo();
    updateControl();
  }

  function loadPoster(index = active) {
    const { poster } = controls[index];
    if (poster.hasAttribute('src')) return poster;
    const service = services[index];
    poster.addEventListener('error', () => { poster.src = service.illustration; }, { once: true });
    poster.src = service.poster;
    return poster;
  }

  function createPlayer() {
    const { media } = controls[active];
    const service = services[active];
    const video = document.createElement('video');
    video.width = 640;
    video.height = 480;
    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = 'none';
    video.poster = service.poster;
    video.setAttribute('aria-hidden', 'true');
    const state = { video, media, pending: false, attempt: 0, timer: undefined };
    player = state;
    video.addEventListener('error', () => usePoster(state));
    video.src = service.video;
    media.prepend(video);
    return state;
  }

  function startPlayback(state) {
    if (state.pending || !state.video.paused) return;
    const attempt = ++state.attempt;
    const current = () => player === state && state.attempt === attempt;
    state.pending = true;
    state.timer = setTimeout(() => {
      if (current()) usePoster(state);
    }, 5000);
    state.video.play().then(() => {
      if (!current()) return;
      clearTimeout(state.timer);
      state.pending = false;
      state.media.setAttribute('data-video-ready', '');
    }, () => {
      if (current()) usePoster(state);
    });
  }

  function syncPlayback() {
    if (active < 0) return;
    loadPoster();
    if (!motionEnabled()) {
      removeVideo();
    } else if (!panelInView || document.hidden || blocked) {
      if (player) pause(player);
    } else {
      startPlayback(player ?? createPlayer());
    }
    updateControl();
  }

  const mediaObserver = new IntersectionObserver(([entry]) => {
    if (entry.target !== playbackTarget) return;
    panelInView = entry.isIntersecting && entry.intersectionRatio > 0;
    if (panelInView && !desktop.matches) controls.forEach((_, i) => loadPoster(i));
    syncPlayback();
  });
  function observePlayback() {
    // The stacked mobile panel can be much taller than the artwork itself.
    const target = desktop.matches ? panels : controls[active].art;
    if (target === playbackTarget) return;
    mediaObserver.disconnect();
    playbackTarget = target;
    panelInView = false;
    mediaObserver.observe(target);
  }
  const selectorObserver = new IntersectionObserver(([entry]) => {
    selectors.toggleAttribute('data-in-view', entry.isIntersecting);
  });
  function observeMobileCards() {
    if (desktop.matches) selectorObserver.disconnect();
    else selectorObserver.observe(selectors);
  }
  desktop.addEventListener('change', () => {
    pendingSelection++;
    clearMobileTransition();
    updateOrientation();
    observeMobileCards();
    observePlayback();
    syncPlayback();
  });
  motion.addEventListener('change', () => {
    if (motion.matches) clearMobileTransition();
    if (motion.matches && motionPreference === true) motionPreference = undefined;
    syncPlayback();
  });
  document.addEventListener('visibilitychange', syncPlayback);

  function clearMobileTransition() {
    if (!mobileTransition) return;
    const { outgoing, animations } = mobileTransition;
    mobileTransition = undefined;
    delete outgoing.panel.dataset.leavingArt;
    animations.forEach(animation => animation.cancel());
  }

  function animateMobileSelection(outgoing, incoming) {
    outgoing.panel.dataset.leavingArt = '';
    const timing = { duration: 280, easing: 'ease-out', fill: 'both' };
    const animations = [
      outgoing.art.animate({ opacity: [1, 0] }, timing),
      incoming.art.animate({ opacity: [0, 1] }, timing),
      incoming.info.animate({ opacity: [.3, 1], transform: ['translateY(6px)', 'none'] }, timing)
    ];
    const transition = { outgoing, animations };
    mobileTransition = transition;
    animations[0].addEventListener('finish', () => {
      if (mobileTransition === transition) clearMobileTransition();
    }, { once: true });
  }

  function select(index, moveFocus = false) {
    if (active !== index) {
      const previous = active;
      clearMobileTransition();
      removeVideo();
      active = index;
      blocked = false;
      controls.forEach(({ tab, panel }, i) => {
        const selected = i === index;
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
        panel.inert = !selected;
        panel.setAttribute('aria-hidden', String(!selected));
        panel.getAnimations().forEach(animation => animation.cancel());
      });
      if (previous !== -1 && !motion.matches) {
        if (desktop.matches) {
          controls[index].panel.animate([{ opacity: .45 }, { opacity: 1 }], {
            duration: 190, easing: 'ease-out',
          });
        } else {
          animateMobileSelection(controls[previous], controls[index]);
        }
      }
      observePlayback();
      syncPlayback();
    }
    if (moveFocus) controls[index].tab.focus({ preventScroll: !desktop.matches });
  }

  function requestSelection(index, moveFocus = false) {
    const request = ++pendingSelection;
    if (desktop.matches || index === active) {
      select(index, moveFocus);
      return;
    }
    // Keep the outgoing panel visible until the next static artwork is ready.
    const poster = loadPoster(index);
    const show = () => {
      if (request === pendingSelection) select(index, moveFocus);
    };
    poster.decode().then(show, show);
  }

  motionControl.addEventListener('click', () => {
    motionPreference = !motionEnabled() || blocked;
    blocked = false;
    syncPlayback();
  });

  controls.forEach(({ tab }, index) => {
    tab.addEventListener('click', () => requestSelection(index));
    tab.addEventListener('keydown', event => {
      const last = controls.length - 1;
      const destinations = {
        ArrowUp: index === 0 ? last : index - 1,
        ArrowDown: index === last ? 0 : index + 1,
        Home: 0,
        End: last,
      };
      if (!desktop.matches) {
        destinations.ArrowLeft = index % 2 ? index - 1 : index;
        destinations.ArrowRight = index % 2 ? index : index + 1;
        destinations.ArrowUp = index < 2 ? index : index - 2;
        destinations.ArrowDown = index < 2 ? index + 2 : index;
      }
      const next = destinations[event.key];
      if (typeof next !== 'number') return;
      event.preventDefault();
      requestSelection(next, true);
    });
  });

  section.addEventListener('click', event => {
    const inquiry = event.target.closest('[data-service-inquiry]');
    if (inquiry && contact) contact.dataset.service = inquiry.dataset.serviceInquiry;
  });

  updateOrientation();
  select(0);
  explorer.hidden = false;
  section.classList.add('services-enhanced');
  observeMobileCards();
})();

