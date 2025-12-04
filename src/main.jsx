import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

// CRITICAL FIX: Update the CSS import path to point to the new location
import './styles/index.css'; 

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);