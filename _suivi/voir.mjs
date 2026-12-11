/* Captures de travail : node _suivi/voir.mjs /chemin largeur hauteur sortie.jpg [attente ms] [pleine page 0/1] [y défilement] */
import { chromium } from '/usr/local/lib/node_modules_global/playwright/index.mjs';
import { demarrerServeur } from '../_audit/serveur.mjs';
const [,, chemin = '/', w = '1440', h = '900', out = '/tmp/c.jpg', attente = '3200', full = '0', y = '0'] = process.argv;
const srv = await demarrerServeur(process.cwd());
const b = await chromium.launch();
const mobile = +w < 760;
const p = await b.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1, hasTouch: mobile, isMobile: mobile });
const erreurs = [];
p.on('console', (m) => { if (m.type() === 'error') erreurs.push(m.text()); });
p.on('pageerror', (e) => erreurs.push(String(e)));
await p.goto(`${srv.adresse}${chemin}`);
await p.waitForTimeout(+attente);
if (+y) { await p.mouse.wheel(0, +y); await p.waitForTimeout(1200); }
if (full === '1') {
  const H = await p.evaluate(() => document.documentElement.scrollHeight);
  for (let s = 0; s < H; s += 500) { await p.evaluate((s) => window.scrollTo(0, s), s); await p.waitForTimeout(120); }
  await p.waitForTimeout(1500);
  await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(500);
}
await p.screenshot({ path: out, fullPage: full === '1', type: 'jpeg', quality: 60 });
if (erreurs.length) console.log('ERREURS', erreurs.slice(0, 8));
await b.close(); await srv.fermer(); process.exit(0);
