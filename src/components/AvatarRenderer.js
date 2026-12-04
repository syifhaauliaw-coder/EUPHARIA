// Renderer Avatar Anime Fantasi Berlapis (Bagian B — Rapi, Konsisten, 2 Gender, Preview Gambar Opsi)
import { findCatalogItem } from '../data/catalog.js';

let svgUidCounter = 0;

export function renderAvatarSVG(appearance, mode = 'full') {
  const uid = ++svgUidCounter;
  const isMale = appearance?.gender === 'masculine';
  const skin = findCatalogItem('skinTone', appearance?.skinTone) || { color: '#FCE5D4', shadow: '#E8BEA2' };
  const hair = findCatalogItem('hairColor', appearance?.hairColor) || { color: '#6E4534', highlight: '#A16E54' };
  const outfit = findCatalogItem('outfit', appearance?.outfit) || {
    id: 'apprentice_robe',
    primary: '#593477',
    trim: '#D6B66C',
    accent: '#9673C8',
  };
  const hairStyle = appearance?.hairStyle || 'long';
  const expression = appearance?.expression || 'smile';
  const accessory = appearance?.accessory || 'none';

  const viewBox = mode === 'portrait' ? '34 16 132 132' : mode === 'outfit-thumb' ? '26 122 148 118' : '0 0 200 245';
  const shoulderW = isMale ? 50 : 42;
  const waistW = isMale ? 44 : 36;
  const facePath = isMale
    ? 'M68 88 C68 56 132 56 132 88 C132 114 118 128 100 130 C82 128 68 114 68 88 Z'
    : 'M70 89 C70 57 130 57 130 89 C130 113 115 127 100 128.5 C85 127 70 113 70 89 Z';

  // --- Back Hair Layer (anatomically aligned to head crown y=48..195, never overlapping eyes) ---
  let backHair = '';
  if (hairStyle === 'long') {
    backHair = `
      <path d="M59 84 C54 122 52 162 59 194 Q78 202 100 198 Q122 202 141 194 C148 162 146 122 141 84 C140 44 60 44 59 84 Z"
            fill="${hair.color}" stroke="#24113D" stroke-width="1.8"/>
      <path d="M68 126 Q70 162 76 186" stroke="${hair.highlight}" stroke-width="4" stroke-linecap="round" fill="none" opacity="0.4"/>
      <path d="M132 126 Q130 162 124 186" stroke="${hair.highlight}" stroke-width="4" stroke-linecap="round" fill="none" opacity="0.4"/>
    `;
  } else if (hairStyle === 'wavy') {
    backHair = `
      <path d="M58 84 C50 106 58 126 52 144 C50 156 64 166 78 164 L122 164 C136 166 150 156 148 144 C142 126 150 106 142 84 C140 44 60 44 58 84 Z"
            fill="${hair.color}" stroke="#24113D" stroke-width="1.8"/>
    `;
  } else if (hairStyle === 'bob') {
    backHair = `
      <path d="M61 85 C57 108 61 128 73 136 L127 136 C139 128 143 108 139 85 C138 44 62 44 61 85 Z"
            fill="${hair.color}" stroke="#24113D" stroke-width="1.8"/>
    `;
  } else if (hairStyle === 'ponytail') {
    backHair = `
      <path d="M124 56 C158 56 166 106 152 164 C144 176 132 172 134 152 C139 122 138 86 122 72 Z"
            fill="${hair.color}" stroke="#24113D" stroke-width="1.8"/>
      <path d="M144 82 Q153 118 144 152" stroke="${hair.highlight}" stroke-width="3.5" stroke-linecap="round" fill="none" opacity="0.45"/>
      <path d="M63 86 C62 46 138 46 137 86 C136 112 128 126 118 132 L82 132 C72 126 64 112 63 86 Z"
            fill="${hair.color}" stroke="#24113D" stroke-width="1.8"/>
      <!-- Pita Kuncir -->
      <path d="M119 54 L135 43 L137 61 Z" fill="#C18EBE" stroke="#24113D" stroke-width="1.5"/>
      <path d="M126 60 L142 66 L133 74 Z" fill="#C18EBE" stroke="#24113D" stroke-width="1.4"/>
      <circle cx="125" cy="56" r="5" fill="#D6B66C" stroke="#24113D" stroke-width="1.4"/>
    `;
  } else if (hairStyle === 'braided') {
    backHair = `
      <path d="M61 86 C58 118 62 146 72 158 L128 158 C138 146 142 118 139 86 C138 44 62 44 61 86 Z"
            fill="${hair.color}" stroke="#24113D" stroke-width="1.8"/>
      <ellipse cx="67" cy="144" rx="7.5" ry="9" fill="${hair.color}" stroke="#24113D" stroke-width="1.5"/>
      <ellipse cx="66" cy="160" rx="6.5" ry="8" fill="${hair.color}" stroke="#24113D" stroke-width="1.5"/>
      <ellipse cx="133" cy="144" rx="7.5" ry="9" fill="${hair.color}" stroke="#24113D" stroke-width="1.5"/>
      <ellipse cx="134" cy="160" rx="6.5" ry="8" fill="${hair.color}" stroke="#24113D" stroke-width="1.5"/>
    `;
  } else {
    // messy / layer pendek kasual (clean anime layered crop!)
    backHair = `
      <path d="M61 86 C56 64 68 44 100 44 C132 44 144 64 139 86 L145 102 L134 108 L138 120 L124 124 L76 124 L62 120 L66 108 L55 102 Z"
            fill="${hair.color}" stroke="#24113D" stroke-width="1.8"/>
    `;
  }

  // --- Side Framing Locks + Clean Front Bangs (positioned strictly above y=85 so eyes are 100% clear) ---
  let frontHair = '';
  const sideFraming =
    hairStyle === 'messy'
      ? `<path d="M66 78 Q63 95 68 106 Q72 95 72 80 Z" fill="${hair.color}"/>
         <path d="M134 78 Q137 95 132 106 Q128 95 128 80 Z" fill="${hair.color}"/>`
      : `<path d="M65 76 Q60 104 68 124 Q74 108 72 80 Z" fill="${hair.color}" stroke="#24113D" stroke-width="1.3"/>
         <path d="M135 76 Q140 104 132 124 Q126 108 128 80 Z" fill="${hair.color}" stroke="#24113D" stroke-width="1.3"/>`;

  if (hairStyle === 'braided') {
    frontHair = `
      ${sideFraming}
      <path d="M65 82 C66 46 134 46 135 82 C126 70 113 68 100 72 C87 68 74 70 65 82 Z"
            fill="${hair.color}" stroke="#24113D" stroke-width="1.6"/>
      <path d="M69 64 Q100 47 131 64" stroke="${hair.highlight}" stroke-width="7.5" stroke-dasharray="9 6" stroke-linecap="round" fill="none"/>
      <circle cx="100" cy="54" r="4.5" fill="#D6B66C" stroke="#24113D" stroke-width="1.1"/>
      <circle cx="80" cy="59" r="3.2" fill="#D6B66C"/>
      <circle cx="120" cy="59" r="3.2" fill="#D6B66C"/>
    `;
  } else if (hairStyle === 'messy') {
    frontHair = `
      ${sideFraming}
      <path d="M64 82 C64 44 136 44 136 82 L127 69 L120 82 L109 67 L99 82 L89 67 L79 81 L72 70 Z"
            fill="${hair.color}" stroke="#24113D" stroke-width="1.6"/>
      <path d="M77 59 Q100 50 123 59" stroke="${hair.highlight}" stroke-width="3.5" stroke-linecap="round" fill="none" opacity="0.6"/>
    `;
  } else if (hairStyle === 'bob') {
    frontHair = `
      ${sideFraming}
      <path d="M65 82 C65 45 135 45 135 82 C126 73 114 73 100 74 C86 73 74 73 65 82 Z"
            fill="${hair.color}" stroke="#24113D" stroke-width="1.6"/>
      <path d="M76 62 Q100 54 124 62" stroke="${hair.highlight}" stroke-width="3.5" stroke-linecap="round" fill="none" opacity="0.6"/>
    `;
  } else {
    frontHair = `
      ${sideFraming}
      <path d="M65 83 C65 45 135 45 135 83 C124 72 112 72 103 79 L100 71 L96 79 C87 72 76 72 65 83 Z"
            fill="${hair.color}" stroke="#24113D" stroke-width="1.6"/>
      <path d="M76 60 Q100 51 124 60" stroke="${hair.highlight}" stroke-width="3.5" stroke-linecap="round" fill="none" opacity="0.62"/>
    `;
  }

  // --- Expressive Anime Eyes & Mouth ---
  const eyeRy = isMale ? 6.2 : 7.4;
  const lashLeft = isMale ? '' : `<path d="M76 92 Q84 87 91 92" stroke="#24113D" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
  const lashRight = isMale ? '' : `<path d="M109 92 Q116 87 124 92" stroke="#24113D" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;

  const renderOpenEye = (cx) => `
    <ellipse cx="${cx}" cy="97" rx="6.2" ry="${eyeRy}" fill="#FFF"/>
    <ellipse cx="${cx}" cy="97.5" rx="5.1" ry="${eyeRy - 0.8}" fill="url(#iris-${uid})"/>
    <circle cx="${cx}" cy="97.5" r="2.5" fill="#24113D"/>
    <circle cx="${cx - 2}" cy="94.5" r="2" fill="#FFF"/>
    <circle cx="${cx + 2}" cy="100.2" r="1.1" fill="#F2E8D5"/>
  `;

  let eyes = '';
  let mouth = '';
  if (expression === 'wink') {
    eyes = `
      ${renderOpenEye(84)}${lashLeft}
      <path d="M109 98 Q116 91 123 98" stroke="#24113D" stroke-width="2.8" stroke-linecap="round" fill="none"/>
      <path d="M77 86 Q84 82 91 86" stroke="${hair.color}" stroke-width="2.2" stroke-linecap="round" fill="none"/>
      <path d="M109 86 Q116 82 123 86" stroke="${hair.color}" stroke-width="2.2" stroke-linecap="round" fill="none"/>
    `;
    mouth = `<path d="M93 114 Q100 122 108 114" stroke="#7A3E59" stroke-width="2.3" stroke-linecap="round" fill="#F5A9BE"/>`;
  } else if (expression === 'curious') {
    eyes = `
      ${renderOpenEye(84)}${lashLeft}
      ${renderOpenEye(116)}${lashRight}
      <path d="M76 86 Q84 81 92 85" stroke="${hair.color}" stroke-width="2.2" stroke-linecap="round" fill="none"/>
      <path d="M108 84 Q116 79 124 85" stroke="${hair.color}" stroke-width="2.2" stroke-linecap="round" fill="none"/>
    `;
    mouth = `<ellipse cx="100" cy="115" rx="3.8" ry="3" fill="#B56582"/>`;
  } else if (expression === 'calm') {
    eyes = `
      ${renderOpenEye(84)}${lashLeft}
      ${renderOpenEye(116)}${lashRight}
      <path d="M76 87 L91 87" stroke="${hair.color}" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M109 87 L124 87" stroke="${hair.color}" stroke-width="2.2" stroke-linecap="round"/>
    `;
    mouth = `<path d="M93 115 Q100 119 107 115" stroke="#7A3E59" stroke-width="2.3" stroke-linecap="round" fill="none"/>`;
  } else if (expression === 'determined') {
    eyes = `
      ${renderOpenEye(84)}${lashLeft}
      ${renderOpenEye(116)}${lashRight}
      <polygon points="84,93 85.4,96.5 89,97.5 85.4,98.5 84,102 82.6,98.5 79,97.5 82.6,96.5" fill="#D6B66C"/>
      <polygon points="116,93 117.4,96.5 121,97.5 117.4,98.5 116,102 114.6,98.5 111,97.5 114.6,96.5" fill="#D6B66C"/>
      <path d="M76 84 L92 88.5" stroke="${hair.color}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M124 84 L108 88.5" stroke="${hair.color}" stroke-width="2.6" stroke-linecap="round"/>
    `;
    mouth = `<path d="M92 115 Q100 120 109 113" stroke="#7A3E59" stroke-width="2.4" stroke-linecap="round" fill="none"/>`;
  } else {
    eyes = `
      ${renderOpenEye(84)}${lashLeft}
      ${renderOpenEye(116)}${lashRight}
      <path d="M77 86 Q84 82 91 86" stroke="${hair.color}" stroke-width="2.2" stroke-linecap="round" fill="none"/>
      <path d="M109 86 Q116 82 123 86" stroke="${hair.color}" stroke-width="2.2" stroke-linecap="round" fill="none"/>
    `;
    mouth = `<path d="M92 114 Q100 121 108 114" stroke="#7A3E59" stroke-width="2.4" stroke-linecap="round" fill="none"/>`;
  }

  // --- Outfit Details ---
  let outfitExtra = '';
  if (outfit.id === 'royal_coat') {
    outfitExtra = `
      <path d="M${100 - shoulderW + 6} 144 L100 176 L${100 + shoulderW - 6} 144" fill="#FAF1F8" stroke="#D6B66C" stroke-width="3"/>
      <circle cx="100" cy="162" r="7.5" fill="#49A9A1" stroke="#D6B66C" stroke-width="2.5"/>
      <path d="M78 156 L76 226 M122 156 L124 226" stroke="#D6B66C" stroke-width="2.5" stroke-dasharray="6 4"/>
    `;
  } else if (outfit.id === 'alchemist_tunic') {
    outfitExtra = `
      <path d="M84 140 L100 164 L116 140" fill="#F2E8D5" stroke="#C87D55" stroke-width="2.5"/>
      <rect x="${100 - waistW + 4}" y="182" width="${(waistW - 4) * 2}" height="10" rx="4" fill="#C87D55" stroke="#24113D" stroke-width="1.4"/>
      <rect x="94" y="180" width="12" height="14" rx="2.5" fill="#D6B66C" stroke="#24113D" stroke-width="1.2"/>
      <circle cx="82" cy="187" r="4.2" fill="#A4D9D1" stroke="#24113D" stroke-width="1.2"/>
      <circle cx="118" cy="187" r="4.2" fill="#D6C5F0" stroke="#24113D" stroke-width="1.2"/>
    `;
  } else if (outfit.id === 'scholar_vest') {
    outfitExtra = `
      <polygon points="83,140 100,178 117,140" fill="#FAF1F8" stroke="#D6B66C" stroke-width="1.6"/>
      <path d="M96 150 L100 170 L104 150 Z" fill="#C18EBE"/>
      <circle cx="100" cy="149" r="4.2" fill="#D6B66C"/>
    `;
  } else {
    outfitExtra = `
      <path d="M78 142 L100 172 L122 142" fill="#FAF1F8" stroke="${outfit.trim}" stroke-width="3"/>
      <circle cx="100" cy="159" r="6" fill="${outfit.trim}" stroke="#24113D" stroke-width="1.4"/>
      <path d="M100 170 L100 228" stroke="${outfit.trim}" stroke-width="2.2" opacity="0.8"/>
    `;
  }

  // --- Accessories (seated neatly above hair crown / over eyes) ---
  let accLayer = '';
  if (accessory === 'beret') {
    accLayer = `
      <path d="M59 58 C68 30 132 30 142 56 C120 49 82 51 59 58 Z" fill="#593477" stroke="#D6B66C" stroke-width="2"/>
      <circle cx="100" cy="34" r="4" fill="#D6B66C"/>
      <circle cx="122" cy="48" r="3.5" fill="#C18EBE"/>
    `;
  } else if (accessory === 'glasses') {
    accLayer = `
      <circle cx="84" cy="97" r="11.2" fill="rgba(255,255,255,0.18)" stroke="#D6B66C" stroke-width="2.5"/>
      <circle cx="116" cy="97" r="11.2" fill="rgba(255,255,255,0.18)" stroke="#D6B66C" stroke-width="2.5"/>
      <line x1="95.2" y1="97" x2="104.8" y2="97" stroke="#D6B66C" stroke-width="2.5"/>
    `;
  } else if (accessory === 'wizard_hat') {
    accLayer = `
      <ellipse cx="100" cy="54" rx="55" ry="10.5" fill="#30265E" stroke="#D6B66C" stroke-width="2"/>
      <path d="M68 52 L96 8 Q103 4 111 17 L132 52 Z" fill="#49285F" stroke="#D6B66C" stroke-width="2"/>
      <path d="M73 48 Q100 54 127 48" stroke="#D6B66C" stroke-width="5" fill="none"/>
      <polygon points="100,23 102,29 108,29 103,32 105,38 100,34 95,38 97,32 92,29 98,29" fill="#D6B66C"/>
    `;
  } else if (accessory === 'monocle') {
    accLayer = `
      <circle cx="116" cy="97" r="11.5" fill="rgba(164,217,209,0.22)" stroke="#D6B66C" stroke-width="2.6"/>
      <path d="M127 99 Q135 120 127 148" stroke="#D6B66C" stroke-width="1.6" stroke-dasharray="3 2" fill="none"/>
      <rect x="122" y="182" width="16" height="19" rx="5" fill="#49A9A1" stroke="#D6B66C" stroke-width="2"/>
      <path d="M126 182 Q130 173 134 182" stroke="#A4D9D1" stroke-width="2" fill="none"/>
    `;
  } else if (accessory === 'mortar_pin') {
    accLayer = `
      <g transform="translate(152, 82)">
        <circle cx="0" cy="0" r="17" fill="rgba(214,182,108,0.25)"/>
        <path d="M-11 -2 Q-10 11 0 11 Q10 11 11 -2 Z" fill="#9673C8" stroke="#D6B66C" stroke-width="2"/>
        <line x1="4" y1="-12" x2="-3" y2="1" stroke="#F2E8D5" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="-13" cy="-10" r="2.2" fill="#D6B66C"/>
        <circle cx="13" cy="8" r="2" fill="#EBC9E2"/>
      </g>
    `;
  }

  return `
    <svg viewBox="${viewBox}" class="avatar-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Karakter Apprentice">
      <defs>
        <radialGradient id="aura-${uid}" cx="50%" cy="46%" r="52%">
          <stop offset="0%" stop-color="#FAF1F8" stop-opacity="0.96"/>
          <stop offset="65%" stop-color="#D6C5F0" stop-opacity="0.5"/>
          <stop offset="100%" stop-color="#9673C8" stop-opacity="0.06"/>
        </radialGradient>
        <linearGradient id="iris-${uid}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#30265E"/>
          <stop offset="55%" stop-color="#68418A"/>
          <stop offset="100%" stop-color="#C18EBE"/>
        </linearGradient>
      </defs>

      <circle cx="100" cy="116" r="84" fill="url(#aura-${uid})" />
      <circle cx="36" cy="54" r="3" fill="#D6B66C" opacity="0.85"/>
      <circle cx="164" cy="48" r="2.5" fill="#D6B66C" opacity="0.8"/>

      ${backHair}

      <!-- Torso & Sleeves -->
      <path d="M${100 - shoulderW - 2} 228 L${100 - shoulderW + 6} 152 Q100 134 ${100 + shoulderW - 6} 152 L${100 + shoulderW + 2} 228 Z"
            fill="${outfit.primary}" stroke="#24113D" stroke-width="2"/>
      <path d="M${100 - shoulderW + 6} 152 Q${100 - shoulderW - 14} 178 ${100 - shoulderW - 5} 204 L${100 - shoulderW + 10} 202"
            fill="${outfit.accent}" stroke="#24113D" stroke-width="1.8"/>
      <path d="M${100 + shoulderW - 6} 152 Q${100 + shoulderW + 14} 178 ${100 + shoulderW + 5} 204 L${100 + shoulderW - 10} 202"
            fill="${outfit.accent}" stroke="#24113D" stroke-width="1.8"/>
      ${outfitExtra}

      <!-- Leher -->
      <rect x="92" y="124" width="16" height="20" rx="6" fill="${skin.shadow}"/>

      <!-- Telinga -->
      <ellipse cx="69" cy="99" rx="5" ry="7.2" fill="${skin.color}" stroke="${skin.shadow}" stroke-width="1.4"/>
      <ellipse cx="131" cy="99" rx="5" ry="7.2" fill="${skin.color}" stroke="${skin.shadow}" stroke-width="1.4"/>

      <!-- Kepala / Wajah -->
      <path d="${facePath}" fill="${skin.color}" stroke="${skin.shadow}" stroke-width="1.6"/>
      <ellipse cx="78" cy="107" rx="5.8" ry="3" fill="#EC96B4" opacity="${isMale ? '0.26' : '0.45'}"/>
      <ellipse cx="122" cy="107" rx="5.8" ry="3" fill="#EC96B4" opacity="${isMale ? '0.26' : '0.45'}"/>

      ${eyes}
      ${mouth}
      ${frontHair}
      ${accLayer}
    </svg>
  `;
}

// Thumbnail Ilustrasi Langsung untuk SETIAP Kartu Opsi Kustomisasi (Bagian B.2)
export function renderOptionThumbnailSVG(category, itemId, currentAppearance) {
  const preview = { ...currentAppearance, [category]: itemId };
  if (category === 'outfit') {
    return renderAvatarSVG(preview, 'outfit-thumb');
  }
  return renderAvatarSVG(preview, 'portrait');
}
