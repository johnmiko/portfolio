import { projects } from './projects';

export interface TabDef {
  label: string;
  path: string;
}

// Order of tabs in the header. About is the default (home) tab.
export const tabs: TabDef[] = [
  { label: 'About', path: '/' },
  ...projects.map((p) => ({ label: p.tabLabel, path: `/${p.slug}` })),
  { label: 'More', path: '/more' },
];

/** Index of the tab matching a URL path, or 0 (About) when nothing matches. */
export const tabIndexForPath = (pathname: string): number => {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const i = tabs.findIndex((t) => t.path === clean);
  return i === -1 ? 0 : i;
};
