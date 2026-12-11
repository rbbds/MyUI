import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/inter';
import '@fontsource/source-serif-4/400.css';
import '@fontsource/source-serif-4/600.css';
import '@fontsource/source-serif-4/700.css';
import '@rbbds/ui/styles.css';
import { App, NotFoundPage } from './App';
import './site.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {document.getElementById('root')!.dataset.page === 'not-found' ? <NotFoundPage /> : <App />}
  </StrictMode>,
);
