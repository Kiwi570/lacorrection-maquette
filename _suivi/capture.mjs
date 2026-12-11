import { chromium } from '/usr/local/lib/node_modules_global/playwright/index.mjs';
const [,, url, out, w='1440', h='900', full='1'] = process.argv;
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: +w, height: +h } });
await p.goto(url); await p.waitForTimeout(600);
await p.screenshot({ path: out, fullPage: full === '1', type: 'jpeg', quality: 70 }); await b.close();
