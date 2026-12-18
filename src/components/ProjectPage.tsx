import React, { Suspense, lazy } from 'react';
import { Alert, Box, Button, Chip, CircularProgress, Stack, Typography } from '@mui/material';
import AndroidIcon from '@mui/icons-material/Android';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import AndroidSection from './AndroidSection';
import type { Project, ProjectStatus } from '../data/projects';

const DotaFinder = lazy(() => import('./DotaFinder'));

const statusChip: Record<ProjectStatus, { label: string; color: 'success' | 'default' | 'warning' }> = {
  live: { label: 'Live', color: 'success' },
  offline: { label: 'Demo offline', color: 'default' },
  'in-progress': { label: 'In progress', color: 'warning' },
};

/** The live web app, as wide as the page and a screen tall. */
const AppFrame: React.FC<{ src: string; title: string; minHeight?: number }> = ({ src, title, minHeight = 560 }) => (
  <Box
    sx={{
      // On phones, run to the screen's edges so the app gets every pixel of width.
      width: { xs: 'calc(100% + 32px)', sm: '100%' },
      mx: { xs: -2, sm: 0 },
      // Fit on screen together with the title above it; the app sets how short it may get.
      height: { xs: 'calc(100svh - 120px)', sm: 'calc(100vh - 190px)' },
      minHeight: { xs: 480, sm: minHeight },
      borderRadius: { xs: 0, sm: 3 },
      overflow: 'hidden',
      border: 1,
      borderColor: 'divider',
      boxShadow: 3,
      bgcolor: 'grey.900',
    }}
  >
    <Box component="iframe" src={src} title={title} allow="fullscreen; autoplay; gamepad" sx={{ width: '100%', height: '100%', border: 0, display: 'block' }} />
  </Box>
);

const ProjectPage: React.FC<{ project: Project }> = ({ project }) => {
  const status = statusChip[project.status];

  const header = (
    <Box sx={{ mb: 2 }}>
      {/* Title on the left, links on the right of the same line; they wrap under it on narrow screens. */}
      <Stack direction="row" spacing={1.5} alignItems="center" flexWrap="wrap" useFlexGap>
        <Typography variant="h3" component="h1" sx={{ fontWeight: 800, fontSize: { xs: '1.75rem', sm: '2.25rem' } }}>
          {project.name}
        </Typography>
        <Chip label={status.label} color={status.color} size="small" />
        <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" sx={{ ml: { sm: 'auto' } }}>
          {project.links.map((l, i) => (
            <Button
              key={l.href}
              size="small"
              variant={i === 0 ? 'contained' : 'outlined'}
              href={l.href}
              target="_blank"
              rel="noopener"
              endIcon={<OpenInNewIcon fontSize="small" />}
            >
              {l.label}
            </Button>
          ))}
          {project.android && (
            <Button size="small" variant="outlined" href={project.android.apkUrl} startIcon={<AndroidIcon fontSize="small" />}>
              Android app
            </Button>
          )}
        </Stack>
      </Stack>
      <Typography color="text.secondary" sx={{ fontSize: '1.1rem', mt: 0.5 }}>
        {project.tagline}
      </Typography>
      {project.statusNote && (
        <Alert severity="info" sx={{ mt: 2 }}>{project.statusNote}</Alert>
      )}
    </Box>
  );

  const app = project.embedUrl ? (
    <AppFrame src={project.embedUrl} title={`${project.name} live demo`} minHeight={project.embedMinHeight} />
  ) : project.demo === 'dota-finder' ? (
    <Suspense fallback={<CircularProgress />}>
      <DotaFinder />
    </Suspense>
  ) : null;

  const about = (
    <Box sx={{ mt: app ? 5 : 0 }}>
      {app && (
        <Typography variant="h5" component="h2" sx={{ fontWeight: 700, mb: 1.5 }}>About</Typography>
      )}
      {project.about.map((p) => (
        <Typography key={p} sx={{ mb: 1.5 }}>{p}</Typography>
      ))}

      <Typography variant="h6" component="h2" sx={{ mt: 3, mb: 1 }}>Highlights</Typography>
      <Box component="ul" sx={{ mt: 0, pl: 3 }}>
        {project.highlights.map((h) => (
          <li key={h}><Typography sx={{ mb: 0.75 }}>{h}</Typography></li>
        ))}
      </Box>

      <Typography variant="h6" component="h2" sx={{ mt: 3, mb: 1 }}>Built with</Typography>
      <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
        {project.tech.map((t) => (
          <Chip key={t} label={t} variant="outlined" />
        ))}
      </Stack>
    </Box>
  );

  return (
    <Box>
      {header}
      {app}
      {project.android && <AndroidSection name={project.tabLabel} app={project.android} />}
      {about}
    </Box>
  );
};

export default ProjectPage;
