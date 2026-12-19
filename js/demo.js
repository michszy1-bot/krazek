// Animowana demonstracja ćwiczenia: 3D wideo MP4 (MoveKit) z płynnym fallbackiem na GIF (ExerciseDB).

import { h, icon } from './ui.js';
import { ANIMATION_BASE, ANIMATIONS } from './animations.js';
import { movekitPosterUrl, movekitSlug, movekitVideoUrl } from './movekit.js';
import { L } from './i18n.js';

export const hasDemo = (exerciseId) => Boolean(movekitSlug(exerciseId) || ANIMATIONS[exerciseId]);
export const demoGifUrl = (exerciseId) => (ANIMATIONS[exerciseId] ? `${ANIMATION_BASE}${ANIMATIONS[exerciseId]}.gif` : null);
/** Adres statycznej miniatury ćwiczenia (poster WebP/PNG z MoveKit lub GIF z ExerciseDB). */
export const demoUrl = (exerciseId) => movekitPosterUrl(exerciseId) ?? demoGifUrl(exerciseId);

const THUMB_PIXELS = 156; // 52 punkty na ekranie iPhone'a, który ma 3 piksele na punkt

/**
 * Nieruchoma miniatura na listy. Dla ćwiczeń z MoveKit ładuje lekki poster WebP/PNG (3–4 KB),
 * a dla pozostałych zamraża pierwszą klatkę GIF-a na płótnie. Własne ćwiczenia i brak internetu dają ikonę hantla.
 */
export function exerciseThumb(exercise) {
  const box = h('span.thumb', { 'aria-hidden': 'true' });
  const showPlaceholder = () => {
    box.classList.add('thumb-empty');
    box.replaceChildren(icon('home', 24));
  };
  if (!hasDemo(exercise.id)) {
    showPlaceholder();
    return box;
  }

  const poster = movekitPosterUrl(exercise.id);
  if (poster) {
    const image = h('img', {
      loading: 'lazy',
      decoding: 'async',
      referrerPolicy: 'no-referrer',
      alt: '',
      width: 52,
      height: 52,
      src: poster,
      onerror: showPlaceholder,
    });
    box.append(image);
    return box;
  }

  // Fallback dla ćwiczeń bez odpowiednika w MoveKit: GIF zamrażany do jednej klatki.
  const image = h('img', {
    loading: 'lazy',
    decoding: 'async',
    referrerPolicy: 'no-referrer',
    alt: '',
    width: 52,
    height: 52,
    src: demoGifUrl(exercise.id),
    onerror: showPlaceholder,
    onload: () => {
      const frame = h('canvas', { width: THUMB_PIXELS, height: THUMB_PIXELS });
      try {
        frame.getContext('2d').drawImage(image, 0, 0, THUMB_PIXELS, THUMB_PIXELS);
        image.replaceWith(frame);
      } catch {
        // Bez klatki zostaje grający GIF, co też pozwala rozpoznać ćwiczenie.
      }
    },
  });
  box.append(image);
  return box;
}

/** Duży podgląd z pauzą: natywne <video> MP4 dla MoveKit lub GIF z zamrażaniem dla fallbacku. */
export function exerciseDemo(exercise) {
  if (!hasDemo(exercise.id)) return null;

  const videoSrc = movekitVideoUrl(exercise.id);
  const pauseIcon = h('span.demo-icon', icon('pause', 20));
  const playIcon = h('span.demo-icon', { hidden: true }, icon('play', 20));
  const offlineNotice = () => h('p.demo-offline', L('Animacja wymaga internetu. Sprawdź połączenie i otwórz ten ekran ponownie.', 'The animation needs an internet connection. Check it and open this screen again.'));

  if (videoSrc) {
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const video = h('video.demo-video', {
      poster: movekitPosterUrl(exercise.id),
      loop: true,
      muted: true,
      playsInline: true,
      autoplay: !reducedMotion,
      preload: 'auto',
      'aria-label': L(`Animacja: ${exercise.name}`, `Animation: ${exercise.name}`),
    });
    // iOS Safari wymaga jawnych atrybutów playsinline i muted PRZED przypisaniem src.
    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');
    video.setAttribute('muted', '');
    if (!reducedMotion) video.setAttribute('autoplay', '');
    video.src = videoSrc;

    let paused = Boolean(reducedMotion);
    const syncButton = () => {
      pauseIcon.hidden = paused;
      playIcon.hidden = !paused;
      const label = paused ? L('Wznów animację', 'Resume animation') : L('Zatrzymaj animację', 'Pause animation');
      toggle.setAttribute('aria-label', label);
      toggle.title = label;
    };
    const tryPlay = () => {
      if (paused || !video.isConnected) return;
      const attempt = video.play();
      if (attempt?.catch) attempt.catch(() => { paused = true; syncButton(); });
    };
    const setPaused = (value) => {
      paused = value;
      if (paused) video.pause();
      else tryPlay();
      syncButton();
    };

    video.addEventListener('play', () => { paused = false; syncButton(); });
    video.addEventListener('pause', () => { if (!video.ended) { paused = true; syncButton(); } });
    video.addEventListener('loadeddata', () => { if (!reducedMotion && !paused) tryPlay(); }, { once: true });

    const toggle = h('button.demo-toggle', { type: 'button', onclick: () => setPaused(!paused) }, pauseIcon, playIcon);
    syncButton();

    const stage = h('div.demo-stage', video, toggle);
    const root = h('figure.demo', stage);

    let triedOfflineCache = false;
    let blobUrl = null;
    const revokeBlob = () => {
      if (!blobUrl) return;
      URL.revokeObjectURL(blobUrl);
      blobUrl = null;
    };

    const showFallback = () => {
      revokeBlob();
      const fallback = demoGifUrl(exercise.id);
      if (fallback) {
        const img = h('img.demo-image', { src: fallback, alt: L(`Animacja: ${exercise.name}`, `Animation: ${exercise.name}`), referrerPolicy: 'no-referrer' });
        img.addEventListener('error', () => root.replaceChildren(offlineNotice()), { once: true });
        stage.replaceChildren(img);
      } else {
        root.replaceChildren(offlineNotice());
      }
    };

    video.addEventListener('error', async () => {
      // Offline lub błąd sieci: spróbuj odtworzyć plik MP4 pobrany wcześniej do cache 'forma-media'.
      if (!triedOfflineCache && 'caches' in window) {
        triedOfflineCache = true;
        try {
          const cache = await caches.open('forma-media');
          const cached = await cache.match(videoSrc);
          if (cached && cached.ok && cached.type !== 'opaque') {
            blobUrl = URL.createObjectURL(await cached.blob());
            video.src = blobUrl;
            video.load();
            if (!reducedMotion) tryPlay();
            return;
          }
        } catch {
          // Przejdź do fallbacku poniżej.
        }
      }
      showFallback();
    });

    if (!reducedMotion) requestAnimationFrame(tryPlay);
    return root;
  }

  // Fallback GIF dla ćwiczeń bez odpowiednika w MoveKit
  const image = h('img.demo-image', {
    src: demoGifUrl(exercise.id),
    alt: L(`Animacja: ${exercise.name}`, `Animation: ${exercise.name}`),
    width: 180,
    height: 180,
    referrerPolicy: 'no-referrer',
    decoding: 'async',
  });
  // Pauza zatrzymuje bieżącą klatkę na płótnie, bo sam GIF nie umie się zatrzymać.
  const frozen = h('canvas.demo-image', { width: 360, height: 360, hidden: true, 'aria-hidden': 'true' });

  let paused = false;
  const setPaused = (value) => {
    paused = value;
    if (paused) frozen.getContext('2d').drawImage(image, 0, 0, frozen.width, frozen.height);
    frozen.hidden = !paused;
    image.hidden = paused;
    pauseIcon.hidden = paused;
    playIcon.hidden = !paused;
    toggle.setAttribute('aria-label', paused ? L('Wznów animację', 'Resume animation') : L('Zatrzymaj animację', 'Pause animation'));
    toggle.title = toggle.getAttribute('aria-label');
  };

  const toggle = h('button.demo-toggle', { type: 'button', 'aria-label': L('Zatrzymaj animację', 'Pause animation'), title: L('Zatrzymaj animację', 'Pause animation'), onclick: () => setPaused(!paused) }, pauseIcon, playIcon);

  const stage = h('div.demo-stage', image, frozen, toggle);
  const root = h('figure.demo', stage);

  image.addEventListener('load', () => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) setPaused(true);
  }, { once: true });
  image.addEventListener('error', () => {
    root.replaceChildren(offlineNotice());
  }, { once: true });

  return root;
}
