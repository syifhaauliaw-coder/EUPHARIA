// Renderer Karakter Chibi 10 Kelas Hero (5 Perempuan + 5 Laki-laki) — Konsisten di Seluruh Game!
import { findCatalogItem, findHeroById } from '../data/catalog.js';

const BONUS_OUTFIT_SPRITES = {
  feminine: {
    alchemist_tunic: './assets/sprites/chibi_f_alchemist.png',
    scholar_vest: './assets/sprites/chibi_f_scholar.png',
    royal_coat: './assets/sprites/chibi_f_royal.png',
  },
  masculine: {
    alchemist_tunic: './assets/sprites/chibi_m_alchemist.png',
    scholar_vest: './assets/sprites/chibi_m_scholar.png',
    royal_coat: './assets/sprites/chibi_m_royal.png',
  },
};

const AURA_COLORS = {
  black: '#6556A5',
  brown: '#D6B66C',
  blonde: '#F7DD9F',
  red: '#E87354',
  silver: '#DCE6F5',
  emerald: '#49A9A1',
  lavender: '#C18EBE',
};

const EXPRESSION_EMOTES = {
  smile: { icon: '✨', badge: 'Ceria' },
  curious: { icon: '🔍', badge: 'Fokus' },
  calm: { icon: '🌙', badge: 'Tenang' },
  wink: { icon: '💫', badge: 'Jenaka' },
  determined: { icon: '🔥', badge: 'Tekad' },
};

export function getChibiSpriteSrc(appearance) {
  const gender = appearance?.gender === 'masculine' ? 'masculine' : 'feminine';
  const outfit = appearance?.outfit || 'apprentice_robe';
  if (outfit !== 'apprentice_robe' && BONUS_OUTFIT_SPRITES[gender]?.[outfit]) {
    return BONUS_OUTFIT_SPRITES[gender][outfit];
  }
  const hero = findHeroById(appearance?.heroId, gender);
  return hero.fullImg;
}

export function getHeroPortraitSrc(appearance) {
  const gender = appearance?.gender === 'masculine' ? 'masculine' : 'feminine';
  const outfit = appearance?.outfit || 'apprentice_robe';
  if (outfit !== 'apprentice_robe' && BONUS_OUTFIT_SPRITES[gender]?.[outfit]) {
    return BONUS_OUTFIT_SPRITES[gender][outfit];
  }
  const hero = findHeroById(appearance?.heroId, gender);
  return hero.portImg;
}

function renderAccessoryOverlay(accessory, mode) {
  if (!accessory || accessory === 'none' || mode === 'portrait') return '';
  if (accessory === 'wizard_hat') {
    return `
      <svg class="chibi-acc acc-hat" viewBox="0 0 120 75" aria-hidden="true">
        <ellipse cx="60" cy="58" rx="54" ry="12" fill="#30265E" stroke="#D6B66C" stroke-width="2.5"/>
        <path d="M24 56 L58 6 Q66 2 74 18 L96 56 Z" fill="#49285F" stroke="#D6B66C" stroke-width="2.5"/>
        <path d="M30 50 Q60 58 90 50" stroke="#D6B66C" stroke-width="5.5" fill="none"/>
        <polygon points="60,22 63,30 71,30 65,35 67,43 60,38 53,43 55,35 49,30 57,30" fill="#D6B66C"/>
      </svg>
    `;
  }
  if (accessory === 'beret') {
    return `
      <svg class="chibi-acc acc-beret" viewBox="0 0 110 56" aria-hidden="true">
        <path d="M12 42 C24 8 88 8 100 38 C74 30 36 34 12 42 Z" fill="#593477" stroke="#D6B66C" stroke-width="2.5"/>
        <circle cx="56" cy="12" r="4.5" fill="#D6B66C"/>
        <circle cx="80" cy="28" r="4" fill="#EBC9E2"/>
      </svg>
    `;
  }
  if (accessory === 'glasses') {
    return `
      <svg class="chibi-acc acc-glasses" viewBox="0 0 100 36" aria-hidden="true">
        <circle cx="28" cy="18" r="13" fill="rgba(255,255,255,0.22)" stroke="#D6B66C" stroke-width="3"/>
        <circle cx="72" cy="18" r="13" fill="rgba(255,255,255,0.22)" stroke="#D6B66C" stroke-width="3"/>
        <line x1="41" y1="18" x2="59" y2="18" stroke="#D6B66C" stroke-width="3"/>
      </svg>
    `;
  }
  if (accessory === 'monocle') {
    return `
      <svg class="chibi-acc acc-monocle" viewBox="0 0 80 80" aria-hidden="true">
        <circle cx="46" cy="24" r="14" fill="rgba(164,217,209,0.25)" stroke="#D6B66C" stroke-width="3"/>
        <path d="M58 30 Q66 52 54 72" stroke="#D6B66C" stroke-width="2" stroke-dasharray="4 3" fill="none"/>
      </svg>
    `;
  }
  if (accessory === 'mortar_pin') {
    return `
      <svg class="chibi-acc acc-mortar-float" viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="32" r="26" fill="rgba(214,182,108,0.25)"/>
        <path d="M16 32 Q18 48 32 48 Q46 48 48 32 Z" fill="#9673C8" stroke="#D6B66C" stroke-width="2.6"/>
        <line x1="38" y1="14" x2="29" y2="33" stroke="#F2E8D5" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="14" cy="18" r="3" fill="#D6B66C"/>
      </svg>
    `;
  }
  return '';
}

export function renderAvatarSVG(appearance, mode = 'full', animState = 'idle') {
  const hero = findHeroById(appearance?.heroId, appearance?.gender || 'feminine');
  const isPortrait = mode === 'portrait';
  const src = isPortrait ? getHeroPortraitSrc(appearance) : getChibiSpriteSrc(appearance);
  const auraCol = AURA_COLORS[appearance?.hairColor] || hero.accent || '#D6B66C';
  const exprKey = appearance?.expression || 'smile';
  const emote = EXPRESSION_EMOTES[exprKey] || EXPRESSION_EMOTES.smile;
  const accHtml = renderAccessoryOverlay(appearance?.accessory, mode);
  const showEmote = mode === 'full' && exprKey !== 'smile';
  const isCustomBonusOutfit = appearance?.outfit && appearance.outfit !== 'apprentice_robe';

  return `
    <div class="avatar-svg chibi-rig mode-${mode} char-state-${animState} ${isPortrait && !isCustomBonusOutfit ? 'is-clean-portrait' : ''}"
         style="--chibi-aura:${auraCol};">
      <div class="chibi-aura-glow" aria-hidden="true"></div>
      <img src="${src}" alt="${hero.name}" class="chibi-sprite-img" draggable="false" />
      ${accHtml}
      ${showEmote ? `<span class="chibi-emote-bubble" title="${emote.badge}">${emote.icon}</span>` : ''}
    </div>
  `;
}

export function renderOptionThumbnailSVG(category, itemId, currentAppearance) {
  const preview = { ...currentAppearance, [category]: itemId };
  if (category === 'outfit') {
    const src = getChibiSpriteSrc(preview);
    return `<img src="${src}" alt="${itemId}" class="opt-full-thumb" />`;
  }
  if (category === 'hairColor') {
    const item = findCatalogItem(category, itemId);
    const col = item?.color || '#D6B66C';
    const hi = item?.highlight || '#FAF1F8';
    return `<div class="aura-orb-thumb" style="background:radial-gradient(circle at 35% 30%, ${hi}, ${col}); box-shadow:0 0 18px ${col};">✦</div>`;
  }
  if (category === 'expression') {
    const em = EXPRESSION_EMOTES[itemId] || EXPRESSION_EMOTES.smile;
    return `
      <div class="thumb-chibi-swatch">
        <img src="${getHeroPortraitSrc(currentAppearance)}" alt="${em.badge}" class="opt-port-thumb" />
        <span class="thumb-emote-tag">${em.icon}</span>
      </div>
    `;
  }
  const accIcons = {
    none: '✦',
    beret: '🎨',
    glasses: '👓',
    wizard_hat: '🧙',
    monocle: '🧐',
    mortar_pin: '⚗️',
  };
  return `<div class="acc-icon-thumb">${accIcons[itemId] || '✦'}</div>`;
}
