import Box from '@mui/material/Box';
import { Outlet } from 'react-router-dom';
import { Navbar } from '@components/Navbar/Navbar';
import { Footer } from './Footer';

/**
 * Application shell. The Navbar is rendered once here so it persists
 * across route changes; each page only owns its own content below it.
 */
export function MainLayout() {
  return (
    <Box display="flex" flexDirection="column" minHeight="100vh" bgcolor="background.default">
      <Navbar userName="Rangnath Ram" />
      <Box flexGrow={1}>
        <Outlet />
      </Box>
      <Footer />
    </Box>
  );
}
