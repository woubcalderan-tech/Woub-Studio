const menu = document.querySelector('.menu');
const navPanel = document.querySelector('#nav-panel');

function setMenuOpen(open) {
  menu.setAttribute('aria-expanded', String(open));
  navPanel.classList.toggle('open', open);
}

menu.addEventListener('click', () => setMenuOpen(menu.getAttribute('aria-expanded') !== 'true'));
navPanel.addEventListener('click', event => {
  if (event.target.closest('a')) setMenuOpen(false);
});
navPanel.parentElement.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || menu.getAttribute('aria-expanded') !== 'true' ||
    getComputedStyle(menu).display === 'none') return;
  setMenuOpen(false);
  menu.focus();
});

const navigationGroups = [
  ['top', 'top'],
  ['work', 'work'],
  ['about', 'process'],
  ['contact', 'contact']
].map(([linkTarget, firstSection]) => ({
  link: navPanel.querySelector(`nav a[href="#${linkTarget}"]`),
  start: document.getElementById(firstSection)
}));
let currentGroup = 0;
let navigationFrame = 0;

function updateCurrentNavigation() {
  navigationFrame = 0;
  const readingLine = window.innerHeight * .3;
  let index = navigationGroups.length - 1;
  // Hold the current group until the boundary has clearly passed on an upward scroll.
  while (index > 0 && navigationGroups[index].start.getBoundingClientRect().top >
    readingLine + (index <= currentGroup ? 12 : 0)) {
    index--;
  }
  if (index === currentGroup) return;
  navigationGroups[currentGroup].link.removeAttribute('aria-current');
  navigationGroups[index].link.setAttribute('aria-current', 'location');
  currentGroup = index;
}

function queueNavigationUpdate() {
  if (!navigationFrame) navigationFrame = requestAnimationFrame(updateCurrentNavigation);
}

window.addEventListener('scroll', queueNavigationUpdate, { passive: true });
window.addEventListener('resize', queueNavigationUpdate);
window.addEventListener('pageshow', queueNavigationUpdate);
new ResizeObserver(queueNavigationUpdate).observe(document.querySelector('main'));
queueNavigationUpdate();

document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});document.querySelectorAll('.project').forEach(p=>p.hidden=button.dataset.filter!=='all'&&p.dataset.category!==button.dataset.filter)}));

const heroVideo = document.querySelector('#hero-video');
const heroMedia = heroVideo.parentElement;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const heroStartupTimeoutMs = 5000;
let heroInView = false;
let heroPlaybackUnavailable = false;
let heroStartupTimer;

// Gate autoplay on viewport visibility and the visitor's motion preference.
heroVideo.autoplay = false;

function clearHeroStartupTimer() {
  clearTimeout(heroStartupTimer);
  heroStartupTimer = undefined;
}

function showHeroPoster() {
  heroMedia.removeAttribute('data-playing');
  clearHeroStartupTimer();
  heroVideo.pause();
  if (heroVideo.hasAttribute('src')) {
    heroVideo.removeAttribute('src');
    heroVideo.load();
  }
}

function handleHeroPlaybackFailure() {
  heroPlaybackUnavailable = true;
  showHeroPoster();
}

function updateHeroPlayback() {
  if (reducedMotion.matches) {
    showHeroPoster();
    return;
  }

  if (!heroInView || document.hidden) {
    clearHeroStartupTimer();
    heroVideo.pause();
    return;
  }

  if (heroPlaybackUnavailable || !heroVideo.paused) return;
  if (heroStartupTimer === undefined) {
    heroStartupTimer = setTimeout(handleHeroPlaybackFailure, heroStartupTimeoutMs);
  }
  if (!heroVideo.hasAttribute('src')) {
    heroVideo.src = heroVideo.dataset.src;
  }

  heroVideo.play().catch(error => {
    if (error.name !== 'AbortError' && heroVideo.hasAttribute('src')) {
      handleHeroPlaybackFailure();
    }
  });
}

heroVideo.addEventListener('playing', () => {
  if (heroVideo.paused || heroVideo.readyState < HTMLMediaElement.HAVE_CURRENT_DATA || !heroVideo.videoWidth) return;
  clearHeroStartupTimer();
  heroMedia.setAttribute('data-playing', '');
});
heroVideo.addEventListener('error', () => {
  if (heroVideo.error && heroVideo.hasAttribute('src')) handleHeroPlaybackFailure();
});
reducedMotion.addEventListener('change', updateHeroPlayback);
document.addEventListener('visibilitychange', updateHeroPlayback);

const heroObserver = new IntersectionObserver(([entry]) => {
  heroInView = entry.isIntersecting;
  updateHeroPlayback();
});
heroObserver.observe(heroMedia);
