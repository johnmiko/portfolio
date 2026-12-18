// Android versions of the games: where to download them and how to sign up as a Google Play tester.
import { contact } from './resume';

export interface AndroidApp {
  /** The installable .apk file. */
  apkUrl: string;
  /** Google Play's opt-in page. Leave out until a closed test is running; until then sign-up is by email. */
  playTestUrl?: string;
}

/** The .apk files are attached to this GitHub release; replace them there to ship an update. */
export const apkUrl = (file: string) =>
  `https://github.com/johnmiko/portfolio/releases/download/android-apps/${file}`;

/** Where "Become a tester" goes: Google Play once a closed test exists, otherwise a pre-written email. */
export function testerSignUpUrl(appName: string, app: AndroidApp): string {
  if (app.playTestUrl) return app.playTestUrl;
  const subject = `Google Play tester: ${appName}`;
  const body = `Hi Mickey,\n\nI'd like to help test ${appName} on Google Play.\n\nThe Google account email I use on my Android phone: `;
  return `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
