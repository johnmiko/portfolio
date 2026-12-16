import React from 'react';
import { AppBar, Box, Container, Link, Stack, Tab, Tabs, Toolbar, Typography } from '@mui/material';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import { tabs, tabIndexForPath } from '../data/tabs';
import { contact } from '../data/resume';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', bgcolor: 'background.paper' }}>
      <AppBar position="sticky" color="inherit" elevation={0} sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Toolbar sx={{ gap: 2 }}>
          <Typography
            component={RouterLink}
            to="/"
            sx={{ fontWeight: 800, fontSize: '1.1rem', color: 'text.primary', textDecoration: 'none', whiteSpace: 'nowrap', display: { xs: 'none', sm: 'block' } }}
          >
            Mickey Miko
          </Typography>
          <Tabs
            value={tabIndexForPath(location.pathname)}
            variant="scrollable"
            scrollButtons="auto"
            allowScrollButtonsMobile
            sx={{ flex: 1, minWidth: 0 }}
          >
            {tabs.map((t) => (
              <Tab key={t.path} label={t.label} component={RouterLink} to={t.path} />
            ))}
          </Tabs>
        </Toolbar>
      </AppBar>

      <Container component="main" maxWidth={false} sx={{ flexGrow: 1, py: { xs: 2, sm: 4 }, px: { xs: 2, sm: 4, lg: 6 } }}>
        {children}
      </Container>

      <Box component="footer" sx={{ py: 3, borderTop: 1, borderColor: 'divider', bgcolor: 'background.paper' }}>
        <Stack direction="row" spacing={3} justifyContent="center" useFlexGap flexWrap="wrap">
          <Link href={`mailto:${contact.email}`}>{contact.email}</Link>
          <Link href={contact.linkedin} target="_blank" rel="noopener">LinkedIn</Link>
          <Link href={contact.github} target="_blank" rel="noopener">GitHub</Link>
        </Stack>
      </Box>
    </Box>
  );
};

export default Layout;
