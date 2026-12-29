import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { ThemeProvider } from './context/ThemeContext';
import { CurrencyProvider } from './context/CurrencyContext';
import { BookingDrawerProvider } from './context/BookingDrawerContext';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <CurrencyProvider>
        <BookingDrawerProvider>
          <App />
        </BookingDrawerProvider>
      </CurrencyProvider>
    </ThemeProvider>
  </StrictMode>
);
