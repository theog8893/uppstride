// Writes each page's text into its HTML file, so search engines and AI
// crawlers can read the site without running JavaScript.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { faqs, render } from '../dist-ssr/entry-server.js';

const SITE = 'https://uppstride.com';
const template = readFileSync('dist/index.html', 'utf8');

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': `${SITE}/#business`,
      name: 'Uppstride',
      legalName: 'Stratos Global Solutions Pvt Ltd',
      url: `${SITE}/`,
      logo: `${SITE}/uppstride-icon.png`,
      image: `${SITE}/social-preview.png`,
      email: 'hello@uppstride.com',
      areaServed: 'IN',
      description: 'Fractional Chief Growth Officer and growth consulting for founders and leadership teams.',
      founder: { '@id': `${SITE}/#founder` },
    },
    {
      '@type': 'Person',
      '@id': `${SITE}/#founder`,
      name: 'Manish Kumar Bansal',
      jobTitle: 'Founder and Fractional Chief Growth Officer',
      image: `${SITE}/manish-kumar-bansal.jpg`,
      sameAs: ['https://www.linkedin.com/in/manish-kumar-bansal'],
      worksFor: { '@id': `${SITE}/#business` },
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    },
  ],
};

const swap = (html, pattern, value) => {
  if (!pattern.test(html)) throw new Error(`Not found in template: ${pattern}`);
  return html.replace(pattern, () => value);
};

const fill = (html, path) =>
  swap(html, /<div id="root"><\/div>/, `<div id="root">${render(path)}</div>`);

const home = swap(
  fill(template, '/'),
  /<\/head>/,
  `  <script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>\n  </head>`
);
writeFileSync('dist/index.html', home);

const legal = {
  privacy: ['Privacy Policy | Uppstride', 'How Uppstride handles personal data collected through uppstride.com.'],
  terms: ['Terms of Service | Uppstride', 'The terms for using uppstride.com.'],
};

for (const [name, [title, description]] of Object.entries(legal)) {
  let html = fill(template, `/${name}`);
  html = swap(html, /<title>.*?<\/title>/, `<title>${title}</title>`);
  html = swap(html, /(<meta name="description" content=")[^"]*/, `<meta name="description" content="${description}`);
  html = swap(html, /<link rel="canonical" href="[^"]*/, `<link rel="canonical" href="${SITE}/${name}`);
  html = swap(html, /<meta property="og:title" content="[^"]*/, `<meta property="og:title" content="${title}`);
  html = swap(html, /<meta property="og:description" content="[^"]*/, `<meta property="og:description" content="${description}`);
  html = swap(html, /<meta property="og:url" content="[^"]*/, `<meta property="og:url" content="${SITE}/${name}`);
  mkdirSync(`dist/${name}`, { recursive: true });
  writeFileSync(`dist/${name}/index.html`, html);
}

rmSync('dist-ssr', { recursive: true, force: true });
console.log('Prerendered /, /privacy and /terms');
