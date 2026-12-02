(() => {
  const showcase = document.querySelector('.work-showcase');
  const desktop = matchMedia('(min-width: 1024px)');
  const phone = matchMedia('(width < 600px)');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const siteTech = ['HTML', 'CSS', 'JavaScript'];
  const appTech = ['React', 'TypeScript', 'Supabase'];
  const groups = [
    {
      id: 'real', title: 'Real-world Projects', caption: 'Built for real business needs', action: 'View project',
      projects: [
        {
          name: 'Las Olas Grand 2010', icon: 'building', subtitle: 'Real estate · Property catalogue', status: 'Published project',
          category: 'Real estate · Property sales catalogue',
          description: 'A bilingual property website designed to showcase a luxury oceanfront residence, with a focus on presentation, performance and lead generation.',
          features: ['Responsive, mobile-first design', 'Bilingual experience (English / Spanish)', 'Property galleries and detailed information', 'Technical SEO and performance optimization'],
          technologies: siteTech, address: 'lasolasgrand2010.com',
          preview: { type: 'property', brand: 'Las Olas Grand', nav: ['Residences', 'Gallery', 'Contact', 'ES | EN'], title: ['Oceanfront', 'living.'], kicker: 'Residences 2010', action: 'View residence', image: 'las-olas-coast.webp' },
        },
        {
          name: 'Mercandil', icon: 'cart', subtitle: 'Marketplace · Web application', status: 'In development',
          category: 'Marketplace · Web application',
          description: 'A local marketplace platform built to help users browse listings, manage products and connect with sellers through a clear and functional interface.',
          features: ['Product listings and categories', 'Search and filtering', 'User accounts and favorites', 'Messaging and seller interaction'],
          technologies: appTech, address: 'Mercandil · Sample preview',
          preview: { type: 'market', brand: 'Mercandil' },
        },
        {
          name: 'Stockio', icon: 'layers', subtitle: 'Inventory management · Web application', status: 'In development',
          category: 'Inventory management · Business application',
          description: 'A business application designed to simplify inventory tracking, product management and sales monitoring through an efficient dashboard experience.',
          features: ['Inventory dashboard', 'Product and sales management', 'Organized navigation and workflows', 'Responsive business interface'],
          technologies: appTech, address: 'Stockio · Sample preview',
          preview: { type: 'stock', brand: 'Stockio' },
        },
      ],
    },
    {
      id: 'concepts', title: 'Website Concepts', caption: 'Explore the possibilities', action: 'View concept',
      projects: [
        {
          name: 'Rosarito Stays', icon: 'sun', subtitle: 'Hospitality · Premium concept', status: 'Website concept',
          category: 'Hospitality · Premium website concept',
          description: 'A refined hospitality website concept created to present a premium boutique stay experience with elegant visuals, immersive storytelling and a guided reservation journey.',
          features: ['Premium hospitality design', 'Accommodation presentation', 'Destination and dining content', 'Booking experience concept'],
          technologies: siteTech, address: 'Rosarito Stays · Concept preview',
          preview: { type: 'resort', brand: 'Rosarito Stays', nav: ['The Residence', 'Suites', 'Explore'], title: ['A slower kind', 'of escape.'], kicker: 'Rosarito, Baja California', action: 'Explore the residence', image: 'rosarito-residence.webp' },
        },
        {
          name: 'Artisantos Stay', icon: 'house', subtitle: 'Hospitality · Essential concept', status: 'Website concept',
          category: 'Hospitality · Essential website concept',
          description: 'A streamlined hospitality website concept for property owners who want a professional web presence with a simpler structure and lower entry cost.',
          features: ['Clean essential layout', 'Property presentation', 'Simplified navigation', 'Responsive booking-oriented structure'],
          technologies: siteTech, address: 'Artisantos Stay · Concept preview',
          preview: { type: 'stay', brand: 'Artisantos Stay', nav: ['The stay', 'Explore', 'Book'], title: ['Wake up above', 'the Pacific.'], kicker: 'Rosarito, Baja California', action: 'Discover the stay', image: 'artisantos-terrace.webp' },
        },
        {
          name: 'GreenEdge Landscaping', icon: 'leaf', subtitle: 'Business · Service website concept', status: 'Planned fictional concept',
          category: 'Business · Service website concept',
          description: 'A professional service-business website concept designed to help a landscaping company present its services, build trust and generate qualified inquiries.',
          features: ['Service presentation', 'Lead-generation layout', 'Project and gallery emphasis', 'Professional business positioning'],
          technologies: siteTech, address: 'GreenEdge · Illustrative concept',
          preview: { type: 'garden', brand: 'GreenEdge', nav: ['Services', 'Projects', 'Contact'], title: ['Outdoor spaces,', 'thoughtfully made.'], kicker: 'Landscape design & care', action: 'Explore services', image: 'greenedge-garden.webp' },
        },
      ],
    },
  ];

  const paths = {
    building: 'M3 21h18M5 21V9l11-6v18m0-13 3 2v11M8 11l5-2m-5 5 5-2m-5 5 5-2',
    cart: 'M2 4h3l3 12h11l3-9H6m3 13h.01m9 0h.01',
    layers: 'm12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5',
    sun: 'M3 18h18M6 15a6 6 0 0 1 12 0M12 3v3M4 7l2 2m14-2-2 2',
    house: 'm3 11 9-8 9 8M5 9v12h14V9M10 21v-7h4v7',
    leaf: 'M4 20C4 9 12 5 21 4c-1 9-5 17-14 16m-4 1 12-11',
    desktop: 'M2 4h20v13H2zM12 17v4m-4 0h8',
    tablet: 'M5 2h14v20H5zM12 19h.01',
    mobile: 'M7 2h10v20H7zM11 5h2m-1 14h.01',
    lock: 'M7 11V7a5 5 0 0 1 10 0v4M5 11h14v10H5z',
    expand: 'M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6',
    reload: 'M20 10a8 8 0 1 0 .1 4M20 4v6h-6',
    left: 'M20 12H4m7-7-7 7 7 7',
    right: 'M4 12h16m-7-7 7 7-7 7',
    external: 'M7 17 17 7M7 7h10v10',
    close: 'm5 5 14 14m0-14L5 19',
    check: 'm4 12 5 5L20 6',
    menu: 'M3 6h18M3 12h18M3 18h18',
  };
  const devices = ['Desktop', 'Tablet', 'Mobile'];
  const deviceWidths = { desktop: 1120, tablet: 768, mobile: 375 };
  const deviceHeights = { tablet: 576, mobile: 667 };
  const number = index => String(index + 1).padStart(2, '0');
  const icon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;

  function renderPreview({ preview }) {
    if ('title' in preview) {
      const image = `assets/portfolio/${preview.image}`;
      return `<div class="work-site work-site--${preview.type}">
        <div class="work-site-nav"><strong>${preview.brand}</strong><div>${preview.nav.map(item => `<span>${item}</span>`).join('')}</div><span class="work-site-menu">${icon('menu')}</span></div>
        <div class="work-site-cover">
          <img src="${image}" alt="">
          <div class="work-site-copy"><p class="work-site-title">${preview.title.join('<br>')}</p>
          <p class="work-site-kicker">${preview.kicker}</p><span class="work-site-action">${preview.action} ${icon('right')}</span></div>
        </div>
      </div>`;
    }

    const market = preview.type === 'market';
    const links = market ? ['Explore', 'Categories', 'Saved'] : ['Overview', 'Inventory', 'Products', 'Sales'];
    const cards = market
      ? [['Home & living', 'Furniture and everyday goods'], ['Electronics', 'Devices and accessories'], ['Outdoors', 'Gear for the next adventure']]
      : [['Products', '128'], ['Units in stock', '1,248'], ['Sales this month', '86']];

    return `<div class="work-app work-app--${preview.type}">
      <div class="work-app-nav"><strong>${preview.brand}</strong><span>Sample data</span></div>
      <div class="work-app-body"><div class="work-app-menu">${links.map(item => `<span>${item}</span>`).join('')}</div>
        <div class="work-app-main">
          <p class="work-app-title">${market ? 'Find your next favorite.' : 'Inventory overview'}</p>
          <p>${market ? 'Discover local listings in one place.' : 'Track products, stock and sales at a glance.'}</p>
          ${market ? '<div class="work-app-search">Search sample listings</div>' : ''}
          <div class="work-app-cards">${cards.map(([label, value]) => `<div><strong>${label}</strong><span>${value}</span></div>`).join('')}</div>
          ${market ? '' : '<div class="work-app-chart"><strong>Stock activity</strong><div><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div>'}
        </div>
      </div>
    </div>`;
  }

  function renderDetails(group, project, index) {
    return `<p class="work-counter"><b>Project</b> ${number(index)} / ${number(group.projects.length - 1)}</p>
      <h4>${project.name}</h4><p class="work-category">${project.category}</p><p class="work-status">${project.status}</p>
      <p class="work-description">${project.description}</p>
      <h5>Key features</h5><ul class="work-features">${project.features.map(feature => `<li>${icon('check')}${feature}</li>`).join('')}</ul>
      <div class="work-tech"><h5>Technologies</h5><ul>${project.technologies.map(technology => `<li>${technology}</li>`).join('')}</ul></div>
      <div class="work-actions"><button class="work-primary" type="button" data-open="preview">${group.action} ${icon('external')}</button>
      <button class="work-secondary" type="button" data-open="case">View case study ${icon('right')}</button></div>`;
  }

  function renderChapter(group, index) {
    return `<section class="work-chapter" aria-labelledby="work-${group.id}-title">
      <div class="work-wrap">
        ${index === 0 ? `<div class="work-intro section-intro"><div><p class="work-eyebrow">01 / Portfolio</p><h2>Selected work<span>.</span></h2></div>
          <p class="section-lead">From real-world digital solutions to thoughtfully crafted website experiences.</p></div>` : ''}
        <div class="work-chapter-heading"><h3 id="work-${group.id}-title">${group.title}</h3><span></span><p>${group.caption}</p></div>
        <div class="work-tabs" role="tablist" aria-labelledby="work-${group.id}-title">
          ${group.projects.map((project, i) => `<button type="button" class="work-tab" role="tab" id="work-${group.id}-tab-${i}" aria-controls="work-${group.id}-panel" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">
            <span class="work-tab-number">${number(i)}</span><span><b>${project.name}</b><small>${project.subtitle}</small></span>${icon(project.icon)}</button>`).join('')}
        </div>
        <div class="work-stage" id="work-${group.id}-panel" role="tabpanel">
          <div class="work-browser">
            <div class="work-browser-slot">
              <div class="work-browser-frame">
                <div class="work-browser-bar"><span class="work-browser-dots" aria-hidden="true"><i></i><i></i><i></i></span>
                  <span class="work-browser-nav" aria-hidden="true">${icon('left')}${icon('right')}</span>
                  <div class="work-address"></div>
                  <button type="button" class="work-icon-button" data-reset aria-label="Reset preview">${icon('reload')}</button>
                  <button type="button" class="work-icon-button" data-open="preview" aria-label="Expand preview">${icon('expand')}</button>
                </div>
                <div class="work-browser-content"><div class="work-page" data-device="desktop" role="region" tabindex="0"></div></div>
              </div>
            </div>
            <div class="work-browser-foot"><div class="work-devices" role="group" aria-label="Preview device">
              ${devices.map((device, i) => `<button type="button" data-device="${device.toLowerCase()}" aria-pressed="${i === 0}">${icon(device.toLowerCase())}${device}</button>`).join('')}
            </div></div>
          </div>
          <div class="work-details"></div>
        </div>
      </div>
    </section>`;
  }

  const fitsWithCss = CSS.supports('container-type', 'size')
    && CSS.supports('transform', 'scale(calc(100cqw / 375px))');

  function fitBrowserPage(content) {
    const page = content.firstElementChild;
    const targetWidth = parseFloat(content.style.getPropertyValue('--work-logical-width'));
    const { width, height } = content.getBoundingClientRect();
    if (!targetWidth || !width || !height) return;

    // Reflow into the current frame while fitting the logical viewport uniformly.
    const previewWidth = Math.max(width, targetWidth);
    const scale = width / previewWidth;
    page.style.setProperty('--work-preview-width', previewWidth + 'px');
    page.style.setProperty('--work-preview-height', (height / scale) + 'px');
    page.style.setProperty('--work-preview-scale', scale);
  }

  function resizeBrowser(slot) {
    const browser = slot.parentElement;
    const frame = slot.firstElementChild;
    const bar = frame.firstElementChild;
    const content = frame.lastElementChild;
    const page = content.firstElementChild;
    const { width, height } = slot.getBoundingClientRect();
    const toolbarHeight = bar.getBoundingClientRect().height;
    const availableHeight = height - toolbarHeight;
    if (!width || availableHeight <= 0) return;

    const { device } = page.dataset;
    const isDesktop = device === 'desktop';
    const previewWidth = isDesktop && desktop.matches ? width : deviceWidths[device];
    const widthLimit = isDesktop ? width : desktop.matches
      ? Math.min(width * (device === 'tablet' ? .75 : .42), device === 'tablet' ? 660 : 330)
      : width * (device === 'tablet' ? .9 : 1);
    const previewHeight = isDesktop
      ? availableHeight / Math.min(1, widthLimit / previewWidth)
      : deviceHeights[device];
    const scale = Math.min(1, widthLimit / previewWidth, availableHeight / previewHeight);
    frame.style.setProperty('--work-frame-width', (isDesktop ? width : previewWidth * scale) + 'px');
    frame.style.setProperty('--work-frame-height', (isDesktop ? height : toolbarHeight + previewHeight * scale) + 'px');
    content.style.setProperty('--work-logical-width', previewWidth + 'px');
    browser.parentElement.style.setProperty('--work-browser-height', browser.offsetHeight + 'px');
    if (!fitsWithCss) fitBrowserPage(content);
  }

  function resizeExpandedPreview(frame) {
    if (desktop.matches || !frame.clientWidth || !frame.clientHeight) return;
    const page = frame.querySelector('.work-page');
    const { device } = page.dataset;
    const width = deviceWidths[device];
    const inset = device === 'tablet' ? .9 : 1;
    const scale = Math.min(1, frame.clientWidth * inset / width);
    page.style.setProperty('--work-preview-width', width + 'px');
    page.style.setProperty('--work-preview-height', (frame.clientHeight / scale) + 'px');
    page.style.setProperty('--work-preview-scale', scale);
  }

  const previewObserver = new ResizeObserver(entries => {
    for (const { target } of entries) {
      if (target.classList.contains('work-browser-slot')) resizeBrowser(target);
      else if (target.classList.contains('work-browser-content')) fitBrowserPage(target);
      else resizeExpandedPreview(target);
    }
  });

  function bindChapter(chapter, group, openDialog) {
    const tabs = [...chapter.querySelectorAll('[role="tab"]')];
    const deviceButtons = [...chapter.querySelectorAll('button[data-device]')];
    const page = chapter.querySelector('.work-page');
    const content = page.parentElement;
    const slot = chapter.querySelector('.work-browser-slot');
    const browser = slot.parentElement;
    const stage = chapter.querySelector('.work-stage');
    const address = chapter.querySelector('.work-address');
    const details = chapter.querySelector('.work-details');
    let index = 0;
    let wideDevice = 'desktop';
    let responsiveDevice;
    const defaultDevice = () => desktop.matches ? 'desktop' : phone.matches ? 'mobile' : 'tablet';

    function renderDevice() {
      const device = (desktop.matches ? wideDevice : responsiveDevice) ?? defaultDevice();
      page.dataset.device = device;
      browser.dataset.device = device;
      for (const button of deviceButtons) button.setAttribute('aria-pressed', button.dataset.device === device);
      resizeBrowser(slot);
    }

    function setDevice(device) {
      if (desktop.matches) wideDevice = device;
      else responsiveDevice = device;
      renderDevice();
    }

    function select(next) {
      index = next;
      const project = group.projects[index];
      tabs.forEach((tab, i) => {
        tab.setAttribute('aria-selected', i === index);
        tab.tabIndex = i === index ? 0 : -1;
      });
      stage.setAttribute('aria-labelledby', tabs[index].id);
      page.setAttribute('aria-label', `${project.name} website preview`);
      address.innerHTML = `${project.preview.type === 'property' ? icon('lock') : ''}<span class="work-address-desktop">${project.address}</span><span class="work-address-local">Local preview · ${project.preview.brand}</span><span class="work-address-compact" title="Local preview · ${project.preview.brand}">${project.preview.brand}</span>`;
      page.innerHTML = renderPreview(project);
      details.innerHTML = renderDetails(group, project, index);
      if (desktop.matches) wideDevice = 'desktop';
      renderDevice();
      page.scrollTop = 0;
      if (!reducedMotion.matches) {
        stage.animate([{ opacity: .72 }, { opacity: 1 }], { duration: 200, easing: 'ease-out' });
      }
    }

    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => { if (index !== i) select(i); });
      tab.addEventListener('keydown', event => {
        const next = { ArrowLeft: (i + tabs.length - 1) % tabs.length, ArrowRight: (i + 1) % tabs.length, Home: 0, End: tabs.length - 1 }[event.key];
        if (next === undefined) return;
        event.preventDefault();
        select(next);
        tabs[next].focus();
      });
    });
    deviceButtons.forEach(button => button.addEventListener('click', () => setDevice(button.dataset.device)));
    chapter.querySelector('[data-reset]').addEventListener('click', () => {
      setDevice(defaultDevice());
      page.scrollTop = 0;
    });

    chapter.addEventListener('click', event => {
      const trigger = event.target.closest('[data-open]');
      if (trigger) openDialog(trigger, group.projects[index], page.dataset.device);
    });
    select(0);
    previewObserver.observe(slot);
    if (!fitsWithCss) previewObserver.observe(content);
    return renderDevice;
  }

  showcase.innerHTML = groups.map(renderChapter).join('') + `<dialog class="work-dialog" aria-labelledby="work-dialog-title">
    <form method="dialog"><button type="submit" class="work-icon-button" aria-label="Close preview" autofocus>${icon('close')}</button></form>
    <p class="work-dialog-kicker"></p><h3 id="work-dialog-title"></h3><div class="work-dialog-body"></div>
  </dialog>`;
  const dialog = showcase.querySelector('dialog');
  const dialogBody = dialog.querySelector('.work-dialog-body');
  let returnFocus;
  let expandedFrame;

  function openDialog(trigger, project, device) {
    returnFocus = trigger;
    const isCase = trigger.dataset.open === 'case';
    dialog.querySelector('.work-dialog-kicker').textContent = isCase ? 'Case study preview' : 'Local project preview';
    dialog.querySelector('h3').textContent = project.name;
    dialogBody.innerHTML = isCase
      ? `<p>${project.description}</p><h4>Project scope</h4><ul>${project.features.map(feature => `<li>${feature}</li>`).join('')}</ul><p>${project.technologies.join(' · ')}</p>`
      : `<div class="work-expanded-preview"><div class="work-page" data-device="${device}" role="region" aria-label="${project.name} website preview" tabindex="0">${renderPreview(project)}</div></div>`;
    const root = document.documentElement;
    const scrollbarWidth = window.innerWidth - root.clientWidth;
    root.style.setProperty('--work-scroll-gap', `${scrollbarWidth}px`);
    dialog.showModal();
    expandedFrame = dialogBody.querySelector('.work-expanded-preview');
    if (expandedFrame) {
      resizeExpandedPreview(expandedFrame);
      previewObserver.observe(expandedFrame);
    }
  }

  dialog.addEventListener('close', () => {
    if (expandedFrame) previewObserver.unobserve(expandedFrame);
    expandedFrame = null;
    document.documentElement.style.removeProperty('--work-scroll-gap');
    returnFocus?.focus({ preventScroll: true });
  });

  const renderDevices = [...showcase.querySelectorAll('.work-chapter')]
    .map((chapter, i) => bindChapter(chapter, groups[i], openDialog));
  showcase.hidden = false;
  showcase.parentElement.classList.add('work-enhanced');
  for (const breakpoint of [desktop, phone]) {
    breakpoint.addEventListener('change', () => renderDevices.forEach(render => render()));
  }
})();
