/* Prestations et tarifs. Ouverture : grand titre, puis bandeau photo qui s'ouvre comme une page, avec les prix en grand. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'prestations', fichier: 'prestations-tarifs', imagePartage: 'grok/prestations-ouverture-1280.webp' };

const fiche = (c, p, i) => html`
<section class="fiche${i % 2 ? ' fiche--inverse' : ''} conteneur" id="${p.id}">
  ${c.media({ nom: p.image, alt: p.alt, cadrage: p.id === 'correction' ? '40% 72%' : '50% 50%', classe: 'fiche-media', sizes: '(max-width: 760px) 100vw, 46vw', attrs: 'data-fx="parallaxe"' })}
  <div class="fiche-texte">
    <p class="fiche-num">${['I', 'II', 'III'][i]}</p>
    <h2 data-anime="lignes">${p.nom}</h2>
    <p class="fiche-prix" data-prix>${p.prix} <small>${p.unite}</small></p>
    <p data-anime>${p.texte}</p>
    <h3 class="fiche-sous">${c.t('prestations.corrige')}</h3>
    <ul class="coches" data-anime="cascade">${p.liste.map((l) => html`<li>${l}</li>`)}</ul>
    <p class="fiche-livrable"><strong>${c.t('prestations.livrable')}</strong> ${p.livrable}</p>
  </div>
</section>`;

export default (c) => {
  const [p1, p2, p3, p4, p5] = c.donnees.prestations;
  return html`
<section class="p-ouverture" id="debut">
  <div class="conteneur p-ouverture-tete">
    <h1 data-anime="lignes">${c.t('prestations.ouverture.titre')}</h1>
    <div class="p-ouverture-cote">
      <p class="masque-ecran-bas">${c.t('prestations.ouverture.texte')}</p>
      <p class="p-actions">${c.lien('devis', { classe: 'bouton', texte: c.t('prestations.ouverture.action'), attrs: 'data-action-principale' })}</p>
      <p class="p-info" data-info-cle>${c.t('prestations.ouverture.info')}</p>
    </div>
  </div>
  <div class="p-bandeau" data-bandeau>
    ${c.media({ nom: 'grok/prestations-ouverture', alt: c.s('prestations.ouverture.alt'), cadrage: '55% 50%', priorite: true, classe: 'p-bandeau-media', sizes: '100vw', attrs: 'data-iris-centre data-effet="bandeau" data-ouvre' })}
    <ul class="p-prix conteneur" data-visuel>
      <li data-ouvre><strong>${c.t('prestations.ouverture.p1')}</strong><span>${c.t('prestations.ouverture.p1l')}</span></li>
      <li data-ouvre><strong>${c.t('prestations.ouverture.p2')}</strong><span>${c.t('prestations.ouverture.p2l')}</span></li>
      <li data-ouvre><strong>${c.t('prestations.ouverture.p3')}</strong><span>${c.t('prestations.ouverture.p3l')}</span></li>
      <li data-ouvre><strong>${c.t('prestations.ouverture.p4')}</strong><span>${c.t('prestations.ouverture.p4l')}</span></li>
    </ul>
  </div>
</section>

${fiche(c, p1, 0)}
${fiche(c, p2, 1)}
${fiche(c, p3, 2)}

<section class="editoriaux conteneur" id="services-editoriaux">
  ${[p4, p5].map((p, i) => html`<article class="edito" id="${p.id}">
    <div class="edito-visuel" aria-hidden="true" data-visuel>${i === 0
      ? html`<span class="edito-feuillet"><i></i><i></i><i></i><i></i><i></i><i></i></span><span class="edito-mots" data-anime>${c.t('prestations.resumeMots')}</span>`
      : html`<span class="edito-pile"><b></b><b></b><b></b></span>`}</div>
    <p class="fiche-num">${['IV', 'V'][i]}</p>
    <h2 data-anime="lignes">${p.nom}</h2>
    <p class="fiche-prix" data-prix>${p.prix} <small>${p.unite}</small></p>
    <p>${p.texte}</p>
    <ul class="coches">${p.liste.map((l) => html`<li>${l}</li>`)}</ul>
  </article>`)}
</section>

<section class="fichiers fond-papier" id="fichiers">
  <div class="conteneur fichiers-grille">
    <div>
      <h2 data-anime="lignes">${c.t('prestations.fichiers.titre')}</h2>
      <p data-anime>${c.t('prestations.fichiers.texte')}</p>
      <dl class="fichiers-liste" data-anime="cascade">
        <div><dt>${c.t('prestations.fichiers.f1')}</dt><dd>${c.t('prestations.fichiers.f1t')}</dd></div>
        <div><dt>${c.t('prestations.fichiers.f2')}</dt><dd>${c.t('prestations.fichiers.f2t')}</dd></div>
      </dl>
    </div>
    <div class="deux-fichiers" aria-hidden="true" data-visuel>
      <div class="doc doc-suivi" data-effet="deux-fichiers" data-superpose><span class="doc-nom">${c.t('prestations.fichiers.n1')}</span><i></i><i class="r"></i><i></i><i class="r c"></i><i></i><i></i><i class="r"></i><i></i><i class="j"></i><i></i></div>
      <div class="doc doc-vierge" data-effet="deux-fichiers" data-superpose><span class="doc-nom">${c.t('prestations.fichiers.n2')}</span><i></i><i></i><i></i><i class="c"></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
    </div>
  </div>
</section>

<section class="conditions conteneur" id="conditions">
  <h2 data-anime="lignes">${c.t('prestations.conditions.titre')}</h2>
  <dl class="conditions-grille" data-anime="cascade">
    ${['frais', 'delais', 'paiement', 'alma', 'confidentialite'].map((k) => html`<div><dt>${c.t(`prestations.conditions.${k}`)}</dt><dd>${c.t(`prestations.conditions.${k}T`)}</dd></div>`)}
  </dl>
</section>

<section class="faq-page conteneur" id="questions">
  <h2 data-anime="lignes">${c.t('prestations.faq.titre')}</h2>
  <div class="faq-liste" data-anime="cascade">
    ${c.donnees.faq.map((f) => html`<details class="faq-item"><summary>${f.q}</summary><p>${f.r}</p></details>`)}
  </div>
</section>

<section class="fin-courte conteneur" id="fin">
  <div class="fin-courte-carte">
    <div>
      <h2 data-anime="lignes">${c.t('prestations.fin.titre')}</h2>
      <p>${c.t('prestations.fin.texte')}</p>
    </div>
    ${c.lien('devis', { classe: 'bouton', texte: c.t('prestations.fin.action') })}
  </div>
</section>
`;
};
