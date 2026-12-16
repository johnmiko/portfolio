import React, { useRef, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  FormControlLabel,
  Link,
  Paper,
  Stack,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { findInterestingMatches } from '../dota/opendota';
import type { ScoredMatch } from '../dota/scoring';

const PAGE = 25;
const SPOILERS_KEY = 'dota-finder-show-spoilers';
const MAX_ROWS = 100;

export function timeAgo(startTime: number, now = Date.now()): string {
  const hours = Math.round((now - startTime * 1000) / 3_600_000);
  if (hours < 24) return hours <= 0 ? 'just now' : `${hours} hour${hours === 1 ? '' : 's'} ago`;
  const days = Math.round(hours / 24);
  if (days < 7) return `${days} day${days === 1 ? '' : 's'} ago`;
  if (days < 30) {
    const weeks = Math.round(days / 7);
    return `${weeks} week${weeks === 1 ? '' : 's'} ago`;
  }
  const months = Math.round(days / 30);
  return `${months} month${months === 1 ? '' : 's'} ago`;
}

/** Why a match scored well, without giving away who won. */
function reasons(m: ScoredMatch): string[] {
  const r: string[] = [];
  if (m.scores.swing >= 0.5) r.push('big swing');
  if (m.scores.barracksComeback >= 0.5) r.push('base comeback');
  if (m.scores.leadIsSmall >= 0.5) r.push('close all game');
  if (m.scores.minInLead >= 0.5) r.push('late lead change');
  if (m.scores.goodTeamPlaying >= 0.75) r.push('top teams');
  if (m.scores.aegisSteals) r.push('aegis steal');
  return r;
}

const scoreColor = (s: number) => (s >= 75 ? 'success' : s >= 50 ? 'primary' : 'default');

const DotaFinder: React.FC = () => {
  const [matches, setMatches] = useState<ScoredMatch[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [shown, setShown] = useState(PAGE);
  const abortRef = useRef<AbortController | null>(null);
  // Game length and the reasons can hint at how a game went, so they stay hidden unless asked for.
  const [showSpoilers, setShowSpoilers] = useState(() => localStorage.getItem(SPOILERS_KEY) === '1');

  const toggleSpoilers = (on: boolean) => {
    setShowSpoilers(on);
    localStorage.setItem(SPOILERS_KEY, on ? '1' : '0');
  };

  const find = async () => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setLoading(true);
    setError(null);
    try {
      const result = await findInterestingMatches(controller.signal);
      setMatches(result.slice(0, MAX_ROWS));
      setShown(PAGE);
    } catch (err) {
      if (controller.signal.aborted) return;
      setError(err instanceof Error ? err.message : 'Could not load matches.');
    } finally {
      if (abortRef.current === controller) setLoading(false);
    }
  };

  return (
    <Box>
      <Typography color="text.secondary" sx={{ mb: 2 }}>
        Scores the latest 1,000 professional matches from OpenDota, right in your browser. Scores never show who won.
        Game length and why a game is interesting are hidden by default, since they can give away how it went.
      </Typography>
      <Stack direction="row" spacing={3} useFlexGap flexWrap="wrap" alignItems="center">
        <Button variant="contained" size="large" onClick={find} disabled={loading} startIcon={loading ? <CircularProgress size={18} color="inherit" /> : <SearchIcon />}>
          {loading ? 'Finding games…' : matches ? 'Refresh' : 'Find interesting games'}
        </Button>
        <FormControlLabel
          control={<Switch checked={showSpoilers} onChange={(e) => toggleSpoilers(e.target.checked)} />}
          label="Show spoilers (length and why it's interesting)"
        />
      </Stack>

      {error && (
        <Alert severity="error" sx={{ mt: 2 }}>
          {error}
        </Alert>
      )}

      {matches && (
        <>
          <TableContainer component={Paper} variant="outlined" sx={{ mt: 3 }}>
            <Table size="small" aria-label="Most interesting recent matches">
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700 }}>#</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Match</TableCell>
                  <TableCell sx={{ fontWeight: 700 }} align="right">
                    <Tooltip title="0–100. Mostly how close the game was and how big the comeback, plus how recent it is and how good the teams are.">
                      <span>Score</span>
                    </Tooltip>
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Played</TableCell>
                  {showSpoilers && (
                    <TableCell sx={{ fontWeight: 700 }} align="right">
                      Length
                    </TableCell>
                  )}
                </TableRow>
              </TableHead>
              <TableBody>
                {matches.slice(0, shown).map((m, i) => (
                  <TableRow key={m.matchId} hover>
                    <TableCell>{i + 1}</TableCell>
                    <TableCell sx={{ minWidth: 240 }}>
                      <Link href={`https://www.opendota.com/matches/${m.matchId}`} target="_blank" rel="noopener" underline="hover" sx={{ fontWeight: 600 }}>
                        {m.radiantTeam} vs {m.direTeam}
                      </Link>
                      <Typography variant="body2" color="text.secondary">
                        {m.gameNum > 0 ? `Game ${m.gameNum} · ` : ''}
                        {m.tournament || 'Unknown tournament'}
                      </Typography>
                      {showSpoilers && (
                        <Stack direction="row" spacing={0.5} useFlexGap flexWrap="wrap" sx={{ mt: 0.5 }}>
                          {reasons(m).map((r) => (
                            <Chip key={r} label={r} size="small" variant="outlined" />
                          ))}
                        </Stack>
                      )}
                    </TableCell>
                    <TableCell align="right">
                      <Chip label={m.finalScore} color={scoreColor(m.finalScore)} size="small" sx={{ fontWeight: 700 }} />
                    </TableCell>
                    <TableCell sx={{ whiteSpace: 'nowrap' }}>
                      <Tooltip title={new Date(m.startTime * 1000).toLocaleString()}>
                        <span>{timeAgo(m.startTime)}</span>
                      </Tooltip>
                    </TableCell>
                    {showSpoilers && (
                      <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                        {m.durationMin} min
                      </TableCell>
                    )}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          {shown < matches.length && (
            <Button sx={{ mt: 1.5 }} onClick={() => setShown(matches.length)}>
              Show all {matches.length}
            </Button>
          )}
          <Typography variant="caption" color="text.secondary" component="p" sx={{ mt: 1 }}>
            Match data from OpenDota. Click a match to open it on OpenDota.
          </Typography>
        </>
      )}
    </Box>
  );
};

export default DotaFinder;
