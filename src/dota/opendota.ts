// Fetches recent professional matches and the team list from the free OpenDota API.
// The SQL does the heavy lifting (team-fight and aegis totals) on OpenDota's side, so the
// browser downloads about 150 KB instead of 25 MB of raw fight data.
import { scoreMatches } from './scoring';
import type { RawMatch, ScoredMatch, Team } from './scoring';

const OPENDOTA = 'https://api.opendota.com/api';

/** The newest 1,000 tier-1 matches (dota/api.py DEFAULT_QUERY, slimmed down). */
export const MATCHES_SQL = `SELECT matches.match_id, matches.start_time, matches.duration, matches.radiant_win,
  matches.radiant_score, matches.dire_score, matches.radiant_team_id, matches.dire_team_id,
  matches.series_id, matches.series_type, matches.barracks_status_radiant, matches.barracks_status_dire,
  matches.radiant_gold_adv,
  matches.teamfights IS NULL AS no_teamfights,
  (SELECT min((tf->>'start')::int) FROM unnest(matches.teamfights) tf) AS first_fight_start,
  (SELECT sum((tf->>'end')::int - (tf->>'start')::int) FROM unnest(matches.teamfights) tf) AS fight_secs,
  (SELECT count(*) FROM unnest(matches.teamfights) tf) AS teamfight_count,
  (SELECT count(*) FROM unnest(matches.objectives) o
     WHERE o->>'type' IN ('CHAT_MESSAGE_AEGIS_STOLEN', 'CHAT_MESSAGE_DENIED_AEGIS')) AS aegis_steals,
  leagues.name
FROM matches JOIN leagues USING(leagueid)
WHERE leagues.name NOT LIKE '%Division II%' AND leagues.tier IN ('professional', 'premium')
ORDER BY matches.start_time DESC
LIMIT 1000`;

async function getJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  const res = await fetch(url, { signal });
  if (res.status === 429) throw new Error('OpenDota is rate-limiting requests right now. Try again in a minute.');
  if (!res.ok) throw new Error(`OpenDota returned ${res.status} ${res.statusText}`);
  return res.json() as Promise<T>;
}

/** Postgres bigints arrive as strings; make the number columns numbers. */
function normalize(row: Record<string, unknown>): RawMatch {
  const n = (v: unknown) => (v === null || v === undefined ? null : Number(v));
  return {
    ...(row as unknown as RawMatch),
    match_id: Number(row.match_id),
    start_time: Number(row.start_time),
    duration: Number(row.duration),
    radiant_team_id: n(row.radiant_team_id),
    dire_team_id: n(row.dire_team_id),
    series_id: n(row.series_id),
    first_fight_start: n(row.first_fight_start),
    fight_secs: n(row.fight_secs),
    teamfight_count: Number(row.teamfight_count ?? 0),
    aegis_steals: Number(row.aegis_steals ?? 0),
  };
}

export async function findInterestingMatches(signal?: AbortSignal): Promise<ScoredMatch[]> {
  const [explorer, teams] = await Promise.all([
    getJson<{ rows?: Record<string, unknown>[]; err?: string }>(
      `${OPENDOTA}/explorer?sql=${encodeURIComponent(MATCHES_SQL)}`,
      signal,
    ),
    getJson<Team[]>(`${OPENDOTA}/teams`, signal),
  ]);
  if (explorer.err || !explorer.rows) throw new Error(`OpenDota query failed: ${explorer.err ?? 'no rows'}`);
  return scoreMatches(explorer.rows.map(normalize), teams);
}
