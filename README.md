# La Correction — maquette v2

Maquette du futur site de La Correction (www.lacorrection.fr), direction « Le texte reste le vôtre ».
En ligne : https://lacorrection-maquette.vercel.app (non indexée par Google).

## Pages

- **Accueil** : un hero photo plein écran, puis le moment (une page de roman et sa réglette, qui montre le suivi des modifications), les cinq prestations en sommaire, le correcteur, la méthode en quatre temps, le devis en quatre chiffres, l'avis de Claire P., les mémoires et thèses, une question du test, une FAQ courte, l'appel final.
- **Prestations et tarifs** : les cinq prestations, les deux fichiers livrés, frais, délais et paiement, la FAQ (13 questions).
- **Mémoires et thèses** : travaux corrigés, ce qui est fait et ce qui ne l'est pas, normes de l'établissement, délais.
- **Testez votre niveau** : 8 questions de démonstration avec explication, score et bilan.
- **Devis et contact** : formulaire en quatre étapes avec prix de départ indicatif, contact par écrit.
- **404** : « Coquille ! ».

Pages du site actuel non reprises dans la v1 (disponibles en v2) : Articles et conseils (24 articles), pages détaillées des prestations (correction approfondie, amélioration stylistique, mise en page, services éditoriaux), correction de manuscrit, CGV, mentions légales et politique de confidentialité.

## Ce que le client doit fournir (à compléter)

| Élément | Où | État |
|---|---|---|
| Mentions légales (éditeur : EI La Correction, SIRET 844 997 726 00030, directeur de publication ; hébergeur : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis, adresse vérifiée le 11 décembre 2026 dans les conditions de Vercel) | pied de page | à compléter |
| Politique de confidentialité | pied de page, formulaire de devis | à compléter |
| Conditions générales | pied de page | à compléter |
| Photo du correcteur (Florian Lebel), pour la section « Relu par un correcteur » | accueil | à fournir |
| Lien vérifiable vers la note de 4,9/5 sur Trustpilot | accueil, mémoires | à fournir |
| Les 25 questions réelles du test d'orthographe (la maquette en montre 8, écrites pour la démonstration) | Testez votre niveau | à fournir |
| La grille dégressive des tarifs (la maquette calcule seulement un prix de départ, au tarif « à partir de ») | devis | à fournir |
| Le délai du devis à afficher : « sous 24 h ouvrables » (pages) ou « en moins de deux heures » (description du site actuel) | partout | à confirmer |
| La longueur du compte rendu éditorial : « 3 à 5 pages » (prestations) ou « 2 à 4 pages » (correction de manuscrit) ; la maquette ne l'affiche pas | prestations | à confirmer |
| Autres témoignages réels, avec l'accord de leurs auteurs | accueil | facultatif |

## Illustrations générées

Quinze images ont été créées par IA (Grok) : hero de l'accueil (ordinateur et téléphone), bureau du correcteur, pile de manuscrits, roman imprimé, crayon et gomme, mémoires reliés, appel final, ouverture des prestations, trois images de fiches, ouverture des mémoires, enveloppe du devis, page 404. Chacune porte la mention « Illustration générée », **à garder sur le site final**. Aucune ne montre une personne, un lieu réel, un produit ou un document du client.

L'extrait de roman de l'accueil (Léna, Paul) et les huit questions du test sont écrits pour la maquette ; ils sont signalés comme démonstration à l'écran.

## À retirer à la mise en ligne définitive

- La consigne `noindex` (balise robots dans les pages, en-tête X-Robots-Tag dans `vercel.json`).
- Les formulaires simulés (devis, test) : à brancher sur un vrai envoi.
- Les mentions « à compléter » du pied de page, une fois les textes fournis.
- Les mentions « Extrait de démonstration » et « Échantillon de démonstration », une fois les vrais contenus posés.

## Technique

Site statique (HTML, CSS, JavaScript), sans étape de construction. Les pages sont générées depuis `donnees/` par `node outils/generer.mjs`. Polices hébergées (Literata, Public Sans). GSAP pour les animations.
