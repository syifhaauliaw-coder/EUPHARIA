// SCR-05: Akademi Pusat Eupharia — Dunia Fantasi Interaktif Penuh (TANPA Grid Kotak Dashboard!)
import { store } from '../state/store.js';
import { sound } from '../state/sound.js';
import { renderTopHud, bindTopHudEvents } from '../components/TopHud.js';
import { mountTopDownExplorer } from '../components/TopDownExplorer.js';
import { openModal } from '../components/OverlayModals.js';

export function renderMainHubScreen(container) {
  const s = store.state;
  const lv1Done = s?.progress?.levels?.['1']?.status === 'completed';
  const lv2Done = s?.progress?.levels?.['2']?.status === 'completed';
  const bothDone = lv1Done && lv2Done;

  sound.startAmbient('hub');

  container.innerHTML = `
    <div class="screen-hub-world">
      ${renderTopHud({ activeRoute: 'hub' })}
      <div id="hub-world-host" class="world-host-fill"></div>
    </div>
  `;

  bindTopHudEvents(container);

  const objective = !lv1Done
    ? 'Masuki Gerbang Peta Dunia menuju Kerajaan Apothecaria (Level 1)'
    : !lv2Done
    ? 'Jalur emas Alchemora menyala! Masuki Gerbang Peta Dunia (Level 2)'
    : 'Dua cahaya kerajaan telah pulih! Kunjungi Podium Pharmacrystal atau Ruang Busana';

  const cleanup = mountTopDownExplorer(container.querySelector('#hub-world-host'), {
    theme: 'apothecaria',
    bgImage: './assets/images/hub_academy.jpg',
    title: 'Halaman Akademi Farmasi Eupharia',
    questObjective: objective,
    startPos: { x: 50, y: 76 },
    restored: bothDone,
    hotspots: [
      {
        id: 'portal_worldmap',
        label: 'Gerbang Peta Dunia',
        icon: '🗺️',
        kind: 'door',
        x: 50,
        y: 44,
        active: true,
        actionLabel: 'Buka Peta Lima Kerajaan',
        onInteract: () => {
          if (lv1Done && !lv2Done && !s.progress.world2TransitionSeen) {
            store.navigate('world-map', { transitionToAlchemora: true });
          } else {
            store.navigate('world-map');
          }
        },
      },
      {
        id: 'quest_hall',
        label: 'Papan Misi',
        icon: '📜',
        kind: 'object',
        x: 22,
        y: 56,
        active: !bothDone,
        actionLabel: 'Lihat Papan Misi',
        onInteract: () => openModal('quest-board'),
      },
      {
        id: 'codex_tower',
        label: 'Menara Kodeks',
        icon: '📖',
        kind: 'object',
        x: 78,
        y: 52,
        active: false,
        actionLabel: 'Buka Perpustakaan Kodeks',
        onInteract: () => openModal('codex'),
      },
      {
        id: 'wardrobe_room',
        label: 'Balai Karakter',
        icon: '👑',
        kind: 'object',
        x: 28,
        y: 78,
        active: (s?.player?.coins || 0) >= 50,
        actionLabel: 'Buka Koleksi Karakter',
        onInteract: () => openModal('profile'),
      },
      {
        id: 'crystal_stage',
        label: bothDone ? 'Podium Pharmacrystal' : 'Teater Film Pembuka',
        icon: bothDone ? '💎' : '🎬',
        kind: 'object',
        x: 74,
        y: 78,
        active: bothDone,
        actionLabel: bothDone ? 'Lihat Ringkasan Petualangan' : 'Putar Ulang Film Pembuka',
        onInteract: () => {
          if (bothDone) store.navigate('completion');
          else store.navigate('intro', { replay: true });
        },
      },
    ],
  });

  return () => cleanup();
}
