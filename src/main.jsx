import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { EventsProvider} from './context/events.jsx';
import { BrowserRouter } from 'react-router-dom';

import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <EventsProvider>
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StrictMode>
  </EventsProvider>,
)
