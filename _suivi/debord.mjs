import { chromium } from '/usr/local/lib/node_modules_global/playwright/index.mjs';
import { demarrerServeur } from '../_audit/serveur.mjs';
const [,, chemin = '/', w = '390', h = '844'] = process.argv;
const srv = await demarrerServeur(process.cwd());
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: +w, height: +h }, isMobile: +w < 760, hasTouch: +w < 760 });
await p.goto(srv.adresse + chemin); await p.waitForTimeout(3000);
const r = await p.evaluate(() => {
  const W = document.documentElement.clientWidth, out = [];
  for (const el of document.querySelectorAll('main *')) { const b = el.getBoundingClientRect(); if (b.right > W + 1 && b.width > 0) out.push(`${el.tagName}.${el.className} ${Math.round(b.right)}`); }
  return { sw: document.documentElement.scrollWidth, W, out: out.slice(0, 15) };
});
console.log(JSON.stringify(r, null, 1));
await b.close(); await srv.fermer(); process.exit(0);
