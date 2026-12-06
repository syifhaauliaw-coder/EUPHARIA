// Studio-Grade Cel-Shaded Fantasy RPG Character Renderer (Bagian B — Rebuilt from Scratch!)
// Full-body anime fantasy proportions, dynamic layered hair with shine halo, cel-shaded garments & cape,
// idle breathing + eye-blinking + walking stride animations, consistent across customization & gameplay!
import { findCatalogItem } from '../data/catalog.js';

let uidSeq = 0;

export function renderAvatarSVG(appearance, mode = 'full', animState = 'idle') {
  const uid = ++uidSeq;
  const isMale = appearance?.gender === 'masculine';
  const skin = findCatalogItem('skinTone', appearance?.skinTone) || { color: '#FCE5D4', shadow: '#E4B89B' };
  const hair = findCatalogItem('hairColor', appearance?.hairColor) || { color: '#6E4534', highlight: '#A87559' };
  const outfit = findCatalogItem('outfit', appearance?.outfit) || {
    id: 'apprentice_robe',
    primary: '#593477',
    trim: '#D6B66C',
    accent: '#9673C8',
  };
  const hairStyle = appearance?.hairStyle || 'long';
  const expression = appearance?.expression || 'smile';
  const accessory = appearance?.accessory || 'none';

  // ViewBox tailored per context:
  // 'full' = full standing fantasy hero (head to boots!)
  // 'sprite' = crisp full-body walking character inside interactive rooms
  // 'portrait' = bust portrait for dialogues, HUD, thumbnails
  // 'outfit-thumb' = torso & fantasy garment preview
  const viewBox =
    mode === 'portrait'
      ? '36 16 148 148'
      : mode === 'outfit-thumb'
      ? '26 122 168 150'
      : '10 4 200 308';

  const animClass = `avatar-svg char-state-${animState} mode-${mode}`;

  // Proportions tailored for Feminine vs Male fantasy RPG hero
  const shoulderW = isMale ? 44 : 36;
  const hipW = isMale ? 34 : 38;
  const jawPath = isMale
    ? 'M78 88 C78 52 142 52 142 88 C142 111 131 128 110 132 C89 128 78 111 78 88 Z'
    : 'M80 90 C80 54 140 54 140 90 C140 112 128 128 110 131 C92 128 80 112 80 90 Z';

  // --- Back Flowing Fantasy Cloak (subtle depth behind character) ---
  const cloakColor = outfit.id === 'royal_coat' ? '#241B4B' : outfit.id === 'alchemist_tunic' ? '#224C49' : '#3C2056';
  const backCloak = `
    <path class="char-cape" d="M${110 - shoulderW - 6} 148 C${110 - shoulderW - 18} 194 ${110 - shoulderW - 22} 240 ${110 - shoulderW - 8} 266 Q110 278 ${110 + shoulderW + 8} 266 C${110 + shoulderW + 22} 240 ${110 + shoulderW + 18} 194 ${110 + shoulderW + 6} 148 Z"
          fill="${cloakColor}" stroke="#24113D" stroke-width="2"/>
    <path class="char-cape" d="M${110 - shoulderW - 8} 262 Q110 274 ${110 + shoulderW + 8} 262" fill="none" stroke="${outfit.trim}" stroke-width="3"/>
  `;

  // --- Back Hair Layer (voluminous, silky tapered anime silhouettes) ---
  let backHair = '';
  if (hairStyle === 'long') {
    backHair = `
      <path d="M68 84 C61 128 57 174 66 218 Q84 230 96 222 Q110 232 124 222 Q136 230 154 218 C163 174 159 128 152 84 C150 40 70 40 68 84 Z"
            fill="url(#hairGrad-${uid})" stroke="#24113D" stroke-width="2"/>
      <path d="M78 134 Q74 176 82 212 M142 134 Q146 176 138 212" stroke="${hair.highlight}" stroke-width="4" stroke-linecap="round" fill="none" opacity="0.4"/>
    `;
  } else if (hairStyle === 'wavy') {
    backHair = `
      <path d="M68 84 C58 106 67 128 59 152 C56 168 72 180 86 175 Q110 184 134 175 C148 180 164 168 161 152 C153 128 162 106 152 84 C150 40 70 40 68 84 Z"
            fill="url(#hairGrad-${uid})" stroke="#24113D" stroke-width="2"/>
    `;
  } else if (hairStyle === 'bob') {
    backHair = `
      <path d="M70 84 C64 112 69 135 84 144 Q110 150 136 144 C151 135 156 112 150 84 C148 40 72 40 70 84 Z"
            fill="url(#hairGrad-${uid})" stroke="#24113D" stroke-width="2"/>
    `;
  } else if (hairStyle === 'ponytail') {
    backHair = `
      <path d="M134 52 C172 52 182 104 168 176 C160 192 146 186 149 162 C154 128 152 88 132 70 Z"
            fill="url(#hairGrad-${uid})" stroke="#24113D" stroke-width="2"/>
      <path d="M158 84 Q167 126 156 166" stroke="${hair.highlight}" stroke-width="4" stroke-linecap="round" fill="none" opacity="0.5"/>
      <path d="M72 86 C70 42 150 42 148 86 C146 112 138 130 126 138 L94 138 C82 130 74 112 72 86 Z"
            fill="url(#hairGrad-${uid})" stroke="#24113D" stroke-width="2"/>
      <path d="M128 52 L147 38 L149 58 Z" fill="#C18EBE" stroke="#24113D" stroke-width="1.6"/>
      <path d="M135 58 L153 66 L143 76 Z" fill="#C18EBE" stroke="#24113D" stroke-width="1.5"/>
      <circle cx="135" cy="54" r="5.5" fill="#D6B66C" stroke="#24113D" stroke-width="1.5"/>
    `;
  } else if (hairStyle === 'braided') {
    backHair = `
      <path d="M70 86 C66 122 70 154 82 168 L138 168 C150 154 154 122 150 86 C148 40 72 40 70 86 Z"
            fill="url(#hairGrad-${uid})" stroke="#24113D" stroke-width="2"/>
      <g fill="url(#hairGrad-${uid})" stroke="#24113D" stroke-width="1.5">
        <ellipse cx="77" cy="150" rx="8" ry="10"/><ellipse cx="75" cy="168" rx="7" ry="9"/><ellipse cx="76" cy="184" rx="5.5" ry="7"/>
        <ellipse cx="143" cy="150" rx="8" ry="10"/><ellipse cx="145" cy="168" rx="7" ry="9"/><ellipse cx="144" cy="184" rx="5.5" ry="7"/>
      </g>
      <circle cx="76" cy="191" r="3.5" fill="#D6B66C"/><circle cx="144" cy="191" r="3.5" fill="#D6B66C"/>
    `;
  } else {
    // messy / kasual anime layer pendek (super sleek for Male & Feminine!)
    backHair = `
      <path d="M70 86 C65 60 77 39 110 39 C143 39 155 60 150 86 L158 103 L145 109 L150 123 L134 127 L86 127 L70 123 L75 109 L62 103 Z"
            fill="url(#hairGrad-${uid})" stroke="#24113D" stroke-width="2"/>
    `;
  }

  // --- Front Hair & Anime Halo Shine ---
  const sideLocks =
    hairStyle === 'messy'
      ? `<path d="M75 76 Q71 96 77 110 Q83 96 82 78 Z" fill="url(#hairGrad-${uid})" stroke="#24113D" stroke-width="1.3"/>
         <path d="M145 76 Q149 96 143 110 Q137 96 138 78 Z" fill="url(#hairGrad-${uid})" stroke="#24113D" stroke-width="1.3"/>`
      : `<path d="M74 74 Q68 108 77 136 Q85 114 82 78 Z" fill="url(#hairGrad-${uid})" stroke="#24113D" stroke-width="1.4"/>
         <path d="M146 74 Q152 108 143 136 Q135 114 138 78 Z" fill="url(#hairGrad-${uid})" stroke="#24113D" stroke-width="1.4"/>`;

  let bangs = '';
  if (hairStyle === 'braided') {
    bangs = `
      <path d="M74 84 C74 42 146 42 146 84 C136 70 122 69 110 76 C98 69 84 70 74 84 Z"
            fill="url(#hairGrad-${uid})" stroke="#24113D" stroke-width="1.7"/>
      <path d="M78 62 Q110 44 142 62" stroke="${hair.highlight}" stroke-width="8" stroke-dasharray="10 6" stroke-linecap="round" fill="none"/>
      <circle cx="110" cy="51" r="4.8" fill="#D6B66C" stroke="#24113D" stroke-width="1.2"/>
      <circle cx="88" cy="57" r="3.2" fill="#D6B66C"/><circle cx="132" cy="57" r="3.2" fill="#D6B66C"/>
    `;
  } else if (hairStyle === 'messy') {
    bangs = `
      <path d="M73 84 C73 41 147 41 147 84 L138 68 L131 85 L120 67 L111 87 L101 66 L91 84 L83 70 Z"
            fill="url(#hairGrad-${uid})" stroke="#24113D" stroke-width="1.7"/>
      <path d="M84 58 Q110 48 136 58" stroke="${hair.highlight}" stroke-width="4.5" stroke-linecap="round" fill="none" opacity="0.65"/>
    `;
  } else if (hairStyle === 'bob') {
    bangs = `
      <path d="M74 84 C74 42 146 42 146 84 C135 74 123 73 114 80 L110 72 L106 80 C97 73 85 74 74 84 Z"
            fill="url(#hairGrad-${uid})" stroke="#24113D" stroke-width="1.7"/>
      <path d="M84 62 Q110 53 136 62" stroke="${hair.highlight}" stroke-width="5" stroke-linecap="round" fill="none" opacity="0.62"/>
    `;
  } else {
    bangs = `
      <path d="M74 86 C74 42 146 42 146 86 C137 72 125 71 117 82 L111 69 L104 82 C95 71 83 72 74 86 Z"
            fill="url(#hairGrad-${uid})" stroke="#24113D" stroke-width="1.7"/>
      <path d="M85 60 Q110 50 135 60" stroke="${hair.highlight}" stroke-width="5" stroke-linecap="round" fill="none" opacity="0.65"/>
    `;
  }

  // --- Luminous Anime Eyes with Idle Blink ---
  const eyeRy = isMale ? 6.6 : 8.1;
  const renderAnimeEye = (cx, isRight) => `
    <g class="char-eye-blink">
      <ellipse cx="${cx}" cy="98" rx="7.2" ry="${eyeRy}" fill="#FFF"/>
      <path d="M${cx - 7.2} 95 Q${cx} 90 ${cx + 7.2} 95 L${cx + 7.2} 97 Q${cx} 94 ${cx - 7.2} 97 Z" fill="#E3D9F0"/>
      <ellipse cx="${cx}" cy="98.8" rx="5.7" ry="${eyeRy - 0.8}" fill="url(#irisGrad-${uid})"/>
      <circle cx="${cx}" cy="99" r="2.7" fill="#200E36"/>
      <ellipse cx="${cx}" cy="102.8" rx="3.4" ry="1.6" fill="#EBC9E2" opacity="0.8"/>
      <circle cx="${cx - 2.3}" cy="95.4" r="2.2" fill="#FFF"/>
      <circle cx="${cx + 2.4}" cy="101" r="1.1" fill="#FFF"/>
      <path d="M${cx - 8} ${95 - (isMale ? 0.5 : 1.5)} Q${cx} ${89 - (isMale ? 0 : 1.8)} ${cx + 8} ${95 - (isMale ? 0.5 : 1.5)}"
            stroke="#24113D" stroke-width="${isMale ? 2.4 : 3.1}" fill="none" stroke-linecap="round"/>
      ${
        !isMale
          ? `<path d="M${isRight ? cx + 7.5 : cx - 7.5} 94 L${isRight ? cx + 10.5 : cx - 10.5} 91" stroke="#24113D" stroke-width="2" stroke-linecap="round"/>`
          : ''
      }
    </g>
  `;

  let eyes = '';
  let mouth = '';
  if (expression === 'wink') {
    eyes = `
      ${renderAnimeEye(94, false)}
      <path d="M118 99 Q126 91 134 99" stroke="#24113D" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M86 85 Q94 81 102 85 M118 85 Q126 81 134 85" stroke="${hair.color}" stroke-width="2.2" stroke-linecap="round" fill="none"/>
    `;
    mouth = `<path d="M103 116 Q110 124 118 116 Z" fill="#F29EB5" stroke="#7A3E59" stroke-width="2" stroke-linejoin="round"/>`;
  } else if (expression === 'curious') {
    eyes = `
      ${renderAnimeEye(94, false)}
      ${renderAnimeEye(126, true)}
      <path d="M85 85 Q94 80 103 84 M117 83 Q126 78 135 84" stroke="${hair.color}" stroke-width="2.3" stroke-linecap="round" fill="none"/>
    `;
    mouth = `<ellipse cx="110" cy="117" rx="3.6" ry="3.2" fill="#B56582"/>`;
  } else if (expression === 'calm') {
    eyes = `
      ${renderAnimeEye(94, false)}
      ${renderAnimeEye(126, true)}
      <path d="M86 86 L102 86 M118 86 L134 86" stroke="${hair.color}" stroke-width="2.2" stroke-linecap="round"/>
    `;
    mouth = `<path d="M103 117 Q110 120.5 117 117" stroke="#7A3E59" stroke-width="2.3" stroke-linecap="round" fill="none"/>`;
  } else if (expression === 'determined') {
    eyes = `
      ${renderAnimeEye(94, false)}
      ${renderAnimeEye(126, true)}
      <polygon points="94,94 95.5,97.5 99,98.5 95.5,99.5 94,103 92.5,99.5 89,98.5 92.5,97.5" fill="#D6B66C"/>
      <polygon points="126,94 127.5,97.5 131,98.5 127.5,99.5 126,103 124.5,99.5 121,98.5 124.5,97.5" fill="#D6B66C"/>
      <path d="M85 83 L103 88 M135 83 L117 88" stroke="${hair.color}" stroke-width="2.6" stroke-linecap="round"/>
    `;
    mouth = `<path d="M102 117 Q110 122 119 115" stroke="#7A3E59" stroke-width="2.4" stroke-linecap="round" fill="none"/>`;
  } else {
    eyes = `
      ${renderAnimeEye(94, false)}
      ${renderAnimeEye(126, true)}
      <path d="M86 85 Q94 81 102 85 M118 85 Q126 81 134 85" stroke="${hair.color}" stroke-width="2.2" stroke-linecap="round" fill="none"/>
    `;
    mouth = `<path d="M102 116 Q110 123 118 116" stroke="#7A3E59" stroke-width="2.4" stroke-linecap="round" fill="none"/>`;
  }

  // --- Full Fantasy RPG Outfit Details (Tunic/Coat, Belt, Potion Vial, Boots) ---
  let outfitDetails = '';
  if (outfit.id === 'royal_coat') {
    outfitDetails = `
      <path d="M${110 - shoulderW + 6} 145 L110 182 L${110 + shoulderW - 6} 145 Z" fill="#FAF1F8" stroke="#D6B66C" stroke-width="2.5"/>
      <circle cx="110" cy="166" r="8" fill="#49A9A1" stroke="#D6B66C" stroke-width="2.5"/>
      <path d="M86 156 L82 248 M134 156 L138 248" stroke="#D6B66C" stroke-width="2.5" stroke-dasharray="7 4"/>
      <rect x="${110 - hipW + 2}" y="200" width="${(hipW - 2) * 2}" height="9" rx="4" fill="#D6B66C" stroke="#24113D" stroke-width="1.4"/>
    `;
  } else if (outfit.id === 'alchemist_tunic') {
    outfitDetails = `
      <path d="M92 142 L110 168 L128 142 Z" fill="#F2E8D5" stroke="#C87D55" stroke-width="2.2"/>
      <rect x="${110 - hipW + 2}" y="198" width="${(hipW - 2) * 2}" height="10" rx="4" fill="#C87D55" stroke="#24113D" stroke-width="1.5"/>
      <rect x="103" y="196" width="14" height="14" rx="3" fill="#D6B66C" stroke="#24113D" stroke-width="1.4"/>
      <rect x="85" y="196" width="9" height="15" rx="4" fill="#A4D9D1" stroke="#24113D" stroke-width="1.3"/>
      <rect x="126" y="196" width="9" height="15" rx="4" fill="#D6C5F0" stroke="#24113D" stroke-width="1.3"/>
    `;
  } else if (outfit.id === 'scholar_vest') {
    outfitDetails = `
      <polygon points="92,142 110,184 128,142" fill="#FAF1F8" stroke="#D6B66C" stroke-width="1.8"/>
      <path d="M106 154 L110 176 L114 154 Z" fill="#C18EBE" stroke="#24113D" stroke-width="1.2"/>
      <circle cx="110" cy="152" r="4.5" fill="#D6B66C" stroke="#24113D" stroke-width="1.2"/>
      <rect x="${110 - hipW + 3}" y="202" width="${(hipW - 3) * 2}" height="7" rx="3" fill="#D6B66C"/>
    `;
  } else {
    outfitDetails = `
      <path d="M88 144 L110 176 L132 144 Z" fill="#FAF1F8" stroke="${outfit.trim}" stroke-width="2.6"/>
      <circle cx="110" cy="162" r="6.5" fill="${outfit.trim}" stroke="#24113D" stroke-width="1.5"/>
      <rect x="${110 - hipW + 2}" y="198" width="${(hipW - 2) * 2}" height="9" rx="4" fill="${outfit.trim}" stroke="#24113D" stroke-width="1.4"/>
      <path d="M110 175 L110 248" stroke="${outfit.trim}" stroke-width="2.2" opacity="0.82"/>
    `;
  }

  // --- Accessories ---
  let accLayer = '';
  if (accessory === 'beret') {
    accLayer = `
      <path d="M68 56 C78 26 142 26 154 54 C130 46 92 49 68 56 Z" fill="#593477" stroke="#D6B66C" stroke-width="2.2"/>
      <circle cx="110" cy="30" r="4.2" fill="#D6B66C"/>
      <circle cx="134" cy="45" r="3.8" fill="#C18EBE"/>
    `;
  } else if (accessory === 'glasses') {
    accLayer = `
      <circle cx="94" cy="98" r="12" fill="rgba(255,255,255,0.18)" stroke="#D6B66C" stroke-width="2.5"/>
      <circle cx="126" cy="98" r="12" fill="rgba(255,255,255,0.18)" stroke="#D6B66C" stroke-width="2.5"/>
      <line x1="106" y1="98" x2="114" y2="98" stroke="#D6B66C" stroke-width="2.5"/>
    `;
  } else if (accessory === 'wizard_hat') {
    accLayer = `
      <ellipse cx="110" cy="52" rx="58" ry="11" fill="#30265E" stroke="#D6B66C" stroke-width="2.2"/>
      <path d="M77 50 L106 5 Q113 1 121 15 L143 50 Z" fill="#49285F" stroke="#D6B66C" stroke-width="2.2"/>
      <path d="M82 46 Q110 52 138 46" stroke="#D6B66C" stroke-width="5.5" fill="none"/>
      <polygon points="110,21 112,27 118,27 113,30 115,36 110,32 105,36 107,30 102,27 108,27" fill="#D6B66C"/>
    `;
  } else if (accessory === 'monocle') {
    accLayer = `
      <circle cx="126" cy="98" r="12" fill="rgba(164,217,209,0.22)" stroke="#D6B66C" stroke-width="2.6"/>
      <path d="M138 100 Q146 122 138 152" stroke="#D6B66C" stroke-width="1.6" stroke-dasharray="3 2" fill="none"/>
      <rect x="132" y="198" width="16" height="20" rx="5" fill="#49A9A1" stroke="#D6B66C" stroke-width="2"/>
    `;
  } else if (accessory === 'mortar_pin') {
    accLayer = `
      <g class="floating-pin" transform="translate(168, 82)">
        <circle cx="0" cy="0" r="18" fill="rgba(214,182,108,0.28)"/>
        <path d="M-11 -2 Q-10 11 0 11 Q10 11 11 -2 Z" fill="#9673C8" stroke="#D6B66C" stroke-width="2"/>
        <line x1="4" y1="-12" x2="-3" y2="1" stroke="#F2E8D5" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="-13" cy="-10" r="2.2" fill="#D6B66C"/>
      </g>
    `;
  }

  return `
    <svg viewBox="${viewBox}" class="${animClass}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Karakter Apprentice">
      <defs>
        <linearGradient id="hairGrad-${uid}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${hair.highlight}"/>
          <stop offset="35%" stop-color="${hair.color}"/>
          <stop offset="100%" stop-color="${hair.color}"/>
        </linearGradient>
        <linearGradient id="irisGrad-${uid}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#29143D"/>
          <stop offset="50%" stop-color="#6E44A5"/>
          <stop offset="100%" stop-color="#D6A6E8"/>
        </linearGradient>
        <linearGradient id="outfitGrad-${uid}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${outfit.accent}"/>
          <stop offset="35%" stop-color="${outfit.primary}"/>
          <stop offset="100%" stop-color="#24113D"/>
        </linearGradient>
      </defs>

      <!-- Ground Shadow -->
      <ellipse cx="110" cy="298" rx="46" ry="9" fill="rgba(33,19,47,0.34)"/>

      <g class="char-body-rig">
        ${backCloak}

        <!-- Legs & Fantasy Boots (animated stride when walking!) -->
        <g class="char-leg-left">
          <rect x="91" y="242" width="14" height="36" rx="6" fill="#2A1842" stroke="#24113D" stroke-width="1.8"/>
          <path d="M88 272 L107 272 L107 293 Q96 297 85 293 Z" fill="#49285F" stroke="#D6B66C" stroke-width="2"/>
        </g>
        <g class="char-leg-right">
          <rect x="115" y="242" width="14" height="36" rx="6" fill="#2A1842" stroke="#24113D" stroke-width="1.8"/>
          <path d="M113 272 L132 272 L135 293 Q124 297 113 293 Z" fill="#49285F" stroke="#D6B66C" stroke-width="2"/>
        </g>

        ${backHair}

        <!-- Torso & Coat/Tunic Skirt -->
        <path d="M${110 - shoulderW} 150 Q110 136 ${110 + shoulderW} 150 L${110 + hipW + 6} 248 Q110 256 ${110 - hipW - 6} 248 Z"
              fill="url(#outfitGrad-${uid})" stroke="#24113D" stroke-width="2.2"/>

        <!-- Sleeves & Hands -->
        <g class="char-arm-left">
          <path d="M${110 - shoulderW + 2} 152 Q${110 - shoulderW - 18} 182 ${110 - shoulderW - 10} 214 L${110 - shoulderW + 8} 212 Q${110 - shoulderW + 4} 186 ${110 - shoulderW + 10} 166 Z"
                fill="${outfit.accent}" stroke="#24113D" stroke-width="2"/>
          <circle cx="${110 - shoulderW - 1}" cy="218" r="7" fill="${skin.color}" stroke="${skin.shadow}" stroke-width="1.5"/>
        </g>
        <g class="char-arm-right">
          <path d="M${110 + shoulderW - 2} 152 Q${110 + shoulderW + 18} 182 ${110 + shoulderW + 10} 214 L${110 + shoulderW - 8} 212 Q${110 + shoulderW - 4} 186 ${110 + shoulderW - 10} 166 Z"
                fill="${outfit.accent}" stroke="#24113D" stroke-width="2"/>
          <circle cx="${110 + shoulderW + 1}" cy="218" r="7" fill="${skin.color}" stroke="${skin.shadow}" stroke-width="1.5"/>
        </g>

        ${outfitDetails}

        <!-- Head Group -->
        <g class="char-head-group">
          <rect x="102" y="126" width="16" height="20" rx="6" fill="${skin.shadow}"/>
          <ellipse cx="78" cy="100" rx="5.2" ry="7.6" fill="${skin.color}" stroke="${skin.shadow}" stroke-width="1.5"/>
          <ellipse cx="142" cy="100" rx="5.2" ry="7.6" fill="${skin.color}" stroke="${skin.shadow}" stroke-width="1.5"/>
          <path d="${jawPath}" fill="${skin.color}" stroke="${skin.shadow}" stroke-width="1.7"/>
          <!-- Delicate Anime Nose & Blush -->
          <path d="M109.5 104 L110.5 108" stroke="${skin.shadow}" stroke-width="1.8" stroke-linecap="round"/>
          <ellipse cx="88" cy="109" rx="6.2" ry="3.1" fill="#F094B5" opacity="${isMale ? '0.24' : '0.46'}"/>
          <ellipse cx="132" cy="109" rx="6.2" ry="3.1" fill="#F094B5" opacity="${isMale ? '0.24' : '0.46'}"/>
          ${eyes}
          ${mouth}
          ${sideLocks}
          ${bangs}
          ${accLayer}
        </g>
      </g>
    </svg>
  `;
}

export function renderOptionThumbnailSVG(category, itemId, currentAppearance) {
  const preview = { ...currentAppearance, [category]: itemId };
  if (category === 'outfit') {
    return renderAvatarSVG(preview, 'outfit-thumb', 'idle');
  }
  return renderAvatarSVG(preview, 'portrait', 'idle');
}
