// Scores professional Dota 2 matches by how interesting they are to watch.
// A TypeScript port of dota_back (dota/calcs.py, dota/calculate_scores.py) that runs in the
// browser. scoring.test.ts checks it against the Python results on a saved sample of matches.

/** One match as returned by MATCHES_SQL (see opendota.ts). */
export interface RawMatch {
  match_id: number;
  start_time: number;
  duration: number;
  radiant_win: boolean | null;
  radiant_score: number;
  dire_score: number;
  radiant_team_id: number | null;
  dire_team_id: number | null;
  series_id: number | null;
  series_type: number | null;
  barracks_status_radiant: number | null;
  barracks_status_dire: number | null;
  /** Radiant's gold lead at each minute. */
  radiant_gold_adv: number[] | null;
  /** League name. */
  name: string | null;
  no_teamfights: boolean;
  first_fight_start: number | null;
  fight_secs: number | null;
  teamfight_count: number;
  aegis_steals: number;
}

/** One team from OpenDota's /api/teams, which lists teams by rating. */
export interface Team {
  team_id: number;
  name: string | null;
  rating: number;
  match_id: number | null;
}

export interface ScoredMatch {
  matchId: string;
  title: string;
  tournament: string;
  radiantTeam: string;
  direTeam: string;
  gameNum: number;
  startTime: number;
  durationMin: number;
  /** Whole days from now to the match (negative, rounded down). */
  daysAgo: number;
  minInLead: number;
  swing: number;
  leadIsSmall: number;
  scores: {
    leadIsSmall: number;
    minInLead: number;
    swing: number;
    barracksComeback: number;
    daysAgo: number | null;
    goodTeamPlaying: number;
    aegisSteals: number;
    interesting: number;
  };
  /** 0–100: how worth watching the match is. */
  finalScore: number;
}

/** Teams whose games always count as top-tier (constants.TEAMS_I_LIKE). */
export const TEAMS_I_LIKE = ['Team Liquid', 'Team Spirit', 'Tundra Esports', 'Team Falcons'];

const DAY_MS = 86_400_000;
const UNKNOWN = '???';

/** numpy's round: scale, round half to even, scale back. */
export function npRound(x: number, decimals = 0): number {
  const f = 10 ** decimals;
  const y = x * f;
  let r = Math.round(y);
  if (Math.abs(y % 1) === 0.5) r = 2 * Math.round(y / 2);
  return r / f;
}

/** scipy interp1d between two points, as dota/score.linear_map uses it. */
function interp(x: number, l: number, h: number, nl: number, nh: number): number {
  const slope = (nh - nl) / (h - l);
  return slope * (x - l) + nl;
}

/** linear_map: maps x when l <= x <= h; returns undefined outside that range. */
function linearMap(x: number, l: number, h: number, nl: number, nh: number): number | undefined {
  return x >= l && x <= h ? interp(x, l, h, nl, nh) : undefined;
}

/** Minutes the winner had been ahead at the end of the game (calc_min_in_lead). */
export function minutesInLead(adv: number[], radiantWin: boolean | null): number {
  const sign = adv.map(Math.sign);
  const changes: number[] = [];
  for (let i = 1; i < sign.length; i++) changes.push(sign[i] !== sign[i - 1] ? 1 : 0);
  changes.reverse();
  const idx = changes.indexOf(1);
  if (idx >= 0) return idx;
  const last = adv[adv.length - 1];
  const winningEntireGame = (radiantWin === true && last > 0) || (radiantWin === false && last < 0);
  return winningEntireGame ? changes.length : 0;
}

/** Largest gold lead thrown away within 10 minutes, after minute 10 (calc_max_gold_swing). */
export function maxGoldSwing(adv: number[]): number {
  let maxSwing = 0;
  for (let j = 10; j < adv.length - 1; j++) {
    const indicesLeft = adv.length - j;
    const window = indicesLeft < 11 ? indicesLeft : 11;
    const val = adv[j];
    if (Math.abs(val) < 5000) continue;
    const next = adv.slice(j + 1, j + window);
    let swing: number;
    if (val > 0) {
      let minVal = Math.min(...next);
      if (minVal < 0) minVal = 0;
      swing = val - minVal;
    } else {
      let maxVal = Math.max(...next);
      if (maxVal > 0) maxVal = 0;
      swing = val - maxVal;
    }
    if (Math.abs(swing) > maxSwing) maxSwing = Math.abs(swing);
  }
  return maxSwing;
}

/** Share of the game (after minute 5) with a gold lead under 5,000 (calc_gold_lead_is_small). */
export function leadIsSmall(adv: number[]): number {
  const start = adv.length < 5 ? adv.length : 5;
  const small = adv.slice(start).filter((v) => Math.abs(v) < 5000).length;
  return small / adv.length;
}

function tournamentName(league: string | null): string {
  return (league ?? '').split('presented')[0].split('powered')[0].trim();
}

/** Team names and their position in OpenDota's rating list (get_team_names_and_ranks). */
function teamLookup(teams: Team[]): Map<number, { name: string | null; rank: number }> {
  const byId = new Map<number, { name: string | null; rank: number }>();
  teams.forEach((t, i) => {
    // Teams that no longer exist have no match_id.
    if (t.match_id === null || t.match_id === undefined) return;
    if (!byId.has(t.team_id)) byId.set(t.team_id, { name: t.name, rank: i + 1 });
  });
  return byId;
}

/** Game number within the series among the fetched matches (calc_game_num: rank 'min'). */
function gameNumbers(matches: RawMatch[]): Map<number, number> {
  const bySeries = new Map<number, number[]>();
  for (const m of matches) {
    if (m.series_id === null || m.series_id === undefined) continue;
    const list = bySeries.get(m.series_id) ?? [];
    list.push(m.start_time);
    bySeries.set(m.series_id, list);
  }
  const nums = new Map<number, number>();
  for (const m of matches) {
    if (m.series_id === null || m.series_id === undefined) continue;
    const times = bySeries.get(m.series_id)!;
    nums.set(m.match_id, 1 + times.filter((t) => t < m.start_time).length);
  }
  return nums;
}

function goodTeamScore(radiantRank: number | null, direRank: number | null): number {
  const ranks = [radiantRank, direRank].filter((r): r is number => r !== null);
  if (!ranks.length) return 0;
  const mx = Math.max(...ranks);
  const mn = Math.min(...ranks);
  if (mx < 6) return 1;
  if (mx < 14) return 0.75;
  if (mn < 6) return 0.75;
  if (mn < 14) return 0.5;
  return 0;
}

/** Scores every match and sorts them, most interesting first. */
export function scoreMatches(matches: RawMatch[], teams: Team[], nowMs = Date.now()): ScoredMatch[] {
  const lookup = teamLookup(teams);
  const gameNum = gameNumbers(matches);
  const liked = TEAMS_I_LIKE.map((t) => t.toLowerCase());

  const scored = matches
    .filter((m) => !(m.name ?? '').includes('Division II'))
    .map((m): ScoredMatch => {
      const radiant = m.radiant_team_id !== null ? lookup.get(m.radiant_team_id) : undefined;
      const dire = m.dire_team_id !== null ? lookup.get(m.dire_team_id) : undefined;
      const radiantTeam = radiant?.name ?? UNKNOWN;
      const direTeam = dire?.name ?? UNKNOWN;
      const tournament = tournamentName(m.name);
      const num = gameNum.get(m.match_id) ?? -1;
      const title = `${radiantTeam} vs ${direTeam} game ${num} ${tournament}`;
      const daysAgo = Math.floor((m.start_time * 1000 - nowMs) / DAY_MS);

      // Gold-lead statistics
      let minInLead = 100;
      let swing = 0;
      let small = 0;
      const adv = m.radiant_gold_adv;
      if (adv && adv.length) {
        minInLead = minutesInLead(adv, m.radiant_win);
        swing = maxGoldSwing(adv);
        small = npRound(leadIsSmall(adv), 2);
      }

      // Individual scores, 0–1 (calculate_statistics_scores)
      const daysAgoScore = linearMap(daysAgo, -100, 0, 0, 1) ?? null;

      let minInLeadScore = linearMap(minInLead, 5, 10, 1, 0) ?? NaN;
      if (minInLead > 10) minInLeadScore = 0;
      if (minInLead < 5) minInLeadScore = 1;

      const smallForScore = small === 1 ? 0 : small;
      let leadIsSmallScore = linearMap(smallForScore, 0.5, 1, 0, 1) ?? NaN;
      if (smallForScore < 0.5) leadIsSmallScore = 0;

      let swingScore = linearMap(swing, 7000, 12000, 0, 1) ?? NaN;
      if (swing < 7000) swingScore = 0;
      if (swing > 12000) swingScore = 1;

      const radiantBarracks = m.barracks_status_radiant ?? NaN;
      const direBarracks = m.barracks_status_dire ?? NaN;
      const winnerBarracks = m.radiant_win === true ? radiantBarracks : direBarracks;
      const barracksLost = 63 - winnerBarracks;
      const barracksDif = m.radiant_win === true ? radiantBarracks - direBarracks : direBarracks - radiantBarracks;
      let barracksScore = linearMap(barracksDif, -36, 63, 0.8, 0) ?? NaN;
      if (barracksDif < -36) barracksScore = 1;
      if (barracksLost === 63) barracksScore = 1; // won through mega creeps

      let goodTeam = goodTeamScore(radiant?.rank ?? null, dire?.rank ?? null);
      if (liked.some((t) => title.toLowerCase().includes(t))) goodTeam = 1;

      const aegis = m.aegis_steals > 0 ? 1 : 0;

      const parts = [
        npRound(leadIsSmallScore, 2),
        npRound(minInLeadScore, 2),
        npRound(swingScore, 2),
        npRound(barracksScore, 2),
      ];
      const valid = parts.filter((p) => !Number.isNaN(p));
      const interesting = valid.length ? Math.max(...valid) : NaN;

      // Weighted total (calculate_subjective_weighted_scores); a missing part counts as 0.
      const weighted = [
        [interesting, 3],
        [daysAgoScore ?? NaN, 1],
        [goodTeam, 1],
        [aegis, 0.1],
      ].reduce((sum, [v, w]) => (Number.isNaN(v) ? sum : sum + v * w), 0);
      let finalScore = npRound((weighted / 5.1) * 100, 0);
      if (radiantTeam === UNKNOWN || direTeam === UNKNOWN) finalScore /= 2;

      return {
        matchId: String(m.match_id),
        title,
        tournament,
        radiantTeam,
        direTeam,
        gameNum: num,
        startTime: m.start_time,
        durationMin: npRound(m.duration / 60, 0),
        daysAgo,
        minInLead,
        swing,
        leadIsSmall: small,
        scores: {
          leadIsSmall: parts[0],
          minInLead: parts[1],
          swing: parts[2],
          barracksComeback: parts[3],
          daysAgo: daysAgoScore,
          goodTeamPlaying: goodTeam,
          aegisSteals: aegis,
          interesting,
        },
        finalScore,
      };
    });

  // Highest score first; ties keep the newest match first.
  return scored
    .map((s, i) => [s, i] as const)
    .sort((a, b) => b[0].finalScore - a[0].finalScore || a[1] - b[1])
    .map(([s]) => s);
}
