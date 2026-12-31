import { common } from './common';
import { contact } from './contact';
import { graduation } from './graduation';
import { home } from './home';
import { howItWorks } from './how-it-works';
import { learn } from './learn';
import { library } from './library';
import { mission } from './mission';
import { otherOptions } from './other-options';
import { privacy } from './privacy';
import { safety } from './safety';
import { socialConnection } from './social-connection';
import { startACommunity } from './start-a-community';
import { terms } from './terms';

export default {
  ...common,
  pages: {
    home,
    'start-a-community': startACommunity,
    mission,
    learn,
    'how-it-works': howItWorks,
    contact,
    'legal/privacy': privacy,
    'legal/terms': terms,
    'resources/graduation': graduation,
    'resources/library': library,
    'resources/other-options': otherOptions,
    'resources/safety': safety,
    'resources/social-connection': socialConnection,
  },
};
