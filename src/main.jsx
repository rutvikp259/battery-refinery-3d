import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import SectionBoundary from './components/layout/SectionBoundary.jsx';
import { logProvenanceBanner } from './utils/provenance.js';

logProvenanceBanner();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SectionBoundary name="Application" fullPage>
      <App />
    </SectionBoundary>
  </StrictMode>
);
