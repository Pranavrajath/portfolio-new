import { HashRouter } from 'react-router-dom';
import AppProviders from '@/context/AppProviders';
import Home from '@/pages/Home';

// HashRouter keeps deep links and refreshes working on GitHub Pages without server rewrites.
export default function App() {
  return (
    <AppProviders>
      <HashRouter>
        <Home />
      </HashRouter>
    </AppProviders>
  );
}
