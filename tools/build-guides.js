#!/usr/bin/env node
/**
 * Builds the "How to cancel" guide pages from tools/guides-data.js:
 *   cancel/<slug>.html   one page per service
 *   cancel/index.html    list of all guides
 *   sitemap.xml          every page on the site (submit it in Google Search Console; a robots.txt
 *                        would be ignored because this project site is not at the domain root)
 * No dependencies. Run from the repo root: node tools/build-guides.js
 */
const fs = require('fs');
const path = require('path');

const { CHECKED, guides } = require('./guides-data');

const ROOT = path.join(__dirname, '..');
const SITE = 'https://vamshipammi.github.io/recurra-site/';
const PLAY = 'https://play.google.com/store/apps/details?id=com.ydebug.recurra';

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * Step text may contain **bold** for button and menu labels and [text](slug) links to another guide;
 * everything else is escaped.
 */
const rich = (s) =>
  esc(s)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[(.+?)\]\(([a-z0-9-]+)\)/g, '<a href="$2.html">$1</a>');

const playLink = (medium, campaign) =>
  `${PLAY}&amp;referrer=${encodeURIComponent(`utm_source=website&utm_medium=${medium}&utm_campaign=${campaign}`)}`;

const checkedLabel = new Date(`${CHECKED}T00:00:00Z`).toLocaleDateString('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

function head({ title, description, canonical, prefix }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="article">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${SITE}icon.png">
<meta property="og:url" content="${canonical}">
<link rel="icon" href="${prefix}icon.png">
<link rel="stylesheet" href="${prefix}style.css">
</head>
<body>
<main>
<header><img src="${prefix}icon.png" alt=""><a href="${prefix}./">Rebilo</a><nav style="margin-left:auto"><a href="${prefix}cancel/">Cancel guides</a><a href="${prefix}support.html">Support</a><a href="${playLink('nav', 'guides')}">Get the app</a></nav></header>
`;
}

function foot(prefix) {
  return `<footer>© 2026 Rebilo · <a href="${prefix}./">Home</a> · <a href="${prefix}cancel/">Cancel guides</a> · <a href="${prefix}privacy.html">Privacy policy</a> · <a href="${prefix}support.html">Support</a></footer>
</main>
</body>
</html>
`;
}

function cta(slug) {
  return `<div class="card cta">
<p><strong>Stop paying for things you forgot.</strong> Rebilo keeps every subscription, EMI and bill in one list and reminds you before each renewal, so you can cancel in time. No account needed.</p>
<p class="store-badge"><a href="${playLink('guide', slug)}"><img src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png" alt="Get it on Google Play" width="165" height="64"></a></p>
</div>`;
}

const list = (items, ordered = true) =>
  `<${ordered ? 'ol' : 'ul'}>\n${items.map((i) => `<li>${rich(i)}</li>`).join('\n')}\n</${ordered ? 'ol' : 'ul'}>`;

function guidePage(g) {
  const canonical = `${SITE}cancel/${g.slug}.html`;
  const title = `How to cancel ${g.name} in India (${CHECKED.slice(0, 4)}) – Rebilo`;
  const description = g.description;
  const sections = g.sections
    .map((s) => `<h2>${esc(s.title)}</h2>\n${s.intro ? `<p>${rich(s.intro)}</p>\n` : ''}${s.steps ? list(s.steps) : ''}${s.bullets ? list(s.bullets, false) : ''}${s.note ? `\n<p class="muted">${rich(s.note)}</p>` : ''}`)
    .join('\n\n');
  const others = guides
    .filter((o) => o.slug !== g.slug)
    .map((o) => `<a href="${o.slug}.html">${esc(o.name)}</a>`)
    .join(' · ');
  const sources = g.sources.map((s) => `<a href="${esc(s.url)}" rel="nofollow">${esc(s.label)}</a>`).join(', ');

  return `${head({ title, description, canonical, prefix: '../' })}<p class="muted"><a href="./">Cancel guides</a> › ${esc(g.name)}</p>
<h1>How to cancel ${esc(g.name)}</h1>
<p class="lead">${rich(g.summary)}</p>
${g.directUrl ? `<p><a class="btn" href="${esc(g.directUrl)}" rel="nofollow">${esc(g.directLabel)}</a></p>\n` : ''}
${sections}

${cta(g.slug)}

<p class="muted">Steps checked against ${sources} on ${checkedLabel}. Menus change from time to time; if something looks different, follow the official help page. Rebilo is not affiliated with ${esc(g.company || g.name)}.</p>

<h2>More cancel guides</h2>
<p>${others}</p>
${foot('../')}`;
}

function indexPage() {
  const canonical = `${SITE}cancel/`;
  const items = guides
    .map((g) => `<li><a href="${g.slug}.html">How to cancel ${esc(g.name)}</a> <span class="muted">– ${esc(g.teaser)}</span></li>`)
    .join('\n');
  return `${head({
    title: 'How to cancel subscriptions in India – step-by-step guides | Rebilo',
    description:
      'Step-by-step guides to cancel Netflix, Amazon Prime, JioHotstar, Spotify, YouTube Premium and more in India, checked against each service’s own help pages.',
    canonical,
    prefix: '../',
  })}<h1>How to cancel a subscription</h1>
<p class="lead">Short, step-by-step guides for the subscriptions people in India pay for most. Each one is checked against the service's own help pages.</p>
<div class="card">
<ul>
${items}
</ul>
</div>
${cta('guides-index')}
${foot('../')}`;
}

function sitemap() {
  const pages = ['', 'cancel/', ...guides.map((g) => `cancel/${g.slug}.html`), 'support.html', 'privacy.html', 'delete-data.html'];
  const urls = pages.map((p) => `  <url><loc>${SITE}${p}</loc><lastmod>${CHECKED}</lastmod></url>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

const outDir = path.join(ROOT, 'cancel');
fs.mkdirSync(outDir, { recursive: true });
for (const g of guides) fs.writeFileSync(path.join(outDir, `${g.slug}.html`), guidePage(g));
fs.writeFileSync(path.join(outDir, 'index.html'), indexPage());
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sitemap());
console.log(`Wrote ${guides.length} guides, cancel/index.html and sitemap.xml`);
