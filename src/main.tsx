import React from 'react';
import ReactDOM from 'react-dom/client';
import { CssBaseline, ThemeProvider } from '@mui/material';
import { AppRouter } from './router';
import { AppSnackbar } from './components/AppSnackbar';
import { theme } from './theme';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppSnackbar />
      <AppRouter />
    </ThemeProvider>
  </React.StrictMode>,
);
