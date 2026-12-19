// About page content (the full version of the resume). Edit this file to update the About tab;
// no component changes needed.

export interface Job {
  title: string;
  company: string;
  dates: string;
  bullets: string[];
  /** Link to a recommendation letter, if there is one. */
  letter?: string;
}

export interface ResumeProject {
  name: string;
  dates: string;
  bullets: string[];
  /** Route of a portfolio tab for this project, if it has one. */
  tab?: string;
  /** External link (live site, store page, repo). */
  link?: string;
}

export const contact = {
  name: 'John (Mickey) Miko',
  title: 'Senior Test Engineer',
  email: 'johnmiko4@gmail.com',
  linkedin: 'https://linkedin.com/in/mickey-miko',
  github: 'https://github.com/johnmiko',
};

/** Short introduction at the top of the About page. */
export const summary = [
  'Senior Test Engineer with a software and mechatronics background and experience in test automation, backend and frontend development. Cut integration bug discovery from 1 week to 1 day and reduced client onboarding workload by 30%.',
];

export const skills = {
  Languages: ['Python', 'JavaScript', 'Java', 'C#', 'SQL', 'PHP', 'Kotlin', 'Matlab'],
  Tools: ['Claude Code', 'Codex', 'AWS', 'Microsoft Azure', 'Google Cloud', 'Selenium', 'Jira', 'GitHub', 'GitLab', 'Confluence'],
  Specialties: ['Test automation', 'Quality Assurance', 'CI/CD', 'Data Analysis'],
};

export const experience: Job[] = [
  {
    title: 'Senior Test Engineer',
    company: 'SMART Technologies',
    dates: '2025 – 2026 (1 year)',
    bullets: [
      'Led testing for a smartboard mini project, ensuring all critical bugs were resolved by the release date. This was achieved by automating hardware and software tests using Python',
      'Partially automated interoperability tests for Smartboards using Python to quickly iterate over laptop types',
    ],
  },
  {
    title: 'Test Automation Engineer',
    company: 'SmartD',
    dates: '2023 – 2024 (1.5 years)',
    bullets: [
      'Executed detailed automated tests on VFD motor controllers using Python; identified key issues leading to failures and presented findings directly addressing three major causes of product crashes',
      'Coordinated with diverse teams through Jira to articulate daily progress on testing initiatives; facilitated retrospective meetings that found critical issues resulting in major software enhancements',
      'Achieved significant improvement in product reliability, reducing time to find integration bugs from 1 week to 1 day',
    ],
    letter: 'https://1drv.ms/b/s!AiDcJnEs3ELA7vpoIUyy0Vk4LJKOrg?e=HnnexT',
  },
  {
    title: 'Full-stack Engineer',
    company: 'Lone Wolf Technologies',
    dates: '2021 – 2022 (1 year)',
    bullets: [
      'Designed comprehensive application features across front-end frameworks while implementing back-end services; reduced workload of onboarding new clients by 30%',
      'Earned recognition within the organization for swiftly addressing system anomalies; analyzed root causes of recurring problems resulting in a streamlined troubleshooting process saving an average of two hours per incident',
    ],
  },
  {
    title: 'Quantitative Analyst',
    company: 'Miko Software',
    dates: '2019 – 2022 (3 years)',
    bullets: [
      'Engineered advanced trade identification systems to analyze stock market metrics; resulted in an average yearly return of 14%',
      'Taught myself stock chart patterns, options trading strategies and quantitative analysis to perform this role',
    ],
  },
  {
    title: 'Full-stack Engineer',
    company: 'R3mote.io',
    dates: '2019 – 2020 (1 year)',
    bullets: [
      'Developed automated testing protocols for frontend and backend components, integrating these processes into CI/CD pipelines; this initiative elevated code quality and reliability, leading to a 25% decrease in application downtime',
    ],
  },
  {
    title: 'Mechanical Engineer',
    company: 'Probe',
    dates: '2016 – 2019 (3 years)',
    bullets: [
      'Designed oil field tools, reduced product development time by 35% by automating repetitive tasks',
      'Improved product reliability by finding and implementing proper mechanical engineering standards such as O-ring and spring design calculators',
    ],
  },
  {
    title: 'Software Engineer - Internship',
    company: 'ABB',
    dates: '2014 – 2015 (1 year)',
    bullets: [
      'Created a unit-testing framework for an electromagnetic solver, reducing bug testing time from 3 days to 1 hour',
    ],
  },
];

export const resumeProjects: ResumeProject[] = [
  {
    name: 'Hardscapes App',
    dates: '2026',
    bullets: ['Built a crossword anagram game with dynamic level generation using the entire English lexicon with difficulty increasing indefinitely'],
    tab: '/hardscapes',
  },
  {
    name: 'Cribbage App',
    dates: '2026',
    bullets: ['Built a cribbage webapp with a stronger opponent than what is currently available in cribbage apps. Built with Python, TypeScript, and machine learning'],
    tab: '/cribbage',
  },
  {
    name: 'Super Normal Doctor’s Office',
    dates: '2024',
    bullets: ['Built a video game using Godot 4, an action-adventure game where player must navigate a very unusual hospital to eventually reach Dr. Super Normal for treatment'],
    tab: '/doctors-office',
  },
  {
    name: 'Netflix Closed Caption Remover',
    dates: '2024',
    bullets: ['Chrome extension to remove closed captions from Netflix subtitles. Removes text such as [inaudible dialogue]'],
    link: 'https://chromewebstore.google.com/detail/netflix-closed-caption-re/famphdjfjheikfgncaelgkpfpphmdmii',
  },
  {
    name: 'LinkedIn Job Finder',
    dates: '2021 – 2024',
    bullets: ['Web scraper built with Python and Selenium to find, parse, match, and rate LinkedIn jobs, making it easier to find better matching jobs'],
    tab: '/more',
  },
  {
    name: 'Dota Game Finder',
    dates: '2023',
    bullets: ['Python code to find interesting Dota games to watch. Includes calls to 3rd party API, scheduled GitHub Actions, and data analysis using Pandas'],
    tab: '/dota',
  },
  {
    name: 'Walking Support for Disabled Child',
    dates: '2019',
    bullets: ['Designed, prototyped, and built a custom suspension device to help a developmentally delayed child learn to walk'],
  },
  {
    name: 'Seizure Prediction in Mice',
    dates: '2018',
    bullets: ['Used machine learning to analyze seizure data of mice brain slices to correctly predict a seizure occurring 2 seconds in advance 86% of the time; Awarded continuing research award'],
  },
  {
    name: 'Exercise Device for Bilateral Amputee',
    dates: '2017',
    bullets: ['Built and modified a custom tricycle for an above knee bilateral amputee to exercise'],
  },
  {
    name: 'Hockey Betting Algorithm',
    dates: '2017 – 2019',
    bullets: ['Conducted rigorous evaluation of hockey player and team statistics using Python. Developed an algorithm able to better predict hockey odds for games where one team was highly favoured to win. Betting only on these games yielded a profit of 8% over 2019 season'],
  },
  {
    name: 'Autonomous Robots',
    dates: '2015 – 2016',
    bullets: [
      'Autonomous Robot Club: Built an autonomous ground vehicle capable of piloting complex mazes using camera, lidar and GPS. Used Matlab and machine learning to align the camera and lidar data for use in conjunction for navigation',
      '4th year design project: Directed the design project for an autonomous underwater vehicle with a diverse team of 12 engineers; Successfully advanced robot from prototype phase to version 1, allowing for testing in real world conditions',
    ],
  },
];

export const education = {
  degree: 'B.Sc. in Mechatronics Engineering',
  school: 'University of Calgary',
  dates: '2011 – 2016',
};
