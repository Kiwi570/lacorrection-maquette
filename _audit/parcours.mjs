/* Parcours propres à La Correction : la réglette du moment, le test, le devis en quatre étapes et son prix de départ. */
export default async function ({ contexte, attendrePret, attendre, BASE, R, T }) {
  /* 1. La réglette : au clavier, elle découvre plus ou moins de corrections, et le compte suit. */
  {
    const { ctx, page } = await contexte({ taille: T('1366×768') });
    try {
      await page.goto(BASE + '/', { waitUntil: 'load' });
      await attendrePret(page);
      await page.focus('[data-poignee]');
      await page.keyboard.press('Home'); await attendre(800);
      const zero = await page.textContent('[data-compte-cor]');
      await page.keyboard.press('End'); await attendre(800);
      const tout = await page.textContent('[data-compte-cor]');
      if (zero.trim() !== '0') R.echec('réglette', `à gauche, ${zero} correction(s) affichée(s) au lieu de 0`, { page: '/', taille: '1366×768' });
      if (tout.trim() !== '7') R.echec('réglette', `à droite, ${tout} correction(s) au lieu de 7`, { page: '/', taille: '1366×768' });
    } finally { await ctx.close(); }
  }
  /* 2. Le test : huit réponses justes donnent 8 sur 8 et un bilan. */
  {
    const { ctx, page } = await contexte({ taille: T('390×844') });
    try {
      await page.goto(BASE + '/testez-votre-niveau', { waitUntil: 'load' });
      await attendrePret(page);
      for (let i = 0; i < 8; i++) {
        await page.click(`[data-quiz-q="${i}"] .choix[data-bon="1"]`);
        await attendre(150);
        await page.click('[data-quiz-suivant]');
        await attendre(500);
      }
      const score = (await page.textContent('[data-quiz-score]')).trim();
      const bilan = (await page.textContent('[data-quiz-bilan]')).trim();
      if (score !== '8') R.echec('test', `score affiché ${score} au lieu de 8`, { page: '/testez-votre-niveau', taille: '390×844' });
      if (!bilan) R.echec('test', 'pas de bilan après la dernière question', { page: '/testez-votre-niveau', taille: '390×844' });
    } finally { await ctx.close(); }
  }
  /* 3. Le devis : prix de départ = mots × 0,007 € + 10 € ; avec le style, 0,013 € ; les étapes avancent ; pas de double envoi. */
  {
    const { ctx, page } = await contexte({ taille: T('390×844') });
    try {
      await page.goto(BASE + '/devis?type=memoire', { waitUntil: 'load' });
      await attendrePret(page);
      const memoire = await page.isChecked('[name="type"][value="memoire"]');
      if (!memoire) R.echec('devis', 'le lien ?type=memoire ne présélectionne pas le mémoire', { page: '/devis' });
      await page.click('[data-ef-suiv]'); await attendre(400);
      await page.fill('[name="mots"]', '20000'); await attendre(200);
      const p1 = (await page.textContent('[data-recap-prix]')).replace(/\s/g, ' ');
      if (!/150\s?€/.test(p1)) R.echec('devis', `20 000 mots en correction : « ${p1} » au lieu de dès 150 €`, { page: '/devis', taille: '390×844' });
      await page.check('[name="prestation"][value="style"]'); await attendre(200);
      const p2 = (await page.textContent('[data-recap-prix]')).replace(/\s/g, ' ');
      if (!/270\s?€/.test(p2)) R.echec('devis', `20 000 mots avec le style : « ${p2} » au lieu de dès 270 €`, { page: '/devis', taille: '390×844' });
      await page.click('[data-ef-suiv]'); await attendre(400);
      await page.click('[data-ef-suiv]'); await attendre(400);
      await page.fill('[name="nom"]', 'Claire Essai');
      await page.fill('[name="email"]', 'claire@exemple.fr');
      await page.click('[data-ef-envoi]'); await attendre(300);
      const desactive = await page.isDisabled('[data-ef-envoi]');
      const message = await page.isVisible('[data-message-envoi]');
      if (!desactive) R.echec('devis', 'le bouton d’envoi reste actif après l’envoi (double envoi possible)', { page: '/devis' });
      if (!message) R.echec('devis', 'aucun message « demande simulée » après l’envoi', { page: '/devis' });
    } finally { await ctx.close(); }
  }
}
