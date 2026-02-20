import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import AppProvider from './context/AppProviders.jsx';

import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <AppProvider>
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StrictMode>
  </AppProvider>,
)
