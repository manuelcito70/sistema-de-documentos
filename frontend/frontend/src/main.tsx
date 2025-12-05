import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx'; // Asegúrate de que App.jsx también se convierta a App.tsx
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);