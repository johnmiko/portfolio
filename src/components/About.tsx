import React from 'react';
import { Box, Chip, Divider, Link, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { contact, education, experience, resumeProjects, skills, summary } from '../data/resume';

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <Typography
    variant="h5"
    component="h2"
    sx={{ mt: 4, mb: 1.5, pb: 0.5, borderBottom: 2, borderColor: 'primary.main', fontWeight: 700 }}
  >
    {children}
  </Typography>
);

const About: React.FC = () => (
  <Box>
    <Typography variant="h3" component="h1" sx={{ fontWeight: 800, fontSize: { xs: '2rem', sm: '3rem' } }}>
      {contact.name}
    </Typography>
    <Typography variant="h6" color="primary" sx={{ mb: 1 }}>
      {contact.title}
    </Typography>
    <Stack direction="row" spacing={2} useFlexGap flexWrap="wrap">
      <Link href={`mailto:${contact.email}`}>{contact.email}</Link>
      <Link href={contact.linkedin} target="_blank" rel="noopener">LinkedIn</Link>
      <Link href={contact.github} target="_blank" rel="noopener">GitHub</Link>
    </Stack>

    {summary.map((line) => (
      <Typography key={line} sx={{ mt: 2.5, mb: 1, fontSize: '1.1rem', lineHeight: 1.6 }}>{line}</Typography>
    ))}

    <SectionTitle>Skills</SectionTitle>
    {Object.entries(skills).map(([group, items]) => (
      <Box key={group} sx={{ display: 'flex', gap: 1, mb: 1, flexWrap: 'wrap', alignItems: 'center' }}>
        <Typography sx={{ fontWeight: 600, minWidth: 100 }}>{group}</Typography>
        {items.map((item) => (
          <Chip key={item} label={item} size="small" variant="outlined" />
        ))}
      </Box>
    ))}

    <SectionTitle>Experience</SectionTitle>
    {experience.map((job, i) => (
      <Box key={`${job.company}-${job.title}`}>
        {i > 0 && <Divider sx={{ my: 2, borderStyle: 'dashed' }} />}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1 }}>
          <Box>
            <Typography variant="h6" component="h3" sx={{ lineHeight: 1.3 }}>{job.title}</Typography>
            <Typography color="primary" sx={{ fontWeight: 600 }}>{job.company}</Typography>
          </Box>
          <Typography color="text.secondary">{job.dates}</Typography>
        </Box>
        <Box component="ul" sx={{ mt: 1, mb: 0, pl: 3 }}>
          {job.bullets.map((b) => (
            <li key={b}><Typography>{b}</Typography></li>
          ))}
          {job.letter && (
            <li>
              <Link href={job.letter} target="_blank" rel="noopener">Recommendation letter</Link>
            </li>
          )}
        </Box>
      </Box>
    ))}

    <SectionTitle>Projects</SectionTitle>
    {resumeProjects.map((p) => (
      <Box key={p.name} sx={{ mb: 1.5 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 1 }}>
          <Typography sx={{ fontWeight: 600 }}>
            {p.tab ? (
              <Link component={RouterLink} to={p.tab}>{p.name}</Link>
            ) : p.link ? (
              <Link href={p.link} target="_blank" rel="noopener">{p.name}</Link>
            ) : (
              p.name
            )}
          </Typography>
          <Typography color="text.secondary" sx={{ whiteSpace: 'nowrap' }}>{p.dates}</Typography>
        </Box>
        {p.bullets.map((b) => (
          <Typography key={b} color="text.secondary">{b}</Typography>
        ))}
      </Box>
    ))}

    <SectionTitle>Education</SectionTitle>
    <Box sx={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1 }}>
      <Box>
        <Typography variant="h6" component="h3">{education.degree}</Typography>
        <Typography color="primary" sx={{ fontWeight: 600 }}>{education.school}</Typography>
      </Box>
      <Typography color="text.secondary">{education.dates}</Typography>
    </Box>
  </Box>
);

export default About;
