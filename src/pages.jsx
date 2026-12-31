import App from './App.jsx';
import { Privacy, Terms } from './components/Legal.jsx';

export const pages = {
  '/': App,
  '/privacy': Privacy,
  '/terms': Terms,
};

export function pageFor(pathname) {
  return pages[pathname.replace(/(\/index\.html|\/)$/, '') || '/'] || App;
}
