// EUPHARIA Application Router & Bootstrap
import { store } from './state/store.js';
import { renderLandingScreen } from './screens/LandingScreen.js?v=20261206d';
import { renderAccessScreen } from './screens/AccessScreen.js?v=20261206c';
import { renderCharacterScreen } from './screens/CharacterScreen.js?v=20261206c';
import { renderOpeningIntroScreen } from './screens/OpeningIntroScreen.js?v=20261206c';
import { renderMainHubScreen } from './screens/MainHubScreen.js?v=20261206c';
import { renderWorldMapScreen } from './screens/WorldMapScreen.js?v=20261206c';
import { renderWorldLobbyScreen } from './screens/WorldLobbyScreen.js?v=20261206c';
import { renderLevel1Screen } from './screens/Level1Screen.js?v=20261206c';
import { renderLevel2Screen } from './screens/Level2Screen.js?v=20261206c';
import { renderLevelResultScreen } from './screens/LevelResultScreen.js?v=20261206c';
import { renderCompletionScreen } from './screens/CompletionScreen.js?v=20261206c';

const appRoot = document.getElementById('app');
let currentCleanup = null;

function renderCurrentRoute() {
  if (typeof currentCleanup === 'function') {
    currentCleanup();
    currentCleanup = null;
  }

  const route = store.route;
  const params = store.routeParams || {};

  switch (route) {
    case 'landing':
      currentCleanup = renderLandingScreen(appRoot, params);
      break;
    case 'access':
      currentCleanup = renderAccessScreen(appRoot, params);
      break;
    case 'character':
      currentCleanup = renderCharacterScreen(appRoot, params);
      break;
    case 'intro':
      currentCleanup = renderOpeningIntroScreen(appRoot, params);
      break;
    case 'hub':
      currentCleanup = renderMainHubScreen(appRoot, params);
      break;
    case 'world-map':
      currentCleanup = renderWorldMapScreen(appRoot, params);
      break;
    case 'world-lobby':
      currentCleanup = renderWorldLobbyScreen(appRoot, params);
      break;
    case 'level-1':
      currentCleanup = renderLevel1Screen(appRoot, params);
      break;
    case 'level-2':
      currentCleanup = renderLevel2Screen(appRoot, params);
      break;
    case 'result':
      currentCleanup = renderLevelResultScreen(appRoot, params);
      break;
    case 'completion':
      currentCleanup = renderCompletionScreen(appRoot, params);
      break;
    default:
      currentCleanup = renderLandingScreen(appRoot, params);
      break;
  }
}

store.subscribe(renderCurrentRoute);
renderCurrentRoute();
