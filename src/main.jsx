// index.js or main.js
import React from 'react';
import ReactDOM from 'react-dom/client'; // React 18+ (with createRoot)
import App from './App';
import './index.css'; // Make sure your styles are being imported if any

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
