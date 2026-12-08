import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* HashRouter keeps client side routes working on GitHub Pages, which
        serves every unknown path as a 404. */}
    <HashRouter>
      <App />
    </HashRouter>
  </React.StrictMode>,
);
