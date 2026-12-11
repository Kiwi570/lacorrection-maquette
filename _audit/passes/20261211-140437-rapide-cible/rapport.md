# Rapport d’audit

Projet : `lacorrection-maquette` · 11/12/2026 14:08:48 · 4 min · 5 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /,/prestations-tarifs,/memoires-theses,/test-orthographe,/devis,/404

## Résumé

- Statut : **6 échec(s)**
- Passe : `20261211-140437-rapide-cible` · version ?v=1
- Échecs : **6**
- À regarder : **32**
- Non lancé : **10**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (4), intro vers l’objet (1), moment de l’accueil (1), mesures (30), films d’ouverture (8), films de transition (8), bords de l’écran (4), intro accélérable et passable (6)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261211-140419-rapide | rapide | toutes | toutes | 1 | 2 | 21 | échecs |
| **20261211-140437-rapide-cible** (celle-ci) | rapide | /,/prestations-tarifs,/memoires-theses,/test-orthographe,/devis,/404 | toutes | 6 | 32 | 10 | échecs |

## Échecs

### fichiers de travail à la racine (1)

- **fichiers de travail à la racine** — test-orthographe.html : à ranger dans _suivi/ (jamais mis en ligne ni audité)

### texte coupé (1)

- **texte coupé** — `/` — section#fin > figure.media.fin-media > figcaption.mention-ia « Illustration générée » — coupé par section#fin « Illustration générée Votre manuscrit mérite une co » _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs)_

### accessibilité (axe) : color-contrast (1)

- **accessibilité (axe) : color-contrast** — `/` — blockquote > p — Elements must meet minimum color contrast ratio thresholds _(1366×768 normal)_

### textes qui se chevauchent (2)

- **textes qui se chevauchent** — `/` — section#memoires > figure.media.bande-media > figcaption.mention-ia « Illustration générée » — avec section#memoires > div.bande-carte > p.surtitre:nth-of-type(1) « Mémoires, thèses, TFE » _(320×568 sansJs)_
- **textes qui se chevauchent** — `/prestations-tarifs` — div.conteneur.fichiers-grille > div.deux-fichiers:nth-of-type(2) > div.doc.doc-suivi:nth-of-type(1) > span.doc-nom « manuscrit-suivi.docx » — avec div.conteneur.fichiers-grille > div.deux-fichiers:nth-of-type(2) > div.doc.doc-vierge:nth-of-type(2) > span.doc-nom « manuscrit-corrige.docx » _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal)_

### photo faible affichée en grand (1)

- **photo faible affichée en grand** — `/prestations-tarifs` — section#correction > figure.media.fiche-media > picture > img « Pointe d'un crayon rouge sur une page imprimée » — grok/prestation-correction (3/5, faible, 43 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `devis.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### texte de contenu sous 13 px (ordinateur) (20)

- **texte de contenu sous 13 px (ordinateur)** — `/` — div.feuille-zone:nth-of-type(2) > div.feuille:nth-of-type(1) > div.feuille-etiquettes:nth-of-type(1) > span.et-suivi:nth-of-type(1) « Suivi des modifications » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.feuille-zone:nth-of-type(2) > div.feuille:nth-of-type(1) > div.feuille-etiquettes:nth-of-type(1) > span.et-vierge:nth-of-type(2) « Version vierge » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.feuille-zone:nth-of-type(2) > div.marge:nth-of-type(2) > p.marge-legende:nth-of-type(2) > span.demo « Extrait de démonstration, écrit pour la maquette. » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#correcteur > figure.media.humain-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#memoires > figure.media.bande-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#fin > figure.media.fin-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media.introuvable-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/devis` — div#formulaire > aside.recap > div.recap-feuille > p.recap-note:nth-of-type(7) « Calculé au tarif de départ, frais de dossier compr » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/devis` — section#contact > figure.media.d-contact-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/memoires-theses` — section#debut > figure.media.m-ouverture-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/memoires-theses` — section#normes > div.normes-texte:nth-of-type(1) > p.demo:nth-of-type(2) « Une page de garde se compose, élément par élément, » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/memoires-theses` — section#normes > div.garde:nth-of-type(2) > div.garde-page > span.g.g1:nth-of-type(1) « Nom de l'établissement » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/memoires-theses` — section#normes > div.garde:nth-of-type(2) > div.garde-page > span.g.g5:nth-of-type(5) « Sous la direction de » — 12.2 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/memoires-theses` — section#normes > div.garde:nth-of-type(2) > div.garde-page > span.g.g6:nth-of-type(6) « Année universitaire » — 12.2 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/prestations-tarifs` — section#debut > div.p-bandeau:nth-of-type(2) > figure.media.p-bandeau-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/prestations-tarifs` — section#correction > figure.media.fiche-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/prestations-tarifs` — section#style > figure.media.fiche-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/prestations-tarifs` — section#mise-en-page > figure.media.fiche-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/prestations-tarifs` — div.conteneur.fichiers-grille > div.deux-fichiers:nth-of-type(2) > div.doc.doc-suivi:nth-of-type(1) > span.doc-nom « manuscrit-suivi.docx » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/prestations-tarifs` — div.conteneur.fichiers-grille > div.deux-fichiers:nth-of-type(2) > div.doc.doc-vierge:nth-of-type(2) > span.doc-nom « manuscrit-corrige.docx » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

### section sans visuel (7)

- **section sans visuel** — `/` — section#questions « Questions fréquentes Quel est le rôle du correcteu » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **section sans visuel** — `/devis` — section#debut « Demander un devis Décrivez votre texte en quatre é » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs)_
- **section sans visuel** — `/devis` — section#debut « Demander un devis Remplir le formulaire Gratuit, s » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 844×390 normal, 320×568 sansJs)_
- **section sans visuel** — `/memoires-theses` — section#fin « Votre mémoire, relu avant le jury Demander un devi » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/prestations-tarifs` — section#conditions « Frais, délais et paiement Frais de dossier 10 € pa » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/prestations-tarifs` — section#questions « Vos questions Quel est le rôle du correcteur ? Mon » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/prestations-tarifs` — section#fin « Un tarif exact, sous 24 h ouvrables Le devis indiq » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_

### typographie française (4)

- **typographie française** — `/` — ol.marge-liste > li.vue:nth-of-type(6) > span:nth-of-type(2) > s « descends? » — espace insécable manquante avant ou après « ? » _(1366×768 normal)_
- **typographie française** — `/prestations-tarifs` — section#correction > div.fiche-texte > p.fiche-livrable:nth-of-type(4) > strong « Ce que vous recevez : » — espace insécable manquante avant ou après « : » _(1366×768 normal)_
- **typographie française** — `/prestations-tarifs` — section#style > div.fiche-texte > p.fiche-livrable:nth-of-type(4) > strong « Ce que vous recevez : » — espace insécable manquante avant ou après « : » _(1366×768 normal)_
- **typographie française** — `/prestations-tarifs` — section#mise-en-page > div.fiche-texte > p.fiche-livrable:nth-of-type(4) > strong « Ce que vous recevez : » — espace insécable manquante avant ou après « : » _(1366×768 normal)_

## Non lancé

- **parcours:intro** : page.evaluate: Target page, context or browser has been closed
- **parcours:menu** : browser.newContext: Target page, context or browser has been closed
- **parcours:liens** : browser.newContext: Target page, context or browser has been closed
- **parcours:hauteur** : browser.newContext: Target page, context or browser has been closed
- **ecran** : browser.newContext: Target page, context or browser has been closed
- **fluidite** : browser.newContext: Target page, context or browser has been closed
- **mouvement** : browser.newContext: Target page, context or browser has been closed
- **vitesse** : browser.newContext: Target page, context or browser has been closed
- **captures** : browser.newContext: Target page, context or browser has been closed
- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 6 étape(s) notée(s), 33 min de travail pour 35 min de budget, 5 min d’attente de l’utilisateur.
- Audit rapide : étapes lourdes sur /, /devis, /memoires-theses, /prestations-tarifs.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture / (1366×768) : 2698 ms depuis le premier octet
- Ouverture /devis (1366×768) : 2692 ms depuis le premier octet
- Ouverture /memoires-theses (1366×768) : 2733 ms depuis le premier octet
- Ouverture /prestations-tarifs (1366×768) : 2895 ms depuis le premier octet
- Ouverture / (390×844) : 2685 ms depuis le premier octet
- Ouverture /devis (390×844) : 2704 ms depuis le premier octet
- Ouverture /memoires-theses (390×844) : 2722 ms depuis le premier octet
- Ouverture /prestations-tarifs (390×844) : 2895 ms depuis le premier octet
- Bords de l’écran : 393 images d’intro, 5 de voile et 90 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --seulement=fichiers,mesures,parcours,ecran,fluidite,mouvement,vitesse,captures
```
