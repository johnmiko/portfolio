import { describe, expect, it } from 'vitest';
import { projects } from './projects';
import { tabs, tabIndexForPath } from './tabs';
import { resumeProjects } from './resume';

describe('tabs', () => {
  it('starts with the Resume tab at the home path', () => {
    expect(tabs[0]).toEqual({ label: 'Resume', path: '/' });
  });

  it('has a unique path for every tab', () => {
    const paths = tabs.map((t) => t.path);
    expect(new Set(paths).size).toBe(paths.length);
  });

  it('maps URL paths to the right tab index', () => {
    expect(tabIndexForPath('/')).toBe(0);
    expect(tabIndexForPath('/hardscapes')).toBe(tabs.findIndex((t) => t.path === '/hardscapes'));
    expect(tabIndexForPath('/hardscapes/')).toBe(tabs.findIndex((t) => t.path === '/hardscapes'));
    expect(tabIndexForPath('/does-not-exist')).toBe(0);
  });
});

describe('project data', () => {
  it('uses https for every external link and embed', () => {
    for (const p of projects) {
      for (const l of p.links) expect(l.href).toMatch(/^https:\/\//);
      if (p.embedUrl) expect(p.embedUrl).toMatch(/^https:\/\//);
    }
  });

  it('explains why a demo is offline', () => {
    for (const p of projects.filter((p) => p.status === 'offline')) {
      expect(p.statusNote, p.slug).toBeTruthy();
    }
  });

  it('only links resume projects to tabs that exist', () => {
    const paths = new Set(tabs.map((t) => t.path));
    for (const p of resumeProjects) {
      if (p.tab) expect(paths.has(p.tab), `${p.name} -> ${p.tab}`).toBe(true);
    }
  });
});
