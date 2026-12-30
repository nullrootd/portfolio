import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource/zilla-slab/latin-600.css';
import '@fontsource-variable/hanken-grotesk/index.css';
import './index.css';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
