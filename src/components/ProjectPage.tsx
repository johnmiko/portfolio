import React, { Suspense, lazy } from 'react';
import { Alert, Box, Button, Chip, CircularProgress, Paper, Stack, Typography } from '@mui/material';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import type { Project, ProjectStatus } from '../data/projects';

const DotaFinder = lazy(() => import('./DotaFinder'));

const statusChip: Record<ProjectStatus, { label: string; color: 'success' | 'default' | 'warning' }> = {
  live: { label: 'Live', color: 'success' },
  offline: { label: 'Demo offline', color: 'default' },
  'in-progress': { label: 'In progress', color: 'warning' },
};

const PhoneFrame: React.FC<{ src: string; title: string }> = ({ src, title }) => (
  <Box
    sx={{
      width: { xs: '100%', sm: 390 },
      maxWidth: 390,
      height: 760,
      mx: 'auto',
      p: 1.5,
      borderRadius: 6,
      bgcolor: 'grey.900',
      boxShadow: 6,
      flexShrink: 0,
    }}
  >
    <Box
      component="iframe"
      src={src}
      title={title}
      loading="lazy"
      sx={{ width: '100%', height: '100%', border: 0, borderRadius: 4, bgcolor: 'common.white' }}
    />
  </Box>
);

const ProjectPage: React.FC<{ project: Project }> = ({ project }) => {
  const status = statusChip[project.status];

  const details = (
    <Box sx={{ flex: 1, minWidth: 0 }}>
      <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1 }} flexWrap="wrap" useFlexGap>
        <Typography variant="h3" component="h1" sx={{ fontWeight: 800, fontSize: { xs: '2rem', sm: '2.75rem' } }}>
          {project.name}
        </Typography>
        <Chip label={status.label} color={status.color} size="small" />
      </Stack>
      <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 400, mb: 2 }}>
        {project.tagline}
      </Typography>

      {project.statusNote && (
        <Alert severity="info" sx={{ mb: 2 }}>{project.statusNote}</Alert>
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
      <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" sx={{ mb: 3 }}>
        {project.tech.map((t) => (
          <Chip key={t} label={t} variant="outlined" />
        ))}
      </Stack>

      <Stack direction="row" spacing={1.5} useFlexGap flexWrap="wrap">
        {project.links.map((l, i) => (
          <Button
            key={l.href}
            variant={i === 0 ? 'contained' : 'outlined'}
            href={l.href}
            target="_blank"
            rel="noopener"
            endIcon={<OpenInNewIcon />}
          >
            {l.label}
          </Button>
        ))}
      </Stack>
    </Box>
  );

  return (
    <Paper variant="outlined" sx={{ p: { xs: 2.5, sm: 5 } }}>
      {project.embedUrl ? (
        <Box sx={{ display: 'flex', gap: 5, flexDirection: { xs: 'column', md: 'row' }, alignItems: 'flex-start' }}>
          {details}
          <PhoneFrame src={project.embedUrl} title={`${project.name} live demo`} />
        </Box>
      ) : (
        details
      )}
      {project.demo === 'dota-finder' && (
        <Suspense fallback={<CircularProgress sx={{ mt: 4 }} />}>
          <DotaFinder />
        </Suspense>
      )}
    </Paper>
  );
};

export default ProjectPage;
