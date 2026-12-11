/* Testez votre niveau. L'ouverture est le test lui-même : une question à la fois, une explication après chaque réponse. */
import { html, brut } from '../../outils/gabarit.mjs';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const page = { cle: 'test', fichier: 'testez-votre-niveau', imagePartage: 'grok/prestation-correction-1168.webp' };

export default (c) => {
  const q = c.donnees.quiz;
  return html`
<section class="t-ouverture" id="debut">
  <div class="t-ouverture-texte">
    <h1 data-anime="lignes">${c.t('test.ouverture.titre')}</h1>
    <p class="masque-ecran-bas">${c.t('test.ouverture.texte')}</p>
    <p class="p-actions"><a class="bouton" href="#quiz" data-action-principale data-sans-transition>${c.t('test.ouverture.action')}</a></p>
    <p class="p-info" data-info-cle>${c.t('test.ouverture.info')}</p>
  </div>
  <div class="quiz" id="quiz" data-quiz data-iris-centre data-effet="quiz" data-visuel data-resultat="${c.s('test.quiz.resultat')}" data-ouvre>
    <div class="quiz-tete">
      <p class="quiz-compte"><span data-quiz-n>1</span> ${c.t('test.quiz.sur')} ${q.length}</p>
      <div class="quiz-barre" aria-hidden="true"><span data-quiz-barre></span></div>
    </div>
    <ol class="quiz-questions">
      ${q.map((x, i) => html`<li class="quiz-q" data-quiz-q="${i}"${i ? html` hidden` : ''}>
        <p class="quiz-famille">${x.famille}</p>
        <p class="quiz-phrase">${x.avant}${x.apres ? html` <span class="quiz-trou" data-quiz-trou>…</span> ` : ''}${x.apres}</p>
        <div class="quiz-choix" data-typo-ignorer role="group" aria-label="${c.s('test.quiz.question')} ${i + 1}">
          ${x.choix.map((ch, k) => html`<button type="button" class="choix" data-choix="${k}" data-bon="${k === x.bon ? '1' : '0'}">${brut(esc(ch))}</button>`)}
        </div>
        <div class="quiz-explication" data-quiz-explication aria-live="polite" hidden><p><strong data-quiz-verdict></strong> ${x.explication}</p></div>
      </li>`)}
    </ol>
    <div class="quiz-resultat" data-quiz-resultat hidden aria-live="polite" data-bilans="${JSON.stringify([c.s('test.quiz.bilan0'), c.s('test.quiz.bilan1'), c.s('test.quiz.bilan2'), c.s('test.quiz.bilan3')])}" data-bonne="${c.s('test.quiz.bonne')}" data-mauvaise="${c.s('test.quiz.mauvaise')}">
      <p class="quiz-score-titre">${c.t('test.quiz.score')}</p>
      <p class="quiz-score"><span data-quiz-score>0</span> / ${q.length}</p>
      <p data-quiz-bilan></p>
      <p class="quiz-fin-actions">${c.lien('devis', { classe: 'bouton', texte: c.t('test.quiz.devis') })} <button type="button" class="lien-fleche lien-bouton" data-quiz-recommencer>${c.t('test.quiz.recommencer')}</button></p>
    </div>
    <div class="quiz-pied">
      <button type="button" class="bouton" data-quiz-suivant hidden>${c.t('test.quiz.suivante')}</button>
      <p class="demo">${c.t('test.quiz.demo')}</p>
    </div>
  </div>
</section>

<section class="familles conteneur" id="familles">
  <div>
    <h2 data-anime="lignes">${c.t('test.familles.titre')}</h2>
    <p data-anime>${c.t('test.familles.texte')}</p>
  </div>
  <ol class="familles-liste" data-anime="cascade" data-visuel>
    ${c.donnees.familles.map((f, i) => html`<li><span class="fam-num">${i + 1}</span><strong>${f.nom}</strong><span>${f.exemple}</span></li>`)}
  </ol>
</section>

<section class="fin-courte conteneur" id="fin">
  <div class="fin-courte-carte">
    <div>
      <h2 data-anime="lignes">${c.t('test.fin.titre')}</h2>
      <p>${c.t('test.fin.texte')}</p>
    </div>
    ${c.lien('devis', { classe: 'bouton', texte: c.t('test.fin.action') })}
  </div>
</section>
`;
};
