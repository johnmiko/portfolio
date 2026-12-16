"""Score a saved sample of OpenDota matches with the original Python code (dota_back) so the
TypeScript port in src/dota/ can be checked against it.

Run from the portfolio folder with the dota_back virtualenv:
    ..\\dota\\dota_back\\.venv\\Scripts\\python.exe scripts\\dota_parity\\generate_fixture.py <matches.json> <teams.json>

<matches.json> is an OpenDota explorer response for DEFAULT_QUERY's matches with the
radiant_gold_adv, teamfights and objectives columns; <teams.json> is the /api/teams response.
Writes src/dota/__fixtures__/sample.json.gz with the compact match rows the browser fetches
(fight and aegis numbers computed the way the SQL in src/dota/opendota.ts does), the teams,
the frozen "now", and the Python results for every match.
"""
from __future__ import annotations

import gzip
import json
import logging
import sys
from datetime import datetime, timezone
from pathlib import Path
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[2]
DOTA_BACK = ROOT.parent / "dota" / "dota_back"
sys.path.insert(0, str(DOTA_BACK))

import pandas as pd  # noqa: E402

import dota.calcs as calcs  # noqa: E402
from dota.calculate_scores import calculate_statistics_scores, calculate_subjective_weighted_scores  # noqa: E402
from dota.get_and_score_func import clean_df_and_fill_nas  # noqa: E402

logger = logging.getLogger(__name__)
OUT = ROOT / "src" / "dota" / "__fixtures__" / "sample.json.gz"

AEGIS_TYPES = ("CHAT_MESSAGE_AEGIS_STOLEN", "CHAT_MESSAGE_DENIED_AEGIS")


def compact_row(row: dict) -> dict:
    """The row as the browser's SQL returns it (see MATCHES_SQL in src/dota/opendota.ts)."""
    fights = row.get("teamfights")
    objectives = row.get("objectives") or []
    out = {k: row[k] for k in (
        "match_id", "start_time", "duration", "radiant_win", "radiant_score", "dire_score",
        "radiant_team_id", "dire_team_id", "series_id", "series_type",
        "barracks_status_radiant", "barracks_status_dire", "radiant_gold_adv", "name")}
    out["no_teamfights"] = fights is None
    out["first_fight_start"] = min((f["start"] for f in fights), default=None) if fights else None
    out["fight_secs"] = sum(f["end"] - f["start"] for f in fights) if fights else None
    out["teamfight_count"] = len(fights) if fights else 0
    out["aegis_steals"] = sum(1 for o in objectives if o.get("type") in AEGIS_TYPES)
    return out


def main(matches_path: str, teams_path: str) -> None:
    rows = json.loads(Path(matches_path).read_text(encoding="utf-8"))["rows"]
    teams = json.loads(Path(teams_path).read_text(encoding="utf-8"))
    now_ts = max(r["start_time"] for r in rows) + 3 * 3600
    # dota_back compares UTC match times with naive datetime.now(); on its server that was UTC.
    frozen_now = datetime.fromtimestamp(now_ts, tz=timezone.utc).replace(tzinfo=None)

    class FrozenDatetime(datetime):
        @classmethod
        def now(cls, tz=None):
            return frozen_now

    class TeamsResponse:
        status_code = 200

        def json(self):
            return teams

    with patch.object(calcs, "datetime", FrozenDatetime), \
            patch("dota.api.requests.get", return_value=TeamsResponse()):
        df = clean_df_and_fill_nas(pd.DataFrame(rows))
        df = calcs.calculate_all_game_statistics(df)
        df = calculate_statistics_scores(df)
        df = calculate_subjective_weighted_scores(df)

    def num(v):
        return None if pd.isna(v) else float(v)

    expected = {}
    for _, r in df.iterrows():
        expected[str(r["match_id"])] = {
            "title": r["title"],
            "tournament": r["tournament"],
            "radiant_team_name": r["radiant_team_name"],
            "dire_team_name": r["dire_team_name"],
            "game_num": int(r["game_num"]),
            "duration_min": num(r["duration_min"]),
            "days_ago": int(r["days_ago"]),
            "min_in_lead": int(r["min_in_lead"]),
            "swing": int(r["swing"]),
            "lead_is_small": num(r["lead_is_small"]),
            "lead_is_small_score": num(r["lead_is_small_score"]),
            "min_in_lead_score": num(r["min_in_lead_score"]),
            "swing_score": num(r["swing_score"]),
            "barracks_comeback_score": num(r["barracks_comeback_score"]),
            "days_ago_score": num(r["days_ago_score"]),
            "good_team_playing_score": num(r["good_team_playing_score"]),
            "aegis_steals_score": num(r["aegis_steals_score"]),
            "interesting_score": num(r["interesting_score"]),
            "final_score": num(r["final_score"]),
        }

    team_cols = ["team_id", "name", "rating", "match_id"]
    data = {
        "now": now_ts,
        "teams": [{k: t.get(k) for k in team_cols} for t in teams],
        "matches": [compact_row(r) for r in rows],
        "expected": expected,
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    with gzip.open(OUT, "wt", encoding="utf-8") as f:
        json.dump(data, f, separators=(",", ":"))
    logger.info("wrote %s: %d matches, %d bytes", OUT.name, len(rows), OUT.stat().st_size)


if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO, format="%(message)s")
    main(sys.argv[1], sys.argv[2])
