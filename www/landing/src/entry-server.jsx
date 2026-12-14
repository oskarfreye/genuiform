import { renderToString } from 'react-dom/server';
import App from './App.jsx';

// Used at build time by scripts/prerender.mjs, so the page's text is in
// the HTML that crawlers fetch rather than only in the JavaScript bundle.
export function render() {
  return renderToString(<App />);
}
