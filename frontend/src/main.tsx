import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { SessionProvider } from './state/SessionContext';
import { AppPromptProvider } from './context/AppPromptContext';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <SessionProvider>
        <AppPromptProvider>
          <App />
        </AppPromptProvider>
      </SessionProvider>
    </BrowserRouter>
  </StrictMode>,
);
