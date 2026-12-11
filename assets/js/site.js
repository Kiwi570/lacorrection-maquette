/* Effets propres à La Correction. Le socle gère l'ouverture, les transitions, l'en-tête, les boucles et la
   bibliothèque d'effets ; ici : le moment de l'accueil (la réglette), l'intro, et les petites animations du métier.
   Chaque effet propre porte data-effet="nom-du-plan". */
import { demarrer, quand, versObjet, etat, boucle } from './socle/index.js?v=2';

const gsap = window.gsap;
const ST = () => window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* Déclencheur « une seule fois » : il vise la section et garde son ScrollTrigger (drapeau dans onEnter). */
function unefois(section, fn, start = 'top 75%') {
  if (!section || !ST()) { fn && fn(true); return; }
  let fait = false;
  ST().create({ trigger: section, start, onEnter: () => { if (!fait) { fait = true; fn(false); } } });
}
const instantane = () => etat.arrivee === 'retour' || document.documentElement.classList.contains('secours');

/* ——— Le moment : la réglette du suivi des modifications ——— */
function reglette() {
  const f = $('[data-feuille]');
  if (!f) return;
  const zone = $('[data-feuille-texte]', f), poignee = $('[data-poignee]', f);
  const items = new Map($$('[data-marge-n]').map((li) => [li.dataset.margeN, li]));
  const liCom = $('[data-marge-com]'), cCor = $('[data-compte-cor]'), cCom = $('[data-compte-com]');
  let pos = 0.42, reperes = [], xCom = 2, bord = { gauche: 0, largeur: 1 }, demo = null, touche = false;

  function appliquer() {
    f.style.setProperty('--pos', pos.toFixed(4));
    f.style.setProperty('--x', `${(bord.gauche + pos * bord.largeur).toFixed(1)}px`);
    let n = 0;
    reperes.forEach((r) => { const vu = r.x < pos; if (vu) n++; const li = items.get(r.n); if (li) li.classList.toggle('vue', vu); });
    const comVu = xCom < pos;
    if (liCom) liCom.classList.toggle('vue', comVu);
    if (cCor && cCor.textContent !== String(n)) cCor.textContent = n;
    if (cCom) cCom.textContent = comVu ? 1 : 0;
  }
  /* Un mot fautif plus long que sa correction (« reçues » pour « reçu ») est resserré à la largeur du mot juste :
     la version vierge n'a pas de blanc en trop, et les deux calques gardent exactement les mêmes lignes. */
  const vierges = $$('.calque-vierge .m-cor', zone), suivis = $$('.calque-suivi .m-cor', zone);
  function compenser() {
    [...vierges, ...suivis].forEach((el) => { el.style.width = ''; el.classList.remove('compense'); $('.m-faux', el).style.transform = ''; });
    suivis.forEach((el, i) => {
      const fw = $('.m-faux', el).getBoundingClientRect().width, jw = $('.m-juste', el).getBoundingClientRect().width;
      if (fw > jw + 0.5 && vierges[i]) {
        [el, vierges[i]].forEach((c) => { c.style.width = `${jw.toFixed(2)}px`; c.classList.add('compense'); });
        $('.m-faux', el).style.transform = `scaleX(${(jw / fw).toFixed(3)})`;
      }
    });
  }
  /* Mesures au chargement et au redimensionnement seulement, jamais pendant le défilement. */
  function mesurer() {
    compenser();
    const r = zone.getBoundingClientRect(), rf = f.getBoundingClientRect();
    if (!r.width) return;
    bord = { gauche: r.left - rf.left, largeur: r.width };
    reperes = $$('.calque-suivi .m-cor', zone).map((el) => { const b = el.getBoundingClientRect(); return { n: el.dataset.n, x: (b.left + b.width / 2 - r.left) / r.width }; });
    const c = $('.calque-suivi [data-com]', zone);
    if (c) { const b = c.getBoundingClientRect(); xCom = (b.left + b.width / 2 - r.left) / r.width; }
    appliquer();
  }
  const versPos = (x) => { const r = zone.getBoundingClientRect(); return Math.min(1, Math.max(0, (x - r.left) / r.width)); };
  const placer = (p) => { pos = p; appliquer(); };
  const aller = (p) => { if (!gsap) return placer(p); const o = { p: pos }; gsap.to(o, { p, duration: 0.55, ease: 'power3.out', onUpdate: () => placer(o.p) }); };
  /* La démonstration invite sans mode d'emploi, et s'arrête pour de bon au premier geste. */
  let flotte = null;
  function stopDemo() { touche = true; if (demo) { demo.kill(); demo = null; } if (flotte) { flotte.kill(); flotte = null; gsap.to(f, { y: 0, rotate: 0, duration: 0.4 }); } }

  let depart = null, glisse = false;
  f.addEventListener('pointerdown', (e) => { if (e.button > 0) return; depart = { x: e.clientX, y: e.clientY }; glisse = false; stopDemo(); });
  f.addEventListener('pointermove', (e) => {
    if (!depart) return;
    const dx = e.clientX - depart.x, dy = e.clientY - depart.y;
    if (!glisse) {
      if (Math.abs(dx) > 6 && Math.abs(dx) > Math.abs(dy)) { glisse = true; try { f.setPointerCapture(e.pointerId); } catch (err) {} f.classList.add('saisie'); }
      else if (Math.abs(dy) > 10) { depart = null; return; }
    }
    if (glisse) { e.preventDefault(); placer(versPos(e.clientX)); }
  });
  const finir = (e) => { if (depart && !glisse && e.type === 'pointerup') aller(versPos(e.clientX)); depart = null; glisse = false; f.classList.remove('saisie'); };
  f.addEventListener('pointerup', finir);
  f.addEventListener('pointercancel', finir);
  poignee.addEventListener('keydown', (e) => {
    const pas = { ArrowLeft: -0.06, ArrowRight: 0.06, ArrowDown: -0.06, ArrowUp: 0.06 }[e.key];
    if (pas) { e.preventDefault(); stopDemo(); aller(Math.min(1, Math.max(0, pos + pas))); }
    else if (e.key === 'Home') { e.preventDefault(); stopDemo(); aller(0); }
    else if (e.key === 'End') { e.preventDefault(); stopDemo(); aller(1); }
  });
  poignee.addEventListener('click', (e) => { if (e.detail === 0) { stopDemo(); aller(pos > 0.5 ? 0.15 : 0.92); } });

  mesurer();
  let largeurVue = zone.clientWidth;
  new ResizeObserver(() => { if (zone.clientWidth !== largeurVue) { largeurVue = zone.clientWidth; mesurer(); } }).observe(zone);
  if (document.fonts) document.fonts.ready.then(mesurer);

  quand('pret', () => {
    mesurer();
    if (!gsap || touche) return;
    const o = { p: pos };
    demo = gsap.timeline({ repeat: -1, repeatDelay: 1.2, delay: 0.1, onUpdate: () => placer(o.p) })
      .to(o, { p: 0.9, duration: 1.8, ease: 'sine.inOut' })
      .to(o, { p: 0.22, duration: 3.2, ease: 'sine.inOut' })
      .to(o, { p: 0.56, duration: 2.2, ease: 'sine.inOut' });
    /* La feuille respire à peine, comme posée sur un bureau. */
    flotte = gsap.fromTo(f, { y: 0, rotate: 0 }, { y: -5, rotate: -0.45, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1 });
    /* À l'arrêt hors de l'écran. */
    new IntersectionObserver(([e]) => { [demo, flotte].forEach((a) => { if (a) e.isIntersecting ? a.resume() : a.pause(); }); }).observe(f);
  });
}

/* ——— Ouverture de l'accueil ——— */
function ouvertureAccueil(tl, t0) {
  const s = $('.hero-accueil');
  if (!s || !gsap) return;
  const lignes = $$('.o-ligne > span', s), autres = $$('.o-apparait', s);
  const fin = () => { s.classList.add('o-fini'); gsap.set([...lignes, ...autres], { clearProps: 'transform,opacity' }); };
  const anim = gsap.timeline({ onComplete: fin });
  anim.fromTo(lignes, { yPercent: 118 }, { yPercent: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out' }, 0)
    .fromTo(autres, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: 'power2.out' }, 0.25);
  if (tl) tl.add(anim, t0); else anim.delay(t0 || 0);
}

/* ——— Le hero : la photo respire, et la poussière danse dans la lumière de la fenêtre ——— */
function heroVivant() {
  const s = $('.hero-accueil');
  if (!s) return;
  const img = $('.hero-media img', s);
  if (img) img.setAttribute('data-effet', 'respiration');
  quand('pret', () => {
    if (!gsap || !img) return;
    const r = gsap.fromTo(img, { scale: 1 }, { scale: 1.07, duration: 9, ease: 'sine.inOut', yoyo: true, repeat: -1 });
    new IntersectionObserver(([e]) => (e.isIntersecting ? r.resume() : r.pause())).observe(s);
  });
  const cv = $('[data-poussiere]', s);
  if (!cv) return;
  const ctx = cv.getContext('2d');
  let W = 0, H = 0;
  const taille = () => { W = cv.width = Math.round(cv.clientWidth); H = cv.height = Math.round(cv.clientHeight); };
  taille(); new ResizeObserver(taille).observe(cv);
  const mobile = matchMedia('(max-width: 860px)').matches;
  const grains = Array.from({ length: mobile ? 22 : 46 }, () => ({ x: Math.random(), y: Math.random(), r: 0.6 + Math.random() * 1.6, v: 0.006 + Math.random() * 0.014, p: Math.random() * 6.28, a: 0.25 + Math.random() * 0.5 }));
  boucle(cv, (dt, t) => {
    ctx.clearRect(0, 0, W, H);
    for (const g of grains) {
      g.y -= g.v * dt; if (g.y < -0.02) { g.y = 1.02; g.x = Math.random(); }
      const x = (mobile ? 0.1 + g.x * 0.8 : 0.5 + g.x * 0.48) * W + Math.sin(t * 0.6 + g.p) * 8, y = (mobile ? 0.45 + g.y * 0.55 : g.y) * H;
      ctx.globalAlpha = g.a * (0.6 + 0.4 * Math.sin(t * 1.3 + g.p));
      ctx.fillStyle = '#FFF4D6';
      ctx.beginPath(); ctx.arc(x, y, g.r, 0, 6.283); ctx.fill();
    }
  });
}

/* ——— Petites animations du métier ——— */
function pointsDeConduite() {
  const ol = $('.sommaire-liste');
  if (!ol) return;
  const fin = () => { ol.classList.add('sl-fini'); gsap && gsap.set($$('.sl-points, .sl-prix, .sl-nom, .sl-num', ol), { clearProps: 'transform,opacity' }); };
  unefois($('.sommaire'), (vite) => {
    if (vite || !gsap || instantane()) return fin();
    const tl = gsap.timeline({ onComplete: fin });
    $$('li', ol).forEach((li, i) => {
      const t = i * 0.16;
      tl.fromTo($$('.sl-num, .sl-nom', li), { opacity: 0 }, { opacity: 1, duration: 0.5 }, t)
        .fromTo($('.sl-points', li), { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: 'power2.inOut' }, t + 0.1)
        .fromTo($('.sl-prix', li), { opacity: 0, x: -8 }, { opacity: 1, x: 0, duration: 0.45 }, t + 0.6);
    });
  }, 'top 70%');
}

function rature() {
  const h = $('.humain-titre'), r = $('[data-rature]');
  if (!h || !r) return;
  r.setAttribute('data-effet', 'rature');
  unefois($('.humain'), (vite) => {
    if (vite || !gsap || instantane()) return h.classList.add('rature-faite');
    gsap.fromTo(r, { '--rature': 0 }, { '--rature': 1, duration: 0.7, delay: 0.5, ease: 'power2.inOut', onComplete: () => h.classList.add('rature-faite') });
  }, 'top 60%');
}

function cercles() {
  const ol = $('.etapes');
  if (!ol) return;
  const chemins = $$('.etape-num path', ol);
  chemins.forEach((p) => p.setAttribute('data-effet', 'cercles'));
  unefois($('.methode'), (vite) => {
    if (vite || !gsap || instantane()) return ol.classList.add('cercles-faits');
    gsap.fromTo(chemins, { strokeDashoffset: 190 }, { strokeDashoffset: 0, duration: 0.9, stagger: 0.22, ease: 'power2.out', onComplete: () => { ol.classList.add('cercles-faits'); gsap.set(chemins, { clearProps: 'strokeDashoffset' }); } });
  }, 'top 65%');
}

function feuilleEnvolee() {
  const m = $('.feuille-mini');
  if (!m) return;
  m.setAttribute('data-effet', 'feuille-envolee');
  m.setAttribute('data-ephemere', '');
  unefois($('.chiffres-devis'), (vite) => {
    if (vite || !gsap || instantane()) { m.style.opacity = '0'; return; }
    gsap.fromTo(m, { x: 0, y: 0, rotate: 0, opacity: 1 }, { x: 70, y: -90, rotate: 24, opacity: 0, duration: 1.5, delay: 0.9, ease: 'power2.in' });
  }, 'top 60%');
}

function guillemets() {
  const fig = $('.avis-citation');
  if (!fig || !gsap || !ST()) return;
  const o = $('.gu-o', fig), f = $('.gu-f', fig);
  o.setAttribute('data-effet', 'guillemets'); f.setAttribute('data-effet', 'guillemets');
  if (instantane()) return;
  gsap.timeline({ scrollTrigger: { trigger: fig, start: 'top 90%', end: 'top 40%', scrub: 0.6 } })
    .fromTo(o, { x: -46, opacity: 0.2 }, { x: 0, opacity: 1, ease: 'none' }, 0)
    .fromTo(f, { x: 46, opacity: 0.2 }, { x: 0, opacity: 1, ease: 'none' }, 0);
}

function soulignement() {
  const h = $('.fin-titre'), s = $('.fin-titre .souligne');
  if (!h || !s) return;
  s.setAttribute('data-effet', 'soulignement');
  unefois($('.fin'), (vite) => {
    if (vite || !gsap || instantane()) return h.classList.add('souligne-fait');
    gsap.fromTo(s, { '--souligne': '0%' }, { '--souligne': '100%', duration: 1.1, delay: 0.3, ease: 'power2.inOut', onComplete: () => h.classList.add('souligne-fait') });
  }, 'top 55%');
}

function miniTest() {
  const c = $('[data-mini-test]');
  if (!c) return;
  const trou = $('[data-mt-trou]', c), rep = $('[data-mt-reponse]', c), verdict = $('[data-mt-verdict]', c);
  const bons = $$('[data-mt-choix]', c);
  const textes = { bon: c.dataset.bon, rate: c.dataset.rate };
  bons.forEach((b) => b.addEventListener('click', () => {
    const juste = b.dataset.mtChoix === 'bon';
    bons.forEach((x) => { x.classList.toggle('bon', x.dataset.mtChoix === 'bon'); x.classList.toggle('faux-choisi', x === b && !juste); });
    trou.textContent = bons.find((x) => x.dataset.mtChoix === 'bon').textContent;
    trou.classList.add('juste');
    verdict.textContent = juste ? textes.bon : textes.rate;
    rep.hidden = false;
  }));
}

/* ——— Ouvertures des pages intérieures ——— */
function ouverturePage(tl, t0) {
  if (!gsap) return;
  const main = $('main');
  const cibles = [];
  const fin = () => { if (main) main.classList.add('ouv-fini'); if (cibles.length) gsap.set(cibles, { clearProps: 'transform,opacity,clipPath' }); };
  const anim = gsap.timeline({ onComplete: fin });
  const ajouter = (el, de, a, t) => { if (!el || (Array.isArray(el) && !el.length)) return; cibles.push(...[].concat(el)); anim.fromTo(el, { opacity: 1, ...de }, { opacity: 1, ...a }, t); };
  const bandeau = $('[data-bandeau]');
  if (bandeau) {
    ajouter($('.p-bandeau-media', bandeau), { clipPath: 'inset(44% 0% 44% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'power3.inOut' }, 0);
    ajouter($$('.p-prix li', bandeau), { opacity: 0, y: 24 }, { y: 0, duration: 0.6, stagger: 0.09, ease: 'power2.out' }, 0.55);
  }
  ajouter($('.m-ouverture-media'), { opacity: 0, y: 40, rotate: -2.5, scale: 1.04 }, { y: 0, rotate: 0, scale: 1, duration: 1.1, ease: 'power3.out' }, 0);
  ajouter($('[data-quiz]'), { opacity: 0, y: 46, rotate: 1.5 }, { y: 0, rotate: 0, duration: 0.95, ease: 'power3.out' }, 0);
  ajouter($('.etapes-form'), { opacity: 0, y: 40 }, { y: 0, duration: 0.9, ease: 'power3.out' }, 0);
  ajouter($('.recap-feuille'), { opacity: 0, x: 50, rotate: 3 }, { x: 0, rotate: 0, duration: 0.9, ease: 'power3.out' }, 0.2);
  if (!cibles.length) { fin(); return; }
  if (tl) tl.add(anim, t0); else anim.delay(t0 || 0);
}

/* ——— Le test ——— */
function quiz() {
  const q = $('[data-quiz]');
  if (!q) return;
  const questions = $$('[data-quiz-q]', q), n = $('[data-quiz-n]', q), barre = $('[data-quiz-barre]', q);
  const suivant = $('[data-quiz-suivant]', q), res = $('[data-quiz-resultat]', q), liste = $('.quiz-questions', q);
  const bilans = JSON.parse(res.dataset.bilans || '[]');
  let i = 0, score = 0;
  const montrer = (k) => {
    questions.forEach((x, j) => { x.hidden = j !== k; });
    n.textContent = k + 1;
    q.style.setProperty('--quiz', ((k + 1) / questions.length).toFixed(3));
    if (gsap) gsap.fromTo(questions[k], { opacity: 0, x: 24 }, { opacity: 1, x: 0, duration: 0.45, ease: 'power2.out', clearProps: 'transform,opacity' });
  };
  questions.forEach((x) => {
    const choix = $$('.choix', x), exp = $('[data-quiz-explication]', x), trou = $('[data-quiz-trou]', x), verdict = $('[data-quiz-verdict]', x);
    choix.forEach((b) => b.addEventListener('click', () => {
      if (x.dataset.repondu) return;
      x.dataset.repondu = '1';
      const bon = b.dataset.bon === '1';
      if (bon) score++;
      choix.forEach((c) => { c.classList.toggle('bon', c.dataset.bon === '1'); c.classList.toggle('faux-choisi', c === b && !bon); c.setAttribute('aria-pressed', c === b ? 'true' : 'false'); });
      if (trou) { trou.textContent = choix.find((c) => c.dataset.bon === '1').textContent; trou.classList.add('juste'); }
      verdict.textContent = `${bon ? res.dataset.bonne : res.dataset.mauvaise}.`;
      exp.hidden = false;
      suivant.hidden = false;
      suivant.textContent = i === questions.length - 1 ? suivant.dataset.fin : suivant.dataset.suite;
      suivant.focus({ preventScroll: true });
    }));
  });
  suivant.dataset.suite = suivant.textContent;
  suivant.dataset.fin = q.dataset.resultat || suivant.textContent;
  suivant.addEventListener('click', () => {
    if (i < questions.length - 1) { i++; montrer(i); suivant.hidden = true; return; }
    liste.hidden = true; suivant.hidden = true; res.hidden = false;
    $('[data-quiz-score]', res).textContent = score;
    const k = score === questions.length ? 3 : score >= 6 ? 2 : score >= 3 ? 1 : 0;
    $('[data-quiz-bilan]', res).textContent = bilans[k] || '';
    q.style.setProperty('--quiz', '1');
  });
  $('[data-quiz-recommencer]', q).addEventListener('click', () => {
    i = 0; score = 0;
    questions.forEach((x) => {
      delete x.dataset.repondu;
      $$('.choix', x).forEach((c) => { c.classList.remove('bon', 'faux-choisi'); c.removeAttribute('aria-pressed'); });
      const t = $('[data-quiz-trou]', x); if (t) { t.textContent = '…'; t.classList.remove('juste'); }
      $('[data-quiz-explication]', x).hidden = true;
    });
    res.hidden = true; liste.hidden = false; montrer(0);
  });
}

/* ——— Le devis en quatre étapes, et le prix de départ indicatif ——— */
function devis() {
  const f = $('[data-etapes]');
  if (!f) return;
  const etapes = $$('[data-etape]', f), prec = $('[data-ef-prec]', f), suiv = $('[data-ef-suiv]', f), envoi = $('[data-ef-envoi]', f);
  const nEl = $('[data-ef-n]', f), titre = $('[data-ef-titre]', f);
  const recap = $('[data-recap]'), prix = $('[data-recap-prix]'), detail = $('[data-recap-detail]'), delai = $('[data-recap-delai]'), typeEl = $('[data-recap-type]');
  const vide = prix.textContent;
  const euro = (v) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 }).format(v);
  const D = recap.dataset;
  let k = 0;
  const aller = (j) => {
    k = j;
    etapes.forEach((e, x) => { e.hidden = x !== k; });
    prec.hidden = k === 0; suiv.hidden = k === etapes.length - 1; envoi.hidden = k !== etapes.length - 1;
    nEl.textContent = k + 1; titre.textContent = etapes[k].dataset.titre;
    f.style.setProperty('--ef', ((k + 1) / etapes.length).toFixed(2));
    if (gsap) gsap.fromTo(etapes[k], { opacity: 0, x: 20 }, { opacity: 1, x: 0, duration: 0.4, ease: 'power2.out', clearProps: 'transform,opacity' });
  };
  suiv.addEventListener('click', () => {
    const champ = $$('[required]', etapes[k]).find((c) => !c.value.trim());
    if (champ) { champ.setAttribute('aria-invalid', 'true'); champ.focus(); return; }
    aller(k + 1);
    const premier = $('input, textarea', etapes[k]); if (premier) premier.focus({ preventScroll: true });
  });
  prec.addEventListener('click', () => aller(k - 1));
  const calculer = () => {
    const mots = Math.max(0, parseInt($('[name="mots"]', f).value, 10) || 0);
    const p = new Set($$('[name="prestation"]:checked', f).map((c) => c.value));
    const type = $('[name="type"]:checked', f);
    typeEl.textContent = type ? type.closest('label').textContent.trim() : '';
    const taux = p.has('style') ? 0.013 : p.has('correction') ? 0.007 : 0;
    let forfaits = 0;
    if (p.has('epub')) forfaits += 85; else if (p.has('mise-en-page')) forfaits += 45;
    if (p.has('resume')) forfaits += 45;
    if (p.has('compte-rendu')) forfaits += 95;
    const total = mots * taux + forfaits + (taux || forfaits ? 10 : 0);
    if (!mots && taux) { prix.textContent = vide; prix.removeAttribute('data-plein'); detail.textContent = ''; }
    else if (total) {
      prix.textContent = `${D.des} ${euro(Math.round(total * 100) / 100)}`; prix.setAttribute('data-plein', '');
      const parts = [];
      if (taux && mots) parts.push(`${new Intl.NumberFormat('fr-FR').format(mots)} mots × ${String(taux).replace('.', ',')} €`);
      if (forfaits) parts.push(`${D.forfaits} ${euro(forfaits)}`);
      parts.push(`${D.frais} 10 €`);
      detail.textContent = parts.join(' · ') + (total >= 50 && total <= 2000 ? ` · ${D.alma} ${euro(Math.round(total / 3 * 100) / 100)}` : '');
    }
    delai.textContent = type && type.value === 'roman' ? D.delaiRoman : type && type.value === 'memoire' ? D.delaiMemoire : '';
  };
  f.addEventListener('input', calculer); f.addEventListener('change', calculer);
  calculer();
  aller(0);
  /* À l'envoi (simulé), la feuille du récapitulatif se plie en enveloppe. */
  f.addEventListener('submit', () => {
    setTimeout(() => {
      if (!$('[data-message-envoi]', f) || $('[data-message-envoi]', f).hidden) return;
      recap.classList.add('plie');
      if (gsap) gsap.to($('.recap-feuille', recap), { scaleY: 0.34, duration: 0.8, ease: 'power2.inOut' });
    }, 30);
  });
  /* Arrivée depuis un lien avec ?type=… : le choix est déjà fait (socle), le récapitulatif le reprend. */
  setTimeout(calculer, 50);
}

function pageDeGarde() {
  const p = $('[data-garde]');
  if (!p) return;
  unefois($('.normes'), (vite) => {
    if (vite || !gsap || instantane()) return p.classList.add('garde-faite');
    gsap.fromTo($$('.g', p), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.28, ease: 'power2.out', onComplete: () => { p.classList.add('garde-faite'); gsap.set($$('.g', p), { clearProps: 'transform,opacity' }); } });
  }, 'top 65%');
}

function deuxFichiers() {
  const d = $$('.deux-fichiers .doc');
  if (!d.length || !gsap || !ST() || instantane()) return;
  gsap.timeline({ scrollTrigger: { trigger: '.fichiers', start: 'top 85%', end: 'center 55%', scrub: 0.6 } })
    .fromTo(d[0], { x: '30%', rotate: 0 }, { x: '0%', rotate: -5, ease: 'none' }, 0)
    .fromTo(d[1], { x: '-30%', rotate: 0 }, { x: '0%', rotate: 4, ease: 'none' }, 0);
}

/* ——— Démarrage ——— */
demarrer({
  preparer() {
    reglette(); heroVivant();
    pointsDeConduite(); rature(); cercles(); feuilleEnvolee(); guillemets(); soulignement(); miniTest();
    quiz(); devis(); pageDeGarde(); deuxFichiers();
    /* Largeur réelle de la lettre insérée dans le nom de l'intro. */
    const r = $('.ouverture-insere');
    if (r) { r.style.width = 'auto'; const w = r.getBoundingClientRect().width; r.style.width = ''; if (w) r.parentElement.style.setProperty('--insere-l', `${w}px`); }
  },
  /* Intro (moins de 3 s) : la coquille du nom se corrige (le r manquant s'insère sous un signe d'insertion), un trait
     rouge se trace, puis le nom glisse jusqu'à la page de roman et le panneau s'ouvre sur elle. */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    const nom = $('.ouverture-nom'), r = $('.ouverture-insere');
    if (nom && r) {
      const pr = r.getBoundingClientRect(), pn = nom.getBoundingClientRect();
      nom.style.setProperty('--caret-x', `${((pr.left - pn.left) / Math.max(1, pn.width)) * 100}%`);
      tl.call(() => nom.classList.add('caret'), null, 0.15)
        .fromTo(r, { width: 0 }, { width: 'var(--insere-l)', duration: 0.45, ease: 'power2.out' }, 0.35);
    }
    tl.fromTo('.ouverture-trait', { scaleX: 0 }, { scaleX: 1, duration: 0.55 }, 0.55)
      .to('.ouverture-ligne, .ouverture-trait', { opacity: 0, duration: 0.25 }, 1.05);
    versObjet(tl, { a: 1.1, duree: 0.5, ouverture: 0.75 });
    if ($('.hero-accueil')) ouvertureAccueil(tl, 1.55); else ouverturePage(tl, 1.5);
    return tl;
  },
  etatFinal() {
    const s = $('.hero-accueil');
    if (s) s.classList.add('o-fini');
    $$('.sommaire-liste').forEach((x) => x.classList.add('sl-fini'));
    $$('.humain-titre').forEach((x) => x.classList.add('rature-faite'));
    $$('.etapes').forEach((x) => x.classList.add('cercles-faits'));
    $$('.fin-titre').forEach((x) => x.classList.add('souligne-fait'));
    const m = $('main'); if (m) m.classList.add('ouv-fini');
    $$('.garde-page').forEach((x) => x.classList.add('garde-faite'));
    if (gsap) gsap.set('.o-ligne > span, .o-apparait', { clearProps: 'transform,opacity' });
  },
  arrivee() { if ($('.hero-accueil')) ouvertureAccueil(null, 0.15); else ouverturePage(null, 0.1); },
});
