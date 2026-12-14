// Renders the app into dist/index.html after `vite build`. main.jsx then
// hydrates that markup instead of rendering into an empty #root.
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const ssrDir = `${root}dist-ssr`;
const { render } = await import(`${ssrDir}/entry-server.js`);

const file = `${root}dist/index.html`;
const html = readFileSync(file, 'utf8');
if (!html.includes('<!--app-html-->')) throw new Error('dist/index.html has no <!--app-html--> placeholder');
writeFileSync(file, html.replace('<!--app-html-->', render()));
rmSync(ssrDir, { recursive: true, force: true });
