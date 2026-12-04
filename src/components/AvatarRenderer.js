// Modular Layered SVG Avatar Renderer (PRD Section 5.1 & 5.4)
import { findCatalogItem } from '../data/catalog.js';

export function renderAvatarSVG(appearance, mode = 'full') {
  const gender = appearance?.gender || 'feminine';
  const skin = findCatalogItem('skinTone', appearance?.skinTone) || { color: '#FDE7D6', shadow: '#EAC2A8' };
  const hairColor = findCatalogItem('hairColor', appearance?.hairColor) || { color: '#6E4534', highlight: '#9B6850' };
  const outfit = findCatalogItem('outfit', appearance?.outfit) || {
    primary: '#593477',
    trim: '#D6B66C',
    accent: '#9673C8',
  };
  const hairStyle = appearance?.hairStyle || 'long';
  const expression = appearance?.expression || 'smile';
  const accessory = appearance?.accessory || 'none';

  const viewBox = mode === 'portrait' ? '32 16 136 136' : '0 0 200 245';
  const shoulderW = gender === 'masculine' ? 54 : gender === 'neutral' ? 48 : 44;
  const jawRx = gender === 'masculine' ? 30 : 28;

  // Back Hair Layer
  let backHair = '';
  if (hairStyle === 'long') {
    backHair = `
      <path d="M58 84 Q50 148 56 184 Q74 196 100 192 Q126 196 144 184 Q150 148 142 84 Z" fill="${hairColor.color}" />
      <path d="M64 115 Q68 158 76 180" stroke="${hairColor.highlight}" stroke-width="4" stroke-linecap="round" fill="none" opacity="0.45"/>
      <path d="M136 115 Q132 158 124 180" stroke="${hairColor.highlight}" stroke-width="4" stroke-linecap="round" fill="none" opacity="0.45"/>
    `;
  } else if (hairStyle === 'wavy') {
    backHair = `
      <path d="M58 82 Q44 112 56 136 Q46 154 64 162 L136 162 Q154 154 144 136 Q156 112 142 82 Z" fill="${hairColor.color}" />
    `;
  } else if (hairStyle === 'bob') {
    backHair = `
      <path d="M62 84 Q56 122 68 136 L132 136 Q144 122 138 84 Z" fill="${hairColor.color}" />
    `;
  } else if (hairStyle === 'ponytail') {
    backHair = `
      <path d="M114 48 Q156 46 160 112 Q162 152 140 168 Q134 138 134 94 Q132 68 112 62 Z" fill="${hairColor.color}" />
      <path d="M142 74 Q152 112 145 144" stroke="${hairColor.highlight}" stroke-width="3.5" fill="none" opacity="0.5"/>
      <path d="M114 48 L128 38 L134 54 Z" fill="#C18EBE" stroke="#593477" stroke-width="1.5"/>
      <circle cx="122" cy="52" r="6" fill="#D6B66C" stroke="#593477" stroke-width="1.5"/>
    `;
  } else if (hairStyle === 'braided') {
    backHair = `
      <path d="M60 88 Q52 128 64 150 L136 150 Q148 128 140 88 Z" fill="${hairColor.color}" />
      <circle cx="64" cy="144" r="9" fill="${hairColor.color}"/>
      <circle cx="136" cy="144" r="9" fill="${hairColor.color}"/>
    `;
  } else {
    // messy
    backHair = `
      <path d="M60 80 L50 104 L62 112 L56 126 L74 128 L126 128 L144 126 L138 112 L150 104 L140 80 Z" fill="${hairColor.color}" />
    `;
  }

  // Front Hair Layer
  let frontHair = '';
  if (hairStyle === 'braided') {
    frontHair = `
      <path d="M62 84 C62 42 138 42 138 84 C128 68 114 64 100 66 C86 64 72 68 62 84 Z" fill="${hairColor.color}" />
      <path d="M66 64 Q100 44 134 64" stroke="${hairColor.highlight}" stroke-width="7" stroke-dasharray="9 6" stroke-linecap="round" fill="none"/>
      <circle cx="100" cy="54" r="4.5" fill="#D6B66C"/>
      <circle cx="80" cy="59" r="3.2" fill="#D6B66C"/>
      <circle cx="120" cy="59" r="3.2" fill="#D6B66C"/>
    `;
  } else if (hairStyle === 'messy') {
    frontHair = `
      <path d="M60 84 C58 44 142 44 140 84 L130 68 L122 86 L108 66 L96 88 L86 66 L72 86 Z" fill="${hairColor.color}" />
      <path d="M74 58 Q100 48 126 58" stroke="${hairColor.highlight}" stroke-width="3" fill="none" opacity="0.55"/>
    `;
  } else if (hairStyle === 'bob') {
    frontHair = `
      <path d="M62 86 C60 44 140 44 138 86 C128 74 116 74 100 74 C84 74 72 74 62 86 Z" fill="${hairColor.color}" />
      <path d="M74 62 Q100 54 126 62" stroke="${hairColor.highlight}" stroke-width="3.5" stroke-linecap="round" fill="none" opacity="0.55"/>
    `;
  } else {
    frontHair = `
      <path d="M62 86 C60 44 140 44 138 86 C126 70 112 72 100 80 C88 72 74 70 62 86 Z" fill="${hairColor.color}" />
      <path d="M75 60 Q100 50 125 60" stroke="${hairColor.highlight}" stroke-width="3.5" stroke-linecap="round" fill="none" opacity="0.55"/>
    `;
  }

  // Eyes & Expression Layer
  let eyes = '';
  let mouth = '';
  const eyeColor = '#49285F';

  if (expression === 'wink') {
    eyes = `
      <ellipse cx="84" cy="96" rx="5.5" ry="6.5" fill="${eyeColor}" />
      <circle cx="82" cy="93.5" r="2.2" fill="#FFF" />
      <circle cx="86" cy="98" r="1.1" fill="#D6C5F0" />
      <path d="M109 96 Q116 90 123 96" stroke="${eyeColor}" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M77 86 Q84 82 91 86" stroke="${hairColor.color}" stroke-width="2.2" stroke-linecap="round" fill="none"/>
      <path d="M109 86 Q116 82 123 86" stroke="${hairColor.color}" stroke-width="2.2" stroke-linecap="round" fill="none"/>
    `;
    mouth = `<path d="M92 112 Q100 120 109 112" stroke="#7A3E59" stroke-width="2.5" stroke-linecap="round" fill="#F3A6B8"/>`;
  } else if (expression === 'curious') {
    eyes = `
      <ellipse cx="84" cy="96" rx="5.8" ry="6.8" fill="${eyeColor}" />
      <circle cx="82" cy="93.5" r="2.2" fill="#FFF" />
      <ellipse cx="116" cy="96" rx="5.8" ry="6.8" fill="${eyeColor}" />
      <circle cx="114" cy="93.5" r="2.2" fill="#FFF" />
      <path d="M76 86 Q84 81 92 85" stroke="${hairColor.color}" stroke-width="2.3" stroke-linecap="round" fill="none"/>
      <path d="M108 84 Q116 80 124 85" stroke="${hairColor.color}" stroke-width="2.3" stroke-linecap="round" fill="none"/>
    `;
    mouth = `<ellipse cx="100" cy="114" rx="4" ry="3.2" fill="#A95C78" />`;
  } else if (expression === 'calm') {
    eyes = `
      <ellipse cx="84" cy="97" rx="5.5" ry="5.4" fill="${eyeColor}" />
      <circle cx="82" cy="95" r="2" fill="#FFF" />
      <ellipse cx="116" cy="97" rx="5.5" ry="5.4" fill="${eyeColor}" />
      <circle cx="114" cy="95" r="2" fill="#FFF" />
      <path d="M76 87 L91 87" stroke="${hairColor.color}" stroke-width="2.3" stroke-linecap="round"/>
      <path d="M109 87 L124 87" stroke="${hairColor.color}" stroke-width="2.3" stroke-linecap="round"/>
    `;
    mouth = `<path d="M93 113 Q100 117 107 113" stroke="#7A3E59" stroke-width="2.4" stroke-linecap="round" fill="none"/>`;
  } else if (expression === 'determined') {
    eyes = `
      <ellipse cx="84" cy="96" rx="5.8" ry="6.2" fill="${eyeColor}" />
      <polygon points="84,91 85.5,95 89,96 85.5,97 84,101 82.5,97 79,96 82.5,95" fill="#D6B66C"/>
      <ellipse cx="116" cy="96" rx="5.8" ry="6.2" fill="${eyeColor}" />
      <polygon points="116,91 117.5,95 121,96 117.5,97 116,101 114.5,97 111,96 114.5,95" fill="#D6B66C"/>
      <path d="M76 84 L92 88" stroke="${hairColor.color}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M124 84 L108 88" stroke="${hairColor.color}" stroke-width="2.6" stroke-linecap="round"/>
    `;
    mouth = `<path d="M91 113 Q100 119 109 112" stroke="#7A3E59" stroke-width="2.5" stroke-linecap="round" fill="none"/>`;
  } else {
    // smile
    eyes = `
      <ellipse cx="84" cy="96" rx="5.6" ry="6.6" fill="${eyeColor}" />
      <circle cx="82" cy="93.5" r="2.2" fill="#FFF" />
      <circle cx="86" cy="98" r="1.1" fill="#D6C5F0" />
      <ellipse cx="116" cy="96" rx="5.6" ry="6.6" fill="${eyeColor}" />
      <circle cx="114" cy="93.5" r="2.2" fill="#FFF" />
      <circle cx="118" cy="98" r="1.1" fill="#D6C5F0" />
      <path d="M77 86 Q84 82 91 86" stroke="${hairColor.color}" stroke-width="2.2" stroke-linecap="round" fill="none"/>
      <path d="M109 86 Q116 82 123 86" stroke="${hairColor.color}" stroke-width="2.2" stroke-linecap="round" fill="none"/>
    `;
    mouth = `<path d="M92 112 Q100 120 108 112" stroke="#7A3E59" stroke-width="2.5" stroke-linecap="round" fill="none"/>`;
  }

  // Outfit Layer
  let outfitExtra = '';
  if (outfit.id === 'royal_coat') {
    outfitExtra = `
      <path d="M${100 - shoulderW + 4} 142 L100 174 L${100 + shoulderW - 4} 142" fill="none" stroke="#D6B66C" stroke-width="4"/>
      <circle cx="100" cy="158" r="7" fill="#49A9A1" stroke="#D6B66C" stroke-width="2.5"/>
      <path d="M74 146 L74 224 M126 146 L126 224" stroke="#D6B66C" stroke-width="2.5" stroke-dasharray="6 4"/>
    `;
  } else if (outfit.id === 'alchemist_tunic') {
    outfitExtra = `
      <rect x="74" y="176" width="52" height="10" rx="4" fill="#C87D55" />
      <rect x="94" y="174" width="12" height="14" rx="2" fill="#D6B66C" />
      <circle cx="82" cy="182" r="4" fill="#A4D9D1" />
      <circle cx="118" cy="182" r="4" fill="#D6C5F0" />
    `;
  } else if (outfit.id === 'scholar_vest') {
    outfitExtra = `
      <polygon points="84,138 100,174 116,138" fill="#FAF1F8"/>
      <path d="M97 148 L100 166 L103 148 Z" fill="#C18EBE"/>
      <circle cx="100" cy="146" r="4" fill="#D6B66C"/>
    `;
  } else {
    // apprentice_robe
    outfitExtra = `
      <path d="M78 140 L100 168 L122 140" fill="none" stroke="${outfit.trim}" stroke-width="3.5"/>
      <circle cx="100" cy="156" r="5.5" fill="${outfit.trim}" />
      <path d="M100 166 L100 226" stroke="${outfit.trim}" stroke-width="2" opacity="0.75"/>
    `;
  }

  // Accessory Layer
  let accLayer = '';
  if (accessory === 'beret') {
    accLayer = `
      <path d="M58 64 Q82 32 134 44 Q150 52 138 66 Q102 58 58 64 Z" fill="#593477" stroke="#D6B66C" stroke-width="2"/>
      <circle cx="104" cy="40" r="4" fill="#D6B66C"/>
      <circle cx="122" cy="54" r="3.5" fill="#C18EBE"/>
    `;
  } else if (accessory === 'glasses') {
    accLayer = `
      <circle cx="84" cy="96" r="11" fill="rgba(255,255,255,0.2)" stroke="#D6B66C" stroke-width="2.5"/>
      <circle cx="116" cy="96" r="11" fill="rgba(255,255,255,0.2)" stroke="#D6B66C" stroke-width="2.5"/>
      <line x1="95" y1="96" x2="105" y2="96" stroke="#D6B66C" stroke-width="2.5"/>
    `;
  } else if (accessory === 'wizard_hat') {
    accLayer = `
      <ellipse cx="100" cy="60" rx="54" ry="11" fill="#30265E" stroke="#D6B66C" stroke-width="2"/>
      <path d="M68 58 L96 10 Q104 6 112 20 L132 58 Z" fill="#49285F" stroke="#D6B66C" stroke-width="2"/>
      <path d="M73 53 Q100 59 127 53" stroke="#D6B66C" stroke-width="5" fill="none"/>
      <polygon points="100,26 102,32 108,32 103,35 105,41 100,37 95,41 97,35 92,32 98,32" fill="#D6B66C"/>
    `;
  } else if (accessory === 'monocle') {
    accLayer = `
      <circle cx="116" cy="96" r="11.5" fill="rgba(164,217,209,0.25)" stroke="#D6B66C" stroke-width="2.6"/>
      <path d="M127 98 Q134 118 126 142" stroke="#D6B66C" stroke-width="1.6" stroke-dasharray="3 2" fill="none"/>
      <rect x="122" y="176" width="16" height="18" rx="5" fill="#49A9A1" stroke="#D6B66C" stroke-width="2"/>
      <path d="M126 176 Q130 168 134 176" stroke="#A4D9D1" stroke-width="2" fill="none"/>
    `;
  } else if (accessory === 'mortar_pin') {
    accLayer = `
      <g transform="translate(148, 86)">
        <circle cx="0" cy="0" r="17" fill="rgba(214,182,108,0.22)"/>
        <path d="M-11 -2 Q-10 11 0 11 Q10 11 11 -2 Z" fill="#9673C8" stroke="#D6B66C" stroke-width="2"/>
        <line x1="3" y1="-12" x2="-3" y2="1" stroke="#F2E8D5" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="-13" cy="-10" r="2.2" fill="#D6B66C"/>
        <circle cx="13" cy="8" r="2" fill="#EBC9E2"/>
      </g>
    `;
  }

  return `
    <svg viewBox="${viewBox}" class="avatar-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Apprentice Avatar">
      <defs>
        <radialGradient id="auraGrad" cx="50%" cy="45%" r="52%">
          <stop offset="0%" stop-color="#FAF1F8" stop-opacity="0.95"/>
          <stop offset="65%" stop-color="#D6C5F0" stop-opacity="0.55"/>
          <stop offset="100%" stop-color="#9673C8" stop-opacity="0.1"/>
        </radialGradient>
      </defs>

      <!-- Soft magical backdrop aura -->
      <circle cx="100" cy="112" r="82" fill="url(#auraGrad)" />
      <circle cx="38" cy="58" r="3" fill="#D6B66C" opacity="0.85"/>
      <circle cx="164" cy="48" r="2.5" fill="#D6B66C" opacity="0.8"/>
      <circle cx="160" cy="150" r="3" fill="#C18EBE" opacity="0.75"/>

      ${backHair}

      <!-- Body / Outfit -->
      <path d="M${100 - shoulderW} 228 L${100 - shoulderW + 8} 150 Q100 132 ${100 + shoulderW - 8} 150 L${100 + shoulderW} 228 Z"
            fill="${outfit.primary}" stroke="#24113D" stroke-width="2" />
      <!-- Sleeves -->
      <path d="M${100 - shoulderW + 8} 150 Q${100 - shoulderW - 14} 178 ${100 - shoulderW - 6} 204 L${100 - shoulderW + 10} 202"
            fill="${outfit.accent}" stroke="#24113D" stroke-width="1.8"/>
      <path d="M${100 + shoulderW - 8} 150 Q${100 + shoulderW + 14} 178 ${100 + shoulderW + 6} 204 L${100 + shoulderW - 10} 202"
            fill="${outfit.accent}" stroke="#24113D" stroke-width="1.8"/>
      ${outfitExtra}

      <!-- Neck -->
      <rect x="91" y="122" width="18" height="20" rx="7" fill="${skin.shadow}" />

      <!-- Ears -->
      <ellipse cx="${100 - jawRx - 2}" cy="98" rx="5.5" ry="7.5" fill="${skin.color}" stroke="${skin.shadow}" stroke-width="1.5"/>
      <ellipse cx="${100 + jawRx + 2}" cy="98" rx="5.5" ry="7.5" fill="${skin.color}" stroke="${skin.shadow}" stroke-width="1.5"/>

      <!-- Head / Face -->
      <ellipse cx="100" cy="94" rx="${jawRx}" ry="33" fill="${skin.color}" stroke="${skin.shadow}" stroke-width="1.8" />
      <!-- Soft anime blush -->
      <ellipse cx="78" cy="105" rx="6" ry="3.2" fill="#E998B4" opacity="0.45"/>
      <ellipse cx="122" cy="105" rx="6" ry="3.2" fill="#E998B4" opacity="0.45"/>

      ${eyes}
      ${mouth}
      ${frontHair}
      ${accLayer}
    </svg>
  `;
}
