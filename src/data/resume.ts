// Resume content. Edit this file to update the Resume tab; no component changes needed.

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
  description: string;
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

export const summary = [
  'Senior Test Engineer with a software and mechatronics background and experience in test automation, backend and frontend development. Cut integration bug discovery from 1 week to 1 day and reduced client onboarding workload by 30%.',
  'Software engineer with 6 years of experience across backend, frontend and test automation.',
];

export const skills = {
  Languages: ['Python', 'JavaScript', 'TypeScript', 'Java', 'C#', 'SQL', 'PHP', 'Kotlin', 'Matlab'],
  Tools: ['Claude Code', 'Codex', 'AWS', 'Microsoft Azure', 'Google Cloud', 'Selenium', 'Jira', 'GitHub', 'GitLab', 'Confluence'],
  Specialties: ['Test automation', 'Quality assurance', 'CI/CD', 'Data analysis'],
};

export const experience: Job[] = [
  {
    title: 'Senior Test Engineer',
    company: 'SMART Technologies',
    dates: '2025 – 2026',
    bullets: [
      'Led testing for a smartboard mini project, ensuring all critical bugs were resolved by the release date',
      'Automated interoperability tests and room control tests using Python',
    ],
  },
  {
    title: 'Test Automation Engineer',
    company: 'SmartD',
    dates: '2023 – 2024',
    bullets: [
      'Executed detailed automated tests on VFD motor controllers using Python; identified and presented the three major causes of product crashes',
      'Coordinated with diverse teams through Jira on daily testing progress; facilitated retrospectives that surfaced critical issues and drove major software enhancements',
      'Reduced time to find integration bugs from 1 week to 1 day',
    ],
    letter: 'https://1drv.ms/b/s!AiDcJnEs3ELA7vpoIUyy0Vk4LJKOrg?e=HnnexT',
  },
  {
    title: 'Backend Engineer',
    company: 'HiveStack',
    dates: '2022',
    bullets: [
      'Refactored the backend ad server to handle playing ads in any time zone and across daylight saving changes, reducing failed ad selection issues by 5%',
    ],
    letter: 'https://1drv.ms/b/s!AiDcJnEs3ELA741DnCup_JmOH5K-IQ?e=kiowqJ',
  },
  {
    title: 'Full-stack Engineer',
    company: 'Lone Wolf Technologies',
    dates: '2021 – 2022',
    bullets: [
      'Designed application features across front-end frameworks and back-end services; reduced the workload of onboarding new clients by 30%',
      'Analyzed root causes of recurring system anomalies, streamlining troubleshooting and saving an average of two hours per incident',
    ],
  },
  {
    title: 'Quantitative Analyst',
    company: 'Miko Software',
    dates: '2019 – 2022',
    bullets: [
      'Engineered trade identification systems to analyze stock market metrics, with an average yearly return of 14%',
      'Taught myself stock chart patterns, options trading strategies and quantitative analysis to perform this role',
    ],
  },
  {
    title: 'Full-stack Engineer',
    company: 'R3mote.io',
    dates: '2019 – 2020',
    bullets: [
      'Developed automated testing for frontend and backend components and integrated it into CI/CD pipelines, leading to a 25% decrease in application downtime',
    ],
  },
  {
    title: 'Mechanical Engineer',
    company: 'Probe',
    dates: '2016 – 2019',
    bullets: [
      'Designed oil field tools; reduced product development time by 35% by automating repetitive tasks',
      'Improved product reliability by applying proper mechanical engineering standards such as O-ring and spring design calculators',
    ],
  },
  {
    title: 'Software Engineer – Internship',
    company: 'ABB',
    dates: '2014 – 2015',
    bullets: [
      'Created a unit-testing framework for an electromagnetic solver, reducing bug testing time from 3 days to 1 hour',
    ],
  },
];

export const resumeProjects: ResumeProject[] = [
  {
    name: 'Hardscapes',
    dates: '2026',
    description: 'Crossword anagram game with dynamic level generation using the entire English lexicon, with difficulty increasing indefinitely.',
    tab: '/hardscapes',
  },
  {
    name: 'Cribbage App',
    dates: '2026',
    description: 'Cribbage web app with a stronger opponent than existing cribbage apps. Built with Python, TypeScript and machine learning.',
    tab: '/cribbage',
  },
  {
    name: 'Super Normal Doctor’s Office',
    dates: '2024',
    description: 'Action-adventure video game built in Godot 4: navigate a very unusual hospital to reach Dr. Super Normal for treatment.',
    tab: '/more',
  },
  {
    name: 'Netflix Closed Caption Remover',
    dates: '2024',
    description: 'Chrome extension that strips non-dialogue text such as [inaudible dialogue] from Netflix subtitles.',
    link: 'https://chromewebstore.google.com/detail/netflix-closed-caption-re/famphdjfjheikfgncaelgkpfpphmdmii',
  },
  {
    name: 'Job Auto Applier',
    dates: '2021 – 2024',
    description: 'LinkedIn crawler in Python and Selenium that finds and applies for jobs, filters bad matches and answers questions. Landed jobs at Lone Wolf and HiveStack.',
    tab: '/more',
  },
  {
    name: 'Dota Game Finder',
    dates: '2023',
    description: 'Finds interesting Dota games to watch using a 3rd party API, scheduled GitHub Actions and data analysis with Pandas.',
    tab: '/dota',
  },
  {
    name: 'Walking Support for Disabled Child',
    dates: '2019',
    description: 'Designed, prototyped and built a custom suspension device to help a developmentally delayed child learn to walk.',
  },
  {
    name: 'Seizure Prediction in Mice',
    dates: '2018',
    description: 'Machine learning on brain-slice data to predict a seizure 2 seconds in advance 86% of the time; awarded a continuing research award.',
  },
  {
    name: 'Exercise Device for Bilateral Amputee',
    dates: '2017',
    description: 'Built and modified a custom tricycle for an above-knee bilateral amputee to exercise.',
  },
  {
    name: 'Hockey Betting Algorithm',
    dates: '2017 – 2019',
    description: 'Python analysis of player and team statistics to better predict odds where one team was heavily favoured; yielded an 8% profit over the 2019 season.',
  },
  {
    name: 'Autonomous Robots',
    dates: '2015 – 2016',
    description: 'Built a maze-navigating ground vehicle using camera, lidar and GPS; directed a 12-engineer team taking an autonomous underwater vehicle from prototype to version 1.',
  },
];

export const education = {
  degree: 'B.Sc. in Mechatronics Engineering',
  school: 'University of Calgary',
  dates: '2011 – 2016',
};
