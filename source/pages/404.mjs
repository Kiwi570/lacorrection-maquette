/* Page 404 : « Coquille ! », avec son image. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', partage: false };

export default (c) => html`
<section class="introuvable" id="debut">
  <div class="introuvable-texte">
    <h1 data-anime="lignes">${c.t('introuvable.titre')}</h1>
    <p data-anime data-info-cle>${c.t('introuvable.texte')}</p>
    <p data-anime>${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })}</p>
  </div>
  ${c.media({ nom: 'grok/404', alt: c.s('introuvable.alt'), cadrage: '74% 40%', priorite: true, classe: 'introuvable-media', sizes: '(max-width: 760px) 100vw, 55vw', attrs: 'data-fx="zoom" data-iris-centre' })}
</section>
`;
