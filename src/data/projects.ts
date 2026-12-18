// Project tabs. Each entry becomes a tab at /<slug>. Edit here to change project pages.
import { apkUrl, type AndroidApp } from './android';

export type ProjectStatus = 'live' | 'offline' | 'in-progress';

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  slug: string;
  /** Short name shown on the tab. */
  tabLabel: string;
  name: string;
  tagline: string;
  status: ProjectStatus;
  /** Shown next to the status chip, e.g. why a demo is offline. */
  statusNote?: string;
  /** Paragraphs describing the project. */
  about: string[];
  /** Interesting problems solved / technical highlights. */
  highlights: string[];
  tech: string[];
  links: ProjectLink[];
  /** URL of a live demo to embed: https, or a path on this site (public/). */
  embedUrl?: string;
  /** A demo built into this site, shown below the details. */
  demo?: 'dota-finder';
  /** Smallest height, in px, the embedded app needs on a laptop or wider screen. */
  embedMinHeight?: number;
  /** Set when there is an Android version to download. */
  android?: AndroidApp;
}

export const projects: Project[] = [
  {
    slug: 'hardscapes',
    tabLabel: 'Hardscapes',
    name: 'Hardscapes',
    tagline: 'A crossword anagram word game with over 10,000 automatically generated levels.',
    status: 'live',
    about: [
      'Each level gives you a handful of letters and a crossword grid to fill with every word you can make from them. Levels are generated from the whole English lexicon, and difficulty increases as you progress.',
    ],
    highlights: [
      'Ranks words by real-world frequency using the Google Books n-gram corpus (1800s–2019), then cross-checks them against the 12-Dicts word list to filter out misspellings and junk.',
      'Supports both American and British/Canadian spellings, and filters out Roman numerals and excessive proper nouns.',
      'Generates over 10,000 main levels; puzzles that share more than 80% of their words with another level are moved to a bonus pool so the main game stays fresh.',
      'One codebase runs on web and Android, with progress stored on the device so the game works without a backend.',
    ],
    tech: ['TypeScript', 'React Native', 'Expo', 'Python', 'FastAPI', 'Jest', 'Vercel'],
    links: [{ label: 'Play full screen', href: 'https://hardscapesweb.vercel.app/' }],
    embedUrl: 'https://hardscapesweb.vercel.app/',
    // The level-complete screen needs about 715 px to show the Next Level button without scrolling.
    embedMinHeight: 720,
    android: { apkUrl: apkUrl('hardscapes.apk') },
  },
  {
    slug: 'cribbage',
    tabLabel: 'Cribbage',
    name: 'Cribbage App',
    tagline: 'A cribbage game with a stronger computer opponent than existing cribbage apps.',
    status: 'live',
    about: [
      'Existing cribbage AI opponents make suboptimal moves, don’t account correctly for probabilities, and have poor pegging strategies. This project builds a stronger one: a game engine, a machine-learning pipeline that trains AI players and benchmarks them against each other, and a web and Android app to play them.',
    ],
    highlights: [
      'Game engine follows the American Cribbage Congress rules, with a separate scoring class for each scoring condition (fifteens, runs, flushes and so on).',
      'Generates training data from simulated games, trains discard models, and benchmarks each new model against baseline players over hundreds of games.',
      'Moved from classifying the single best discard to ranking every option, after finding nearly half of hands have a best-vs-second-best gap under half a point.',
      'The Expert opponent pegs with a reinforcement-learning (PPO) policy network, run directly in the browser.',
      'Ported the Python engine and server to TypeScript with Claude Code so the game runs with no backend; parity tests replay games recorded from the Python version to prove both give identical results.',
    ],
    tech: ['Python', 'Machine learning', 'TypeScript', 'React', 'Tailwind CSS', 'Vitest', 'Capacitor', 'Vercel'],
    links: [
      { label: 'Play full screen', href: 'https://hardcrib.vercel.app/' },
      { label: 'Game engine', href: 'https://github.com/johnmiko/crib_engine' },
      { label: 'AI trainer', href: 'https://github.com/johnmiko/crib_ai_trainer2' },
    ],
    embedUrl: 'https://hardcrib.vercel.app/',
    // The game table needs about 722 px; below this the bottom of the hands is cut off.
    embedMinHeight: 740,
    android: { apkUrl: apkUrl('cribbage.apk') },
  },
  {
    slug: 'dota',
    tabLabel: 'Dota Finder',
    name: 'Dota Game Finder',
    tagline: 'Finds the most interesting recent professional Dota 2 matches to watch.',
    status: 'live',
    about: [
      'I like watching Dota, but not every game is interesting. This tool finds the ones worth watching by scoring recent professional matches on statistics like game length, how close the game was, and the size of the comeback.',
    ],
    highlights: [
      'Scores each match on how long the lead stayed small, how much gold was thrown away within 10 minutes, late lead changes and base-race comebacks, then weights in how recent the match is and how highly ranked the teams are.',
      'Originally a Python and Pandas backend with a database and scheduled GitHub Actions. Ported to TypeScript so it runs in the browser with no server; tests check it gives the same score as the Python version for 1,000 real matches.',
      'The OpenDota SQL query sums team fights and aegis steals on their side, cutting the download from 25 MB to about 150 KB.',
    ],
    tech: ['TypeScript', 'React', 'Python', 'Pandas', 'SQL', 'OpenDota API', 'Vitest'],
    links: [{ label: 'Source code', href: 'https://github.com/johnmiko/dota' }],
    demo: 'dota-finder',
  },
  {
    slug: 'doctors-office',
    tabLabel: 'Super Normal Doctor’s Office',
    name: 'Super Normal Doctor’s Office',
    tagline: 'In Development: An action-adventure game where you navigate a very unusual hospital to reach Dr. Super Normal for treatment.',
    status: 'in-progress',
    about: [
      'A 3D action-adventure game built in Godot 4. You start at reception and make your way, level by level, through a very unusual hospital to reach Dr. Super Normal.',
    ],
    highlights: [
      'A shared dialogue scene loads each conversation (receptionist, doctor) from its own JSON file, so new characters need no new dialogue code.',
      'One level only shows parts of the room depending on which way the player is looking.',
      'Levels are painted from a GridMap tile library of floors, walls, doorways and ceilings. A script generates the library, so new tiles are added in code rather than by hand in the editor.',
    ],
    tech: ['Godot 4', 'GDScript', '3D'],
    links: [
      { label: 'Play full screen', href: 'https://mickeymiko.vercel.app/games/doctors-office/index.html' },
      { label: 'Source code', href: 'https://github.com/johnmiko/super_normal_doctors_office' },
    ],
    // Godot web export of levels 0 (reception), 1 and 2 (exam room), served from public/games/doctors-office.
    embedUrl: '/games/doctors-office/index.html',
  },
];

export interface SmallProject {
  name: string;
  dates: string;
  description: string;
  tech: string[];
  link?: ProjectLink;
}

export const moreProjects: SmallProject[] = [
  {
    name: 'Netflix Closed Caption Remover',
    dates: '2024',
    description: 'Chrome extension that removes non-dialogue text such as [inaudible dialogue] from Netflix subtitles.',
    tech: ['JavaScript', 'Chrome extension'],
    link: { label: 'Chrome Web Store', href: 'https://chromewebstore.google.com/detail/netflix-closed-caption-re/famphdjfjheikfgncaelgkpfpphmdmii' },
  },
  {
    name: 'Job Auto Applier',
    dates: '2021 – 2024',
    description: 'LinkedIn crawler that finds and applies for jobs, filters out bad matches and answers application questions. Landed jobs at Lone Wolf and HiveStack.',
    tech: ['Python', 'Selenium'],
  },
  {
    name: 'Seizure Prediction in Mice',
    dates: '2018',
    description: 'Machine learning on brain-slice recordings to predict a seizure 2 seconds in advance 86% of the time. Awarded a continuing research award.',
    tech: ['Machine learning'],
  },
  {
    name: 'Hockey Betting Algorithm',
    dates: '2017 – 2019',
    description: 'Analysis of player and team statistics to better predict odds in games with a heavy favourite. Yielded an 8% profit over the 2019 season.',
    tech: ['Python', 'Data analysis'],
  },
  {
    name: 'Walking Support for Disabled Child',
    dates: '2019',
    description: 'Designed, prototyped and built a custom suspension device to help a developmentally delayed child learn to walk.',
    tech: ['Mechanical design', 'Prototyping'],
  },
  {
    name: 'Exercise Device for Bilateral Amputee',
    dates: '2017',
    description: 'Built and modified a custom tricycle so an above-knee bilateral amputee could exercise.',
    tech: ['Mechanical design', 'Fabrication'],
  },
  {
    name: 'Autonomous Robots',
    dates: '2015 – 2016',
    description: 'Maze-navigating ground vehicle using camera, lidar and GPS, and a 12-engineer autonomous underwater vehicle taken from prototype to version 1.',
    tech: ['Matlab', 'Machine learning', 'Robotics'],
  },
];
