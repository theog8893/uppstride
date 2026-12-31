import React from 'react';
import ReactDOM from 'react-dom/client';
import { pageFor } from './pages.jsx';
import './index.css';

const root = document.getElementById('root');
const Page = pageFor(window.location.pathname);
const app = (
  <React.StrictMode>
    <Page />
  </React.StrictMode>
);

if (root.hasChildNodes()) {
  ReactDOM.hydrateRoot(root, app);
} else {
  ReactDOM.createRoot(root).render(app);
}
