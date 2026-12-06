// Studio-Painted Cute Fantasy RPG Anime Chibi Avatar Engine (Terinspirasi Referensi Visual Eupharia)
// Menggunakan 8 sprite anime-chibi transparan berkualitas studio + layer ekspresi, aura warna, & aksesori melayang!
import { findCatalogItem } from '../data/catalog.js';

const SPRITE_MAP = {
  feminine: {
    apprentice_robe: './assets/sprites/chibi_f_robe.png',
    alchemist_tunic: './assets/sprites/chibi_f_alchemist.png',
    scholar_vest: './assets/sprites/chibi_f_scholar.png',
    royal_coat: './assets/sprites/chibi_f_royal.png',
  },
  masculine: {
    apprentice_robe: './assets/sprites/chibi_m_robe.png',
    alchemist_tunic: './assets/sprites/chibi_m_alchemist.png',
    scholar_vest: './assets/sprites/chibi_m_scholar.png',
    royal_coat: './assets/sprites/chibi_m_royal.png',
  },
};

const HAIR_AURA_FILTERS = {
  black: { filter: 'contrast(1.06) brightness(0.95)', aura: '#4C4266' },
  brown: { filter: 'none', aura: '#D6B66C' },
  blonde: { filter: 'brightness(1.06) saturate(1.08)', aura: '#F7DD9F' },
  red: { filter: 'saturate(1.16) sepia(0.08)', aura: '#E07A68' },
  silver: { filter: 'brightness(1.05) saturate(0.84)', aura: '#DCE6F5' },
  emerald: { filter: 'saturate(1.12)', aura: '#49A9A1' },
  lavender: { filter: 'saturate(1.14)', aura: '#C18EBE' },
};

const SKIN_WARMTH = {
  light: 'brightness(1.03)',
  ivory: 'brightness(1.0)',
  medium: 'brightness(0.96) saturate(1.06)',
  tan: 'brightness(0.91) sepia(0.1) saturate(1.12)',
  deep: 'brightness(0.84) contrast(1.08) sepia(0.14)',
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
  return SPRITE_MAP[gender][outfit] || SPRITE_MAP[gender].apprentice_robe;
}

function renderAccessoryOverlay(accessory, mode) {
  if (!accessory || accessory === 'none' || mode === 'outfit-thumb') return '';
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
        <circle cx="50" cy="48" r="2.6" fill="#EBC9E2"/>
      </svg>
    `;
  }
  return '';
}

/**
 * Renders the studio-painted anime chibi Apprentice consistently across all screens.
 * mode: 'full' | 'portrait' | 'sprite' | 'outfit-thumb'
 * animState: 'idle' | 'walking'
 */
export function renderAvatarSVG(appearance, mode = 'full', animState = 'idle') {
  const src = getChibiSpriteSrc(appearance);
  const hairKey = appearance?.hairColor || 'brown';
  const skinKey = appearance?.skinTone || 'light';
  const exprKey = appearance?.expression || 'smile';
  const accKey = appearance?.accessory || 'none';
  const hairMeta = HAIR_AURA_FILTERS[hairKey] || HAIR_AURA_FILTERS.brown;
  const skinFilter = SKIN_WARMTH[skinKey] || '';
  const combinedFilter = [hairMeta.filter !== 'none' ? hairMeta.filter : '', skinFilter].filter(Boolean).join(' ') || 'none';
  const emote = EXPRESSION_EMOTES[exprKey] || EXPRESSION_EMOTES.smile;

  const showEmote = mode === 'full' && exprKey !== 'smile';
  const accHtml = renderAccessoryOverlay(accKey, mode);

  return `
    <div class="avatar-svg chibi-rig mode-${mode} char-state-${animState}" style="--chibi-aura:${hairMeta.aura};">
      <div class="chibi-aura-glow" aria-hidden="true"></div>
      <img src="${src}"
           alt="Apprentice Eupharia"
           class="chibi-sprite-img"
           style="filter:${combinedFilter};"
           draggable="false" />
      ${accHtml}
      ${showEmote ? `<span class="chibi-emote-bubble" title="${emote.badge}">${emote.icon}</span>` : ''}
    </div>
  `;
}

// Thumbnail Ilustrasi Visual untuk Setiap Kartu Opsi di Kustomisasi Karakter & Lemari Busana
export function renderOptionThumbnailSVG(category, itemId, currentAppearance) {
  const preview = { ...currentAppearance, [category]: itemId };

  if (category === 'gender' || category === 'outfit') {
    return renderAvatarSVG(preview, category === 'outfit' ? 'outfit-thumb' : 'portrait', 'idle');
  }

  if (category === 'hairColor' || category === 'skinTone') {
    const item = findCatalogItem(category, itemId);
    const col = item?.color || '#9673C8';
    const hi = item?.highlight || item?.shadow || '#FAF1F8';
    return `
      <div class="thumb-chibi-swatch">
        ${renderAvatarSVG(preview, 'portrait', 'idle')}
        <span class="swatch-gem" style="background:radial-gradient(circle at 35% 30%, ${hi}, ${col});"></span>
      </div>
    `;
  }

  if (category === 'expression') {
    const em = EXPRESSION_EMOTES[itemId] || EXPRESSION_EMOTES.smile;
    return `
      <div class="thumb-chibi-swatch">
        ${renderAvatarSVG(preview, 'portrait', 'idle')}
        <span class="thumb-emote-tag">${em.icon}</span>
      </div>
    `;
  }

  if (category === 'accessory') {
    const icons = {
      none: '✦',
      beret: '🎨',
      glasses: '👓',
      wizard_hat: '🧙',
      monocle: '🧐',
      mortar_pin: '⚗️',
    };
    return `
      <div class="thumb-chibi-swatch">
        ${renderAvatarSVG(preview, 'portrait', 'idle')}
        <span class="thumb-emote-tag">${icons[itemId] || '✦'}</span>
      </div>
    `;
  }

  // hairStyle: chibi portrait framed with subtle hairstyle crest
  const hairIcons = {
    bob: '✿',
    messy: '⚡',
    long: '〰',
    wavy: '🌊',
    braided: '👑',
    ponytail: '🎀',
  };
  return `
    <div class="thumb-chibi-swatch">
      ${renderAvatarSVG(preview, 'portrait', 'idle')}
      <span class="thumb-emote-tag">${hairIcons[itemId] || '✦'}</span>
    </div>
  `;
}
