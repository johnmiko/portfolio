import { BrowserRouter as Router, Navigate, Route, Routes } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Layout from './components/Layout';
import About from './components/About';
import ProjectPage from './components/ProjectPage';
import MoreProjects from './components/MoreProjects';
import { projects } from './data/projects';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#1a46a0' },
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif',
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiTab: { styleOverrides: { root: { textTransform: 'none', fontWeight: 600, fontSize: '0.95rem' } } },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<About />} />
            {projects.map((p) => (
              <Route key={p.slug} path={`/${p.slug}`} element={<ProjectPage project={p} />} />
            ))}
            <Route path="/more" element={<MoreProjects />} />
            {/* Old URLs from the previous version of the site */}
            <Route path="/crib" element={<Navigate to="/cribbage" replace />} />
            <Route path="/misc" element={<Navigate to="/more" replace />} />
            <Route path="/resume" element={<Navigate to="/" replace />} />
            <Route path="/about" element={<Navigate to="/" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </Router>
    </ThemeProvider>
  );
}

export default App;
