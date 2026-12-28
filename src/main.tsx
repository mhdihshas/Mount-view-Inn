import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { ThemeProvider } from './context/ThemeContext';
import { BookingDrawerProvider } from './context/BookingDrawerContext';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <BookingDrawerProvider>
        <App />
      </BookingDrawerProvider>
    </ThemeProvider>
  </StrictMode>
);
