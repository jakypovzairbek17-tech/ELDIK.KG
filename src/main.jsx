import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, MemoryRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from '@/store';
import App from '@/app/App.jsx';
import { BASENAME, IS_FILE } from '@/app/base.js';
import './styles.css';
import '@/lib/install.js';

// Opened as a file from disk → in-memory routing; on the web → real URLs.
const Router = IS_FILE ? MemoryRouter : BrowserRouter;
const props = IS_FILE ? { initialEntries: ['/'] } : { basename: BASENAME };

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <Router {...props}><App /></Router>
    </Provider>
  </StrictMode>,
);
