import React from 'react';
import { renderToString } from 'react-dom/server';
import { pageFor } from './pages.jsx';

export { faqs } from './faqs.js';

export function render(pathname) {
  const Page = pageFor(pathname);
  return renderToString(
    <React.StrictMode>
      <Page />
    </React.StrictMode>
  );
}
