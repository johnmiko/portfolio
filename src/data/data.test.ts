import { describe, expect, it } from 'vitest';
import { projects } from './projects';
import { testerSignUpUrl } from './android';
import { tabs, tabIndexForPath } from './tabs';
import { resumeProjects } from './resume';

describe('tabs', () => {
  it('starts with the About tab at the home path', () => {
    expect(tabs[0]).toEqual({ label: 'About', path: '/' });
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
  it('uses https for every external link, and https or a local path for embeds', () => {
    for (const p of projects) {
      for (const l of p.links) expect(l.href).toMatch(/^https:\/\//);
      // Either another https site or a file served from this site's public/ folder.
      if (p.embedUrl) expect(p.embedUrl).toMatch(/^(https:\/\/|\/[^/])/);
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

describe('embedded builds on this site', () => {
  it('every local embed has its files in public/', async () => {
    const { existsSync } = await import('node:fs');
    const { resolve } = await import('node:path');
    for (const p of projects.filter((p) => p.embedUrl?.startsWith('/'))) {
      expect(existsSync(resolve(__dirname, '../../public', p.embedUrl!.slice(1))), p.slug).toBe(true);
    }
  });
});

describe('Android apps', () => {
  it('offers an .apk for Hardscapes and Cribbage', () => {
    const withApp = projects.filter((p) => p.android);
    expect(withApp.map((p) => p.slug)).toEqual(['hardscapes', 'cribbage']);
    for (const p of withApp) expect(p.android!.apkUrl).toMatch(/^https:\/\/.+\.apk$/);
  });

  it('signs testers up by email until Google Play has an opt-in page', () => {
    const url = new URL(testerSignUpUrl('Hardscapes', { apkUrl: 'x' }));
    expect(url.protocol).toBe('mailto:');
    expect(url.searchParams.get('subject')).toBe('Google Play tester: Hardscapes');
    expect(url.searchParams.get('body')).toContain('Google account email');
    const playTestUrl = 'https://play.google.com/apps/testing/a.b';
    expect(testerSignUpUrl('Hardscapes', { apkUrl: 'x', playTestUrl })).toBe(playTestUrl);
  });
});
