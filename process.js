(() => {
  const section = document.getElementById('process');
  const journey = section.querySelector('.process-journey');
  const stageList = section.querySelector('.process-stages');
  const dialog = section.querySelector('dialog');
  const title = dialog.querySelector('h3');
  const description = dialog.querySelector('#process-dialog-description');
  const counter = dialog.querySelector('.process-counter');
  const cards = dialog.querySelector('.process-cards');
  const outcome = dialog.querySelector('.process-outcome p');
  const close = dialog.querySelector('.process-close');
  const previous = dialog.querySelector('.process-prev');
  const next = dialog.querySelector('.process-next');

  const stages = [
    {
      title: 'Discover',
      summary: 'Understand your goals and opportunities.',
      description: 'We establish a clear direction for your project.',
      cards: [
        ['search', 'Business Discovery', 'Understand your business and audience.'],
        ['layers', 'Requirements', 'Define functionality and objectives.'],
        ['compass', 'Digital Strategy', 'Identify the right digital solution.'],
        ['flag', 'Project Roadmap', 'Establish scope and milestones.'],
      ],
      outcome: 'A clear project direction and agreed scope.',
    },
    {
      title: 'Design',
      summary: 'Shape a focused, strategic solution.',
      description: 'We transform your vision into a distinctive visual experience.',
      cards: [
        ['compass', 'Visual Direction', 'Establish colors, typography and visual identity.'],
        ['window', 'Interface Design', 'Create high-fidelity website layouts.'],
        ['devices', 'Responsive Design', 'Design for desktop, tablet and mobile.'],
        ['check', 'Design Approval', 'Refine the experience through your feedback.'],
      ],
      outcome: 'An approved visual design ready for development.',
    },
    {
      title: 'Develop',
      summary: 'Build with precision, performance and scalability in mind.',
      description: 'We transform the approved design into a functional digital product.',
      cards: [
        ['code', 'Frontend Development', 'Build responsive and functional interfaces.'],
        ['layers', 'Backend Integration', 'Connect databases and application functionality where required.'],
        ['chart', 'Technical Optimization', 'Refine performance, accessibility and technical SEO.'],
        ['check', 'Quality Assurance', 'Test browser compatibility and functionality.'],
      ],
      outcome: 'A functional, tested digital product ready for launch.',
    },
    {
      title: 'Deliver',
      summary: 'Launch, optimize and create lasting value.',
      description: 'We prepare your digital experience for launch and handover.',
      cards: [
        ['check', 'Final Approval', 'Review the completed project together.'],
        ['flag', 'Deployment', 'Configure hosting and production settings.'],
        ['layers', 'Project Handover', 'Deliver agreed files, access and documentation.'],
        ['compass', 'Ongoing Support', 'Arrange agreed maintenance and future improvements.'],
      ],
      outcome: 'A launched digital experience with an organized handover.',
    },
  ];
  const paths = {
    search: 'M16 10a6 6 0 1 1-12 0 6 6 0 0 1 12 0Zm-.8 4.9L21 21',
    layers: 'm12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5',
    compass: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM15.5 8.5 14 14l-5.5 1.5L10 10z',
    flag: 'M4 21V4m0 1c6-4 10 4 16 0v11c-6 4-10-4-16 0',
    window: 'M3 4h18v16H3zM3 8h18M6 6h.01M9 6h.01',
    devices: 'M13 16H3V4h17v5M8 20H5m5-4-1 4M16 11h6v10h-6z',
    check: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM8 12l3 3 5-6',
    code: 'm8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18',
    chart: 'M3 4v16h18M6 15l4-4 4 2 6-7m-4 0h4v4',
  };
  const number = index => String(index + 1).padStart(2, '0');
  const icon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
  stageList.innerHTML = stages.map((stage, i) => `
    <button class="process-stage" type="button" aria-haspopup="dialog" aria-controls="process-dialog"
      aria-label="Stage ${number(i)} — ${stage.title}" aria-describedby="process-stage-description-${i}">
      <span class="process-ring" aria-hidden="true">${number(i)}</span>
      <span class="process-stage-title">${stage.title}</span>
      <span class="process-stage-desc" id="process-stage-description-${i}">${stage.summary}</span>
    </button>`).join('');
  const buttons = [...stageList.querySelectorAll('button')];

  const desktop = matchMedia('(min-width: 1024px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0;
  let opener;
  let origin;
  let hovered = -1;
  let focused = -1;

  function showStage(i) {
    index = i;
    const stage = stages[i];
    counter.textContent = 'STAGE ' + number(i) + ' / ' + number(stages.length - 1);
    title.innerHTML = stage.title + '<span>.</span>';
    description.textContent = stage.description;
    cards.innerHTML = stage.cards.map(([symbol, heading, body]) =>
      `<li>${icon(symbol)}<div><h4>${heading}</h4><p>${body}</p></div></li>`).join('');
    outcome.textContent = stage.outcome;
    if (i === 0 && document.activeElement === previous) next.focus();
    previous.disabled = i === 0;
    next.innerHTML = (i === stages.length - 1 ? 'Finish' : 'Next stage') + ' <span aria-hidden="true">→</span>';
    dialog.scrollTop = 0;
  }

  function openStage(i, button) {
    if (dialog.open) return;
    opener = button;
    origin = { left: scrollX, top: scrollY };
    const root = document.documentElement;
    const scrollbar = innerWidth - root.clientWidth;
    showStage(i);
    root.style.setProperty('--process-scroll-gap', scrollbar + 'px');
    root.classList.add('process-dialog-open');
    dialog.showModal();
    close.focus({ preventScroll: true });
    updateMotion();
  }

  previous.addEventListener('click', () => { if (index > 0) showStage(index - 1); });
  next.addEventListener('click', () => {
    if (index === stages.length - 1) dialog.close();
    else showStage(index + 1);
  });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    const root = document.documentElement;
    root.classList.remove('process-dialog-open');
    root.style.removeProperty('--process-scroll-gap');
    if (origin) scrollTo({ ...origin, behavior: 'instant' });
    opener?.focus({ preventScroll: true });
    updateMotion();
  });
  dialog.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    const focusable = previous.disabled ? [close, next] : [close, previous, next];
    const edge = event.shiftKey ? focusable[0] : focusable.at(-1);
    if (document.activeElement !== edge) return;
    event.preventDefault();
    (event.shiftKey ? focusable.at(-1) : focusable[0]).focus();
  });

  buttons.forEach((button, i) => {
    button.addEventListener('click', () => openStage(i, button));
    button.addEventListener('pointerenter', () => { hovered = i; updateMotion(); });
    button.addEventListener('pointerleave', () => { hovered = -1; updateMotion(); });
    button.addEventListener('focus', () => { focused = i; updateMotion(); });
    button.addEventListener('blur', () => { focused = -1; updateMotion(); });
  });

  const canvas = journey.querySelector('canvas');
  const context = canvas.getContext('2d');
  const palettes = [
    'rgba(175,119,35,.32)', 'rgba(214,154,55,.48)', 'rgba(239,187,92,.67)', 'rgba(255,218,140,.9)',
    'rgba(160,158,154,.30)', 'rgba(192,191,188,.46)', 'rgba(224,222,217,.60)', 'rgba(250,245,229,.83)',
  ];
  const anchors = [
    [0, -.56], [.095, -.2], [.158, .04], [.216, -.04], [.301, -.67],
    [.392, -.09], [.477, .42], [.57, -.28], [.623, -.06], [.735, .29],
    [.835, .07], [.933, -.3], [1, -.65],
  ];

  let groups = [];
  let width = 0;
  let height = 0;
  let dpr = 1;
  let waveY = 0;
  let targets = [];
  let inView = false;
  let reveal = 0;
  let highlight = 0;
  let phase = 0;
  let frame;
  let last = 0;

  function curve(x) {
    let i = 0;
    while (i < anchors.length - 2 && x > anchors[i + 1][0]) i++;
    const [x0, y0] = anchors[i];
    const [x1, y1] = anchors[i + 1];
    const left = anchors[Math.max(0, i - 1)];
    const right = anchors[Math.min(anchors.length - 1, i + 2)];
    const t = (x - x0) / (x1 - x0);
    const t2 = t * t, t3 = t2 * t;
    const m0 = (y1 - left[1]) / (x1 - left[0]) * (x1 - x0);
    const m1 = (right[1] - y0) / (right[0] - x0) * (x1 - x0);
    return (2 * t3 - 3 * t2 + 1) * y0 + (t3 - 2 * t2 + t) * m0
      + (-2 * t3 + 3 * t2) * y1 + (t3 - t2) * m1;
  }

  function particles() {
    let seed = 73;
    const random = () => {
      seed = (1664525 * seed + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    const batches = palettes.map(() => []);
    const columns = Math.min(205, Math.max(110, Math.round(width / 9.5)));
    const fanLayers = 20;
    for (let layer = 0; layer < fanLayers + 6; layer++) {
      const core = layer >= fanLayers;
      const depth = core ? (layer - fanLayers - 2.5) * .09 : 2 * layer / (fanLayers - 1) - 1;
      const count = core ? Math.ceil(columns * 1.82) : columns;
      for (let column = 0; column < count; column++) {
        const x = (column + .12 + random() * .76) / count;
        const glint = random();
        const silver = core ? layer % 2 === 0 : layer % 5 === 1 || layer % 5 === 2;
        const brightness = Math.min(3, Math.floor(glint * 2.75 + (core ? 1.9 : .45 * (1 - Math.abs(depth)))));
        const fan = .19 + .58 * (0.5 + 0.5 * Math.sin(x * 17.8 - 1.6 + depth * 1.6)) ** 2;
        const spread = core ? .018 : .075 + .08 * Math.abs(depth);
        const bend = curve(x) + depth * fan + (random() - .5) * spread;
        const radius = (core ? .72 : .54) + .62 * glint;
        batches[brightness + (silver ? 4 : 0)].push(x, bend, depth, radius);
      }
    }
    return batches.map(batch => new Float32Array(batch));
  }

  function paint(strength = 1) {
    if (!context || !width || !height) return;
    const targetIndex = hovered >= 0 ? hovered : focused;
    const target = targets[targetIndex];
    const amplitude = Math.min(width * .073, height * .37, 132);
    const motionAmount = reduced.matches ? 0 : 1;
    const radius = Math.min(165, width * .105);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    context.clearRect(0, 0, width, height);
    for (let group = 0; group < groups.length; group++) {
      const points = groups[group];
      context.fillStyle = palettes[group];
      context.globalAlpha = strength;
      context.beginPath();
      for (let i = 0; i < points.length; i += 4) {
        const x = points[i] * width;
        const distance = target === undefined ? 2 : (x - target) / radius;
        const proximity = Math.max(0, 1 - distance * distance) ** 2;
        const convergence = proximity * highlight;
        const drift = Math.sin(points[i] * 15.7 - phase * .82 + points[i + 2] * 1.5) * .092
          + Math.sin(points[i] * 27.2 + phase * .57) * .043;
        const y = waveY + amplitude * (points[i + 1] + drift * motionAmount) * (1 - convergence * .18);
        const size = points[i + 3] * (1 + convergence * .48);
        context.rect(x - size / 2, y - size / 2, size, size);
      }
      context.fill();
    }
    context.globalAlpha = 1;
  }

  function resize() {
    if (!context || !desktop.matches) return;
    const bounds = journey.getBoundingClientRect();
    const ring = buttons[0].firstElementChild.getBoundingClientRect();
    const density = Math.min(devicePixelRatio || 1, 1.65);
    if (bounds.width === width && bounds.height === height && density === dpr &&
        Math.abs(ring.top + ring.height / 2 - bounds.top - waveY) < .1) return;
    if (bounds.width !== width || !groups.length) {
      width = bounds.width;
      groups = particles();
    }
    height = bounds.height;
    dpr = density;
    waveY = ring.top + ring.height / 2 - bounds.top;
    targets = buttons.map(button => {
      const box = button.getBoundingClientRect();
      return box.left + box.width / 2 - bounds.left;
    });
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    paint();
  }

  function canAnimate() {
    return desktop.matches && inView && !document.hidden && !reduced.matches && !dialog.open;
  }

  function tick(time) {
    if (!canAnimate()) {
      frame = undefined;
      if (desktop.matches && inView && reduced.matches) paint();
      return;
    }
    if (!last || time - last >= 31) {
      const delta = Math.min(last ? time - last : 16, 50);
      phase += delta / 1000;
      reveal = Math.min(1, reveal + delta / 690);
      highlight += ((hovered >= 0 || focused >= 0 ? 1 : 0) - highlight) * .17;
      paint(.28 + .72 * reveal);
      last = time;
    }
    frame = requestAnimationFrame(tick);
  }

  function updateMotion() {
    if (!context) return;
    const shouldRun = canAnimate();
    if (shouldRun && frame === undefined) {
      last = 0;
      frame = requestAnimationFrame(tick);
    } else if (!shouldRun && frame !== undefined) {
      cancelAnimationFrame(frame);
      frame = undefined;
    }
    if (desktop.matches && reduced.matches && inView && !document.hidden && !dialog.open) {
      highlight = hovered >= 0 || focused >= 0 ? 1 : 0;
      paint();
    }
  }

  new ResizeObserver(resize).observe(journey);
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting && entry.intersectionRatio > 0;
    updateMotion();
  }).observe(section);
  const railObserver = new IntersectionObserver(([entry]) => {
    stageList.toggleAttribute('data-rail-in-view', entry.isIntersecting);
  });
  function observeMobileRail() {
    if (desktop.matches || reduced.matches) {
      railObserver.disconnect();
      stageList.removeAttribute('data-rail-in-view');
    } else {
      railObserver.observe(stageList);
    }
  }
  desktop.addEventListener('change', () => { resize(); updateMotion(); observeMobileRail(); });
  reduced.addEventListener('change', () => { updateMotion(); observeMobileRail(); });
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', updateMotion);
  resize();
  observeMobileRail();
})();

