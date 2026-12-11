/* Accueil de La Correction. Le moment (data-moment) est dans l'ouverture : une page de roman dont la réglette
   découvre le suivi des modifications. Ordre des sections : ce que le visiteur cherche, dans l'ordre (relevé). */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'grok/accueil-hero-1280.webp' };

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* Un jeton de l'extrait : texte, correction (faux / juste) ou commentaire. Les deux versions d'une correction
   partagent la même cellule de grille : les deux calques ont exactement les mêmes lignes. */
function jeton(c, j, calque) {
  if (typeof j === 'string') return html`${j}`;
  if (j.mot) {
    return html`<span class="m-com"${calque === 'suivi' ? brut(' data-com') : ''}>${j.mot}</span>`;
  }
  /* Le mot fautif garde sa faute : pas de typographie automatique (brut). */
  return html`<span class="m-cor" data-n="${j.n}"${calque === 'suivi' ? brut(` data-juste="${esc(j.juste)}"`) : ''}><span class="m-faux">${brut(esc(j.faux))}</span><span class="m-juste">${j.juste}</span></span>`;
}
const calque = (c, nom) => c.donnees.moment.paragraphes.map((p) => html`<p>${p.map((j) => jeton(c, j, nom))}</p>`);

const corrections = (c) => c.donnees.moment.paragraphes.flat().filter((j) => typeof j === 'object');

export default (c) => html`
<section class="hero-accueil" id="debut">
  ${c.media({ nom: 'grok/accueil-hero', alt: c.s('accueil.ouverture.alt'), cadrage: '68% 55%', cadrageMobile: '50% 70%', priorite: true, classe: 'hero-media', sizes: '100vw', attrs: 'data-iris-centre data-fx="parallaxe" data-fx-force="8"' })}
  <canvas class="hero-poussiere" data-poussiere aria-hidden="true" data-audit-ignorer></canvas>
  <div class="hero-texte">
    <p class="surtitre o-apparait masque-ecran-bas">${c.t('accueil.ouverture.surtitre')}</p>
    <h1 class="ouverture-titre" data-anime="gsap"><span class="o-ligne"><span>${c.t('accueil.ouverture.titre1')}</span></span> <span class="o-ligne"><span><em>${c.t('accueil.ouverture.titre2')}</em></span></span></h1>
    <p class="ouverture-intro o-apparait masque-ecran-bas">${c.t('accueil.ouverture.texte')}</p>
    <p class="ouverture-actions o-apparait">
      ${c.lien('devis', { classe: 'bouton', texte: c.t('accueil.ouverture.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      ${c.lien('prestations', { classe: 'lien-fleche masque-ecran-bas', texte: c.t('accueil.ouverture.action2') })}
    </p>
    <p class="ouverture-info o-apparait" data-info-cle>${c.t('accueil.ouverture.info')}</p>
  </div>
</section>

<section class="moment" id="page-corrigee" data-moment data-effet="reglette">
  <div class="moment-texte">
    <p class="surtitre">${c.t('accueil.moment.surtitre')}</p>
    <h2 data-anime="lignes">${c.t('accueil.moment.titreVisible')}</h2>
    <p data-anime>${c.t('accueil.moment.intro')}</p>
  </div>

  <div class="feuille-zone">
    <div class="feuille" data-feuille data-visuel>
      <div class="feuille-etiquettes" aria-hidden="true"><span class="et-suivi">${c.t('accueil.moment.suivi')}</span><span class="et-vierge">${c.t('accueil.moment.vierge')}</span></div>
      <div class="feuille-corps">
        <p class="feuille-chapitre">${c.t('accueil.moment.chapitre')}</p>
        <div class="feuille-texte" data-feuille-texte>
          <div class="calque calque-vierge">${calque(c, 'vierge')}</div>
          <div class="calque calque-suivi" aria-hidden="true" data-superpose data-typo-ignorer>${calque(c, 'suivi')}</div>
          <span class="reglette" data-reglette aria-hidden="true"></span>
        </div>
        <p class="feuille-folio" aria-hidden="true">${c.t('accueil.moment.folio')}</p>
      </div>
      <button type="button" class="reglette-poignee" data-poignee aria-label="${c.s('accueil.moment.poignee')}"><span aria-hidden="true"></span></button>
    </div>
    <div class="marge" data-marge>
      <p class="marge-compte" aria-live="polite"><strong data-compte-cor>0</strong> ${c.t('accueil.moment.corrections')} · <strong data-compte-com>0</strong> ${c.t('accueil.moment.commentaire')} <span>${c.t('accueil.moment.compte')}</span></p>
      <ol class="marge-liste">
        ${corrections(c).map((j) => j.mot
          ? html`<li class="marge-com" data-marge-com><span class="marge-num" aria-hidden="true">✎</span>${j.commentaire}</li>`
          : html`<li data-marge-n="${j.n}"><span class="marge-num">${j.n}</span><span><s data-typo-ignorer>${brut(esc(j.faux))}</s> → ${j.juste}<br><small>${j.regle}</small></span></li>`)}
      </ol>
      <p class="marge-legende">${c.t('accueil.moment.legende')} <span class="demo">${c.t('accueil.moment.note')}</span></p>
    </div>
  </div>
</section>

<section class="sommaire conteneur" id="prestations">
  <div class="sommaire-tete">
    <h2 data-anime="lignes">${c.t('accueil.sommaire.titre')}</h2>
    <p data-anime>${c.t('accueil.sommaire.texte')}</p>
    ${c.media({ nom: 'grok/accueil-pile', alt: c.s('accueil.sommaire.alt'), cadrage: '50% 55%', classe: 'sommaire-media', sizes: '(max-width: 860px) 100vw, 32vw', attrs: 'data-anime="rideau"' })}
  </div>
  <ol class="sommaire-liste" data-visuel data-effet="points-de-conduite">
    ${c.donnees.prestations.map((p, i) => html`<li style="--i:${i}">
      <a href="${c.url('prestations', p.id)}" data-libelle="${c.libelle('prestations')}">
        <span class="sl-num" aria-hidden="true">${['I', 'II', 'III', 'IV', 'V'][i]}</span>
        <span class="sl-nom"><strong>${p.nom}</strong><small>${p.court}</small></span>
        <span class="sl-points" aria-hidden="true"></span>
        <span class="sl-prix" data-prix>${p.prix}<small>${p.unite}</small></span>
      </a>
    </li>`)}
  </ol>
  <p class="sommaire-pied" data-anime><span>${c.t('accueil.sommaire.frais')}</span> ${c.lien('prestations', { classe: 'lien-fleche', texte: c.t('accueil.sommaire.lien') })}</p>
</section>

<section class="humain" id="correcteur">
  ${c.media({ nom: 'grok/bureau-correcteur', alt: c.s('accueil.humain.alt'), cadrage: '45% 60%', classe: 'humain-media', sizes: '(max-width: 760px) 100vw, 42vw', attrs: 'data-anime="rideau"' })}
  <div class="humain-texte">
    <h2 class="humain-titre" data-effet="rature"><span class="ht-l">${c.t('accueil.humain.titre1')}</span> <span class="ht-l">${c.t('accueil.humain.titre2')} <span class="rature" data-rature>${c.t('accueil.humain.titre3')}</span>.</span></h2>
    <p data-anime>${c.t('accueil.humain.texte')}</p>
    <ul class="coches" data-anime="cascade">
      <li>${c.t('accueil.humain.p1')}</li>
      <li>${c.t('accueil.humain.p2')}</li>
      <li>${c.t('accueil.humain.p3')}</li>
      <li>${c.t('accueil.humain.p4')}</li>
    </ul>
  </div>
</section>

<section class="methode conteneur" id="methode">
  <div class="methode-tete">
    <h2 data-anime="lignes">${c.t('accueil.methode.titre')}</h2>
    <p data-anime>${c.t('accueil.methode.texte')}</p>
  </div>
  <ol class="etapes" data-effet="cercles" data-visuel>
    ${c.donnees.etapes.map((e, i) => html`<li class="etape">
      <span class="etape-num"><span>${i + 1}</span><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M33 7c-14 0-26 10-26 25 0 14 11 25 25 25 15 0 25-11 25-25 0-12-8-22-20-24-6-1-12 1-16 4"/></svg></span>
      <h3>${e.titre}</h3>
      <p>${e.texte}</p>
    </li>`)}
  </ol>
</section>

<section class="chiffres-devis fond-papier" id="devis-chiffres">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('accueil.devis.titre')}</h2>
    <ul class="chiffres-liste" data-anime="cascade" data-visuel>
      <li><strong>${c.t('accueil.devis.c1')}</strong><span>${c.t('accueil.devis.c1l')}</span></li>
      <li><strong><span data-compteur="24">24</span> h</strong><span>${c.t('accueil.devis.c2l')}</span></li>
      <li><strong>${c.t('accueil.devis.c3')}</strong><span>${c.t('accueil.devis.c3l')}</span></li>
      <li class="chiffre-feuille" data-effet="feuille-envolee"><strong>${c.t('accueil.devis.c4')}</strong><span>${c.t('accueil.devis.c4l')}</span><i class="feuille-mini" aria-hidden="true"></i></li>
    </ul>
    <p data-anime>${c.lien('devis', { classe: 'bouton', texte: c.t('accueil.devis.action') })}</p>
  </div>
</section>

<section class="avis conteneur" id="avis">
  ${c.media({ nom: 'grok/accueil-livre', alt: c.s('accueil.avis.alt'), cadrage: '50% 50%', classe: 'avis-media', sizes: '(max-width: 860px) 100vw, 38vw', attrs: 'data-fx="parallaxe"' })}
  <div class="avis-corps">
    <figure class="avis-citation" data-effet="guillemets">
      <blockquote><span class="gu gu-o" aria-hidden="true">«</span><p>${c.t('accueil.avis.citation')}</p><span class="gu gu-f" aria-hidden="true">»</span></blockquote>
      <figcaption>${c.t('accueil.avis.auteur')}, ${c.t('accueil.avis.date')}</figcaption>
    </figure>
    <ul class="avis-chiffres" data-anime="cascade" data-visuel>
      <li><strong>${c.t('accueil.avis.note')}</strong><span>${c.t('accueil.avis.noteLegende')}</span></li>
      <li><strong>${c.t('accueil.avis.auteurs')}</strong><span>${c.t('accueil.avis.auteursLegende')}</span></li>
    </ul>
  </div>
</section>

<section class="bande-memoires" id="memoires">
  ${c.media({ nom: 'grok/memoires-bandeau', alt: c.s('accueil.memoires.alt'), cadrage: '62% 55%', classe: 'bande-media', sizes: '100vw', attrs: 'data-fx="parallaxe"' })}
  <div class="bande-carte">
    <p class="surtitre">${c.t('accueil.memoires.surtitre')}</p>
    <h2 data-anime="lignes">${c.t('accueil.memoires.titre')}</h2>
    <p data-anime>${c.t('accueil.memoires.texte')}</p>
    <p data-anime>${c.lien('memoires', { classe: 'bouton bouton--contour', texte: c.t('accueil.memoires.lien') })}</p>
  </div>
</section>

<section class="mini-test conteneur" id="test">
  <div class="mini-test-tete">
    <h2 data-anime="lignes">${c.t('accueil.test.titre')}</h2>
    <p data-anime>${c.t('accueil.test.texte')}</p>
    ${c.media({ nom: 'grok/accueil-crayon', alt: c.s('accueil.test.alt'), cadrage: '50% 55%', classe: 'mini-test-media', sizes: '(max-width: 860px) 100vw, 30vw', attrs: 'data-anime="rideau"' })}
  </div>
  <div class="mini-test-carte" data-mini-test data-anime data-effet="mini-test" data-visuel data-bon="${c.s('accueil.test.bon')}" data-rate="${c.s('accueil.test.rate')}">
    <p class="mt-phrase">${c.t('accueil.test.phrase1')} <span class="mt-trou" data-mt-trou>…</span> ${c.t('accueil.test.phrase2')}</p>
    <div class="mt-choix">
      <button type="button" class="choix" data-mt-choix="bon">${c.t('accueil.test.choix1')}</button>
      <button type="button" class="choix" data-mt-choix="faux">${c.t('accueil.test.choix2')}</button>
    </div>
    <p class="mt-reponse" data-mt-reponse aria-live="polite" hidden><strong data-mt-verdict></strong> ${c.t('accueil.test.explication')}</p>
    <p>${c.lien('test', { classe: 'lien-fleche', texte: c.t('accueil.test.lien') })}</p>
  </div>
</section>

<section class="faq-courte conteneur" id="questions">
  <h2 data-anime="lignes">${c.t('accueil.faq.titre')}</h2>
  <div class="faq-liste" data-anime="cascade">
    ${c.donnees.faq.filter((f) => f.accueil).map((f) => html`<details class="faq-item"><summary>${f.q}</summary><p>${f.r}</p></details>`)}
  </div>
  <p data-anime>${c.lien('prestations', { ancre: 'questions', classe: 'lien-fleche', texte: c.t('accueil.faq.lien') })}</p>
</section>

<section class="fin fond-nuit" id="fin">
  ${c.media({ nom: 'grok/appel-nuit', alt: c.s('accueil.fin.alt'), cadrage: '70% 55%', cadrageMobile: '72% 50%', classe: 'fin-media', sizes: '100vw', attrs: 'data-fx="zoom"' })}
  <div class="fin-texte conteneur">
    <h2 class="fin-titre" data-effet="soulignement"><span>${c.t('accueil.fin.titre1')}</span> <span class="souligne">${c.t('accueil.fin.titre2')}</span></h2>
    <p data-anime>${c.t('accueil.fin.texte')}</p>
    <p data-anime class="fin-actions">${c.lien('devis', { classe: 'bouton', texte: c.t('accueil.fin.action') })} <a class="fin-mail" href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></p>
  </div>
</section>
`;
