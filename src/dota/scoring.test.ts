import { readFileSync } from 'fs';
import { gunzipSync } from 'zlib';
import { join } from 'path';
import { describe, expect, it } from 'vitest';
import { leadIsSmall, maxGoldSwing, minutesInLead, npRound, scoreMatches } from './scoring';
import type { RawMatch, Team } from './scoring';

interface Fixture {
  now: number;
  teams: Team[];
  matches: RawMatch[];
  expected: Record<string, Record<string, number | string | null>>;
}

// 1,000 real matches scored by the original Python code (scripts/dota_parity/generate_fixture.py).
const fx: Fixture = JSON.parse(gunzipSync(readFileSync(join(__dirname, '__fixtures__', 'sample.json.gz'))).toString('utf8'));

describe('scoring matches the Python dota_back results', () => {
  const scored = scoreMatches(fx.matches, fx.teams, fx.now * 1000);
  const byId = new Map(scored.map((s) => [s.matchId, s]));

  it('scores every match', () => {
    expect(scored).toHaveLength(Object.keys(fx.expected).length);
  });

  it('gives the same titles, statistics and scores for every match', () => {
    for (const [id, e] of Object.entries(fx.expected)) {
      const s = byId.get(id)!;
      const got = {
        title: s.title,
        tournament: s.tournament,
        radiant_team_name: s.radiantTeam,
        dire_team_name: s.direTeam,
        game_num: s.gameNum,
        duration_min: s.durationMin,
        days_ago: s.daysAgo,
        min_in_lead: s.minInLead,
        swing: s.swing,
        lead_is_small: s.leadIsSmall,
        lead_is_small_score: s.scores.leadIsSmall,
        min_in_lead_score: s.scores.minInLead,
        swing_score: s.scores.swing,
        barracks_comeback_score: s.scores.barracksComeback,
        days_ago_score: s.scores.daysAgo,
        good_team_playing_score: s.scores.goodTeamPlaying,
        aegis_steals_score: s.scores.aegisSteals,
        interesting_score: s.scores.interesting,
        final_score: s.finalScore,
      };
      expect(got, `match ${id}`).toEqual(e);
    }
  });

  it('sorts by final score, highest first', () => {
    const scores = scored.map((s) => s.finalScore);
    expect(scores).toEqual([...scores].sort((a, b) => b - a));
  });
});

describe('gold-lead statistics', () => {
  it('minutes the winner was ahead at the end', () => {
    // Results checked against dota_back's calc_min_in_lead.
    expect(minutesInLead([0, 100, -200, 300, 400, 500], true)).toBe(2);
    expect(minutesInLead([0, -100, -200], false)).toBe(1);
    // No change of lead at all: winning the whole game counts every minute.
    expect(minutesInLead([100, 200, 300], true)).toBe(2);
    expect(minutesInLead([100, 200, 300], false)).toBe(0);
  });

  it('largest lead thrown away within 10 minutes, ignoring the first 10', () => {
    // Results checked against dota_back's calc_max_gold_swing.
    const adv = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 9000, 6000, -2000, 1000];
    expect(maxGoldSwing(adv)).toBe(9000);
    expect(maxGoldSwing([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -8000, -1000, -500])).toBe(7500);
    expect(maxGoldSwing([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4000, 0])).toBe(0);
  });

  it('share of the game with a small lead', () => {
    expect(leadIsSmall([0, 0, 0, 0, 0, 100, 6000, 200, 9000, 0])).toBe(0.3);
  });

  it('rounds like numpy', () => {
    expect(npRound(0.125, 2)).toBe(0.12);
    expect(npRound(2.5)).toBe(2);
    expect(npRound(3.5)).toBe(4);
    expect(npRound(44.5)).toBe(44);
  });
});
