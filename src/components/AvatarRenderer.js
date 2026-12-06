// Renderer Karakter Chibi Transparan Murni — Konsisten di Seluruh Permainan (Tanpa Latar & Tanpa Kustomisasi Tambahan)
import { findHeroById } from '../data/catalog.js';

export function getChibiSpriteSrc(appearance) {
  const gender = appearance?.gender === 'masculine' ? 'masculine' : 'feminine';
  const hero = findHeroById(appearance?.heroId, gender);
  return hero.spriteImg;
}

export function getHeroPortraitSrc(appearance) {
  return getChibiSpriteSrc(appearance);
}

export function renderAvatarSVG(appearance, mode = 'full', animState = 'idle') {
  const gender = appearance?.gender === 'masculine' ? 'masculine' : 'feminine';
  const hero = findHeroById(appearance?.heroId, gender);
  const src = hero.spriteImg;
  const showShadow = mode === 'sprite';

  return `
    <div class="avatar-svg chibi-rig mode-${mode} char-state-${animState}">
      ${showShadow ? '<div class="chibi-ground-shadow" aria-hidden="true"></div>' : ''}
      <img src="${src}" alt="${hero.fullName}" class="chibi-sprite-img" draggable="false" />
    </div>
  `;
}
