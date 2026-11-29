const menu=document.querySelector('.menu'),nav=document.querySelector('#navlinks');menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open)});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.setAttribute('aria-expanded','false');nav.classList.remove('open')}));document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});document.querySelectorAll('.project').forEach(p=>p.hidden=button.dataset.filter!=='all'&&p.dataset.category!==button.dataset.filter)}));document.querySelector('#contactButton').addEventListener('click',()=>{document.querySelector('#contactNote').hidden=false});

const heroVideo = document.querySelector('#hero-video');
const heroPoster = document.querySelector('.hero-poster');
const heroMotionButton = document.querySelector('.hero-motion');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const heroSources = [heroVideo.dataset.src, heroVideo.dataset.fallback];
const heroStartupTimeoutMs = 5000;
let heroInView = false;
let heroPlaybackIntent = 'auto';
let heroSourceIndex = 0;
let heroStartupTimer;

function updateHeroMotionControl(playing) {
  heroMotionButton.setAttribute('aria-label', playing ? 'Pause animation' : 'Play animation');
  heroMotionButton.toggleAttribute('data-playing', playing);
}

function showHeroPoster() {
  heroVideo.hidden = true;
  heroPoster.hidden = false;
  updateHeroMotionControl(false);
}

function resetHeroVideo() {
  clearTimeout(heroStartupTimer);
  heroVideo.pause();
  if (heroVideo.hasAttribute('src')) {
    heroVideo.removeAttribute('src');
    heroVideo.load();
  }
  showHeroPoster();
}

function tryNextHeroSource() {
  heroSourceIndex++;
  resetHeroVideo();
  if (heroSourceIndex === heroSources.length) {
    heroMotionButton.hidden = true;
    return;
  }
  updateHeroPlayback();
}

function updateHeroPlayback() {
  const canPlayHere = heroInView && !document.hidden;
  if (!canPlayHere && heroPlaybackIntent === 'requested') {
    heroPlaybackIntent = 'auto';
  }

  const motionAllowed = heroPlaybackIntent === 'requested' ||
    (heroPlaybackIntent === 'auto' && !reducedMotion.matches);
  if (!canPlayHere || !motionAllowed) {
    clearTimeout(heroStartupTimer);
    heroVideo.pause();
    if (reducedMotion.matches) showHeroPoster();
    return;
  }

  const source = heroSources[heroSourceIndex];
  if (!source || heroVideo.error || !heroVideo.paused) return;
  if (!heroVideo.hasAttribute('src')) {
    heroVideo.src = source;
  }
  if (heroVideo.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) {
    // A browser can accept a source but stall before it decodes the first frame.
    heroStartupTimer = setTimeout(tryNextHeroSource, heroStartupTimeoutMs);
  }
  heroVideo.play().catch(error => {
    if (error.name === 'AbortError' || source !== heroSources[heroSourceIndex]) return;
    if (error.name === 'NotSupportedError') {
      tryNextHeroSource();
      return;
    }
    clearTimeout(heroStartupTimer);
    heroPlaybackIntent = 'blocked';
    showHeroPoster();
  });
}

heroVideo.addEventListener('playing', () => {
  clearTimeout(heroStartupTimer);
  if (heroVideo.paused) return;
  heroPoster.hidden = true;
  heroVideo.hidden = false;
});

heroVideo.addEventListener('play', () => {
  updateHeroMotionControl(true);
});

heroVideo.addEventListener('pause', () => {
  updateHeroMotionControl(false);
});

heroVideo.addEventListener('error', () => {
  if (heroVideo.error) tryNextHeroSource();
});

heroMotionButton.addEventListener('click', () => {
  if (heroVideo.paused) {
    heroPlaybackIntent = reducedMotion.matches ? 'requested' : 'auto';
  } else {
    heroPlaybackIntent = 'paused';
  }
  updateHeroPlayback();
});

reducedMotion.addEventListener('change', () => {
  if (heroPlaybackIntent === 'requested') heroPlaybackIntent = 'auto';
  if (reducedMotion.matches) resetHeroVideo();
  updateHeroPlayback();
});

document.addEventListener('visibilitychange', updateHeroPlayback);

const heroObserver = new IntersectionObserver(([entry]) => {
  heroInView = entry.isIntersecting;
  updateHeroPlayback();
});
heroObserver.observe(document.querySelector('.hero-media'));
heroMotionButton.hidden = false;
