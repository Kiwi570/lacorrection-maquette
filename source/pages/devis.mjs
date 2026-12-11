/* Devis et contact. Ouverture : le formulaire en quatre étapes à côté du texte, et le prix de départ indicatif
   calculé en direct dans le récapitulatif. À l'envoi (simulé), la feuille du récapitulatif se plie en enveloppe. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'devis', fichier: 'devis', imagePartage: 'grok/devis-ouverture-640.webp' };

const radio = (c, nom, valeur, cle, coche) => html`<label class="option"><input type="radio" name="${nom}" value="${valeur}"${coche ? html` checked` : ''}><span>${c.t(cle)}</span></label>`;
const case_ = (c, valeur, cle, coche) => html`<label class="option"><input type="checkbox" name="prestation" value="${valeur}"${coche ? html` checked` : ''}><span>${c.t(cle)}</span></label>`;

export default (c) => html`
<section class="d-ouverture" id="debut">
  <div class="d-ouverture-texte">
    <h1 data-anime="lignes">${c.t('devis.ouverture.titre')}</h1>
    <p class="masque-ecran-bas">${c.t('devis.ouverture.texte')}</p>
    <p class="p-actions"><a class="lien-fleche" href="#formulaire" data-action-principale data-sans-transition>${c.t('devis.ouverture.action')}</a></p>
    <p class="p-info" data-info-cle>${c.t('devis.ouverture.info')}</p>
  </div>

  <div class="d-formulaire" id="formulaire" data-iris-centre>
    <form class="etapes-form" data-ouvre data-formulaire data-etapes action="#" novalidate data-message-envoye="${c.s('devis.form.envoye')}">
      <p class="ef-compte" aria-live="polite">${c.t('devis.form.etape')} <span data-ef-n>1</span> ${c.t('devis.form.sur')} 4 · <span data-ef-titre>${c.t('devis.form.e1')}</span></p>
      <div class="ef-barre" aria-hidden="true"><span data-ef-barre></span></div>

      <fieldset class="ef-etape" data-etape="1" data-titre="${c.s('devis.form.e1')}">
        <legend>${c.t('devis.form.type')}</legend>
        <div class="options">
          ${radio(c, 'type', 'roman', 'devis.form.typeRoman', true)}
          ${radio(c, 'type', 'memoire', 'devis.form.typeMemoire')}
          ${radio(c, 'type', 'autre', 'devis.form.typeAutre')}
        </div>
        <div class="champ"><label for="f-intitule">${c.t('devis.form.intitule')}</label><input id="f-intitule" name="intitule" autocomplete="off"></div>
      </fieldset>

      <fieldset class="ef-etape" data-etape="2" data-titre="${c.s('devis.form.e2')}" hidden>
        <legend class="visuellement-cache">${c.t('devis.form.e2')}</legend>
        <div class="champ"><label for="f-mots">${c.t('devis.form.mots')}</label><input id="f-mots" name="mots" type="number" inputmode="numeric" min="100" step="100" placeholder="70000" required aria-describedby="f-mots-aide"><p class="aide" id="f-mots-aide">${c.t('devis.form.motsAide')}</p></div>
        <p class="ef-label">${c.t('devis.form.prestation')}</p>
        <div class="options options--cases">
          ${case_(c, 'correction', 'devis.form.pCorrection', true)}
          ${case_(c, 'style', 'devis.form.pStyle')}
          ${case_(c, 'mise-en-page', 'devis.form.pMise')}
          ${case_(c, 'epub', 'devis.form.pEpub')}
          ${case_(c, 'resume', 'devis.form.pResume')}
          ${case_(c, 'compte-rendu', 'devis.form.pCompte')}
        </div>
      </fieldset>

      <fieldset class="ef-etape" data-etape="3" data-titre="${c.s('devis.form.e3')}" hidden>
        <legend class="visuellement-cache">${c.t('devis.form.e3')}</legend>
        <div class="champ"><label for="f-echeance">${c.t('devis.form.echeance')}</label><input id="f-echeance" name="echeance" type="date"></div>
        <div class="champ"><label for="f-extrait">${c.t('devis.form.extrait')}</label><input id="f-extrait" name="extrait" type="file" accept=".doc,.docx" aria-describedby="f-extrait-aide"><p class="aide" id="f-extrait-aide">${c.t('devis.form.extraitAide')}</p></div>
      </fieldset>

      <fieldset class="ef-etape" data-etape="4" data-titre="${c.s('devis.form.e4')}" hidden>
        <legend class="visuellement-cache">${c.t('devis.form.e4')}</legend>
        <div class="champ"><label for="f-nom">${c.t('devis.form.nom')}</label><input id="f-nom" name="nom" autocomplete="name" required></div>
        <div class="champ"><label for="f-email">${c.t('devis.form.email')}</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
        <div class="champ"><label for="f-message">${c.t('devis.form.message')}</label><textarea id="f-message" name="message" rows="3"></textarea></div>
        <p class="mention-donnees">${c.t('devis.form.donnees')}</p>
      </fieldset>

      <div class="ef-boutons">
        <button type="button" class="bouton bouton--contour" data-ef-prec hidden>${c.t('devis.form.precedent')}</button>
        <button type="button" class="bouton" data-ef-suiv>${c.t('devis.form.suivant')}</button>
        <button type="submit" class="bouton" data-ef-envoi hidden>${c.t('devis.form.envoyer')}</button>
      </div>
      <p data-message-envoi role="status" tabindex="-1" hidden data-texte="${c.s('devis.form.envoye')}"></p>
    </form>

    <aside class="recap" data-recap aria-label="${c.s('devis.form.recap')}" data-des="${c.s('devis.form.des')}" data-forfaits="${c.s('devis.form.forfaits')}" data-frais="${c.s('devis.form.frais')}" data-alma="${c.s('devis.form.recapAlma')}" data-delai-roman="${c.s('devis.form.delaiRoman')}" data-delai-memoire="${c.s('devis.form.delaiMemoire')}">
      <div class="recap-feuille" data-effet="pli" data-ouvre>
        <p class="recap-titre">${c.t('devis.form.recap')}</p>
        <p class="recap-ligne" data-recap-type></p>
        <p class="recap-label">${c.t('devis.form.recapPrix')}</p>
        <p class="recap-prix" data-prix><span data-recap-prix>${c.t('devis.form.recapVide')}</span></p>
        <p class="recap-detail" data-recap-detail></p>
        <p class="recap-detail" data-recap-delai></p>
        <p class="recap-note">${c.t('devis.form.recapNote')}</p>
      </div>
      <span class="recap-rabat" aria-hidden="true"></span>
    </aside>
  </div>
</section>

<section class="d-contact conteneur" id="contact">
  ${c.media({ nom: 'grok/devis-ouverture', alt: c.s('devis.contact.alt'), cadrage: '50% 55%', classe: 'd-contact-media', sizes: '(max-width: 760px) 100vw, 38vw', attrs: 'data-anime="rideau"' })}
  <div>
    <h2 data-anime="lignes">${c.t('devis.contact.titre')}</h2>
    <p data-anime>${c.t('devis.contact.texte')}</p>
    <dl class="d-infos" data-anime="cascade">
      <div><dt>${c.t('devis.contact.email')}</dt><dd><a href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></dd></div>
      <div><dt>${c.t('devis.contact.reponse')}</dt><dd>${c.t('devis.contact.reponseT')}</dd></div>
      <div><dt>${c.t('devis.contact.zone')}</dt><dd>${c.t('devis.contact.zoneT')}</dd></div>
    </dl>
  </div>
</section>

<section class="ensuite fond-papier" id="ensuite">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('devis.ensuite.titre')}</h2>
    <ol class="ensuite-liste" data-anime="cascade" data-visuel>
      <li>${c.t('devis.ensuite.e1')}</li>
      <li>${c.t('devis.ensuite.e2')}</li>
      <li>${c.t('devis.ensuite.e3')}</li>
    </ol>
  </div>
</section>
`;
