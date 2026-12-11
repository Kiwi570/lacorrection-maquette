/* Mémoires et thèses. Ouverture scindée : le texte à gauche, le mémoire relié à droite, qui se pose. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'memoires', fichier: 'memoires-theses', imagePartage: 'grok/memoires-ouverture-1280.webp' };

export default (c) => html`
<section class="m-ouverture" id="debut">
  <div class="m-ouverture-texte">
    <p class="surtitre masque-ecran-bas">${c.t('memoires.ouverture.surtitre')}</p>
    <h1 data-anime="lignes">${c.t('memoires.ouverture.titre')}</h1>
    <p class="m-intro masque-ecran-bas">${c.t('memoires.ouverture.texte')}</p>
    <p class="p-actions">${c.lien('devis', { params: 'type=memoire', classe: 'bouton', texte: c.t('memoires.ouverture.action'), attrs: 'data-action-principale' })}</p>
    <p class="p-info" data-info-cle>${c.t('memoires.ouverture.info')}</p>
  </div>
  ${c.media({ nom: 'grok/memoires-ouverture', alt: c.s('memoires.ouverture.alt'), cadrage: '50% 60%', priorite: true, classe: 'm-ouverture-media', sizes: '(max-width: 760px) 100vw, 46vw', attrs: 'data-iris-centre data-effet="pose" data-ouvre' })}
</section>

<section class="travaux conteneur" id="travaux">
  <div>
    <h2 data-anime="lignes">${c.t('memoires.travaux.titre')}</h2>
    <p data-anime>${c.t('memoires.travaux.texte')}</p>
  </div>
  <ul class="etiquettes" data-anime="cascade" data-visuel>${c.donnees.travaux.map((t) => html`<li>${t}</li>`)}</ul>
</section>

<section class="perimetre fond-papier" id="perimetre">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('memoires.perimetre.titre')}</h2>
    <div class="perimetre-grille" data-anime="cascade" data-visuel>
      <div class="perimetre-col perimetre-oui">
        <h3>${c.t('memoires.perimetre.fait')}</h3>
        <ul class="coches"><li>${c.t('memoires.perimetre.f1')}</li><li>${c.t('memoires.perimetre.f2')}</li><li>${c.t('memoires.perimetre.f3')}</li><li>${c.t('memoires.perimetre.f4')}</li></ul>
      </div>
      <div class="perimetre-col perimetre-non">
        <h3>${c.t('memoires.perimetre.pasFait')}</h3>
        <ul class="croix"><li>${c.t('memoires.perimetre.n1')}</li><li>${c.t('memoires.perimetre.n2')}</li><li>${c.t('memoires.perimetre.n3')}</li></ul>
      </div>
    </div>
  </div>
</section>

<section class="normes conteneur" id="normes">
  <div class="normes-texte">
    <h2 data-anime="lignes">${c.t('memoires.normes.titre')}</h2>
    <p data-anime>${c.t('memoires.normes.texte')}</p>
    <p class="demo" data-anime>${c.t('memoires.normes.legende')}</p>
  </div>
  <div class="garde" aria-hidden="true" data-visuel>
    <div class="garde-page" data-garde>
      <span class="g g1" data-effet="page-de-garde">${c.t('memoires.normes.garde1')}</span>
      <span class="g g2" data-effet="page-de-garde">${c.t('memoires.normes.garde2')}</span>
      <span class="g g3" data-effet="page-de-garde">${c.t('memoires.normes.garde3')}</span>
      <span class="g g4" data-effet="page-de-garde">${c.t('memoires.normes.garde4')}</span>
      <span class="g g5" data-effet="page-de-garde">${c.t('memoires.normes.garde5')}</span>
      <span class="g g6" data-effet="page-de-garde">${c.t('memoires.normes.garde6')}</span>
    </div>
  </div>
</section>

<section class="delais-m conteneur" id="delais">
  <div>
    <h2 data-anime="lignes">${c.t('memoires.delais.titre')}</h2>
    <p data-anime>${c.t('memoires.delais.texte')}</p>
  </div>
  <ul class="avis-chiffres" data-anime="cascade" data-visuel>
    <li><strong>${c.t('memoires.delais.note')}</strong><span>${c.t('memoires.delais.noteLegende')}</span></li>
    <li><strong>${c.t('memoires.delais.auteurs')}</strong><span>${c.t('memoires.delais.auteursLegende')}</span></li>
  </ul>
</section>

<section class="fin-courte conteneur" id="fin">
  <div class="fin-courte-carte fin-courte-carte--ligne">
    <h2 data-anime="lignes">${c.t('memoires.fin.titre')}</h2>
    ${c.lien('devis', { params: 'type=memoire', classe: 'bouton', texte: c.t('memoires.fin.action') })}
  </div>
</section>
`;
