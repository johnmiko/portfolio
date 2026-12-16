import React from 'react';
import { Box, Card, CardContent, Chip, Link, Stack, Typography } from '@mui/material';
import { moreProjects } from '../data/projects';

const MoreProjects: React.FC = () => (
  <Box>
    <Typography variant="h3" component="h1" sx={{ fontWeight: 800, fontSize: { xs: '2rem', sm: '2.75rem' }, mb: 1 }}>
      More projects
    </Typography>
    <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 400, mb: 3 }}>
      Smaller software projects, research and engineering builds.
    </Typography>
    <Box
      sx={{
        display: 'grid',
        gap: 2,
        gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: '1fr 1fr 1fr' },
      }}
    >
      {moreProjects.map((p) => (
        <Card key={p.name} variant="outlined">
          <CardContent>
            <Typography variant="overline" color="text.secondary">{p.dates}</Typography>
            <Typography variant="h6" component="h2" sx={{ lineHeight: 1.3, mb: 1 }}>
              {p.link ? (
                <Link href={p.link.href} target="_blank" rel="noopener">{p.name}</Link>
              ) : (
                p.name
              )}
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 2 }}>{p.description}</Typography>
            <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
              {p.tech.map((t) => (
                <Chip key={t} label={t} size="small" variant="outlined" />
              ))}
            </Stack>
          </CardContent>
        </Card>
      ))}
    </Box>
  </Box>
);

export default MoreProjects;
