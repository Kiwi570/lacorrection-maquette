# Rapport d’audit

Projet : `lacorrection-maquette` · 11/12/2026 15:13:48 · 20 min · 6 page(s) · audit complet

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261211-145357-complet` · version ?v=1
- Échecs : **0**
- À regarder : **10**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (234), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (10), liens vers la page en cours (5), changements de hauteur (3), parcours du projet (1), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (14), souris immobile (1), vitesse (5), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261211-140419-rapide | rapide | toutes | toutes | 1 | 2 | 21 | échecs |
| 20261211-140437-rapide-cible | rapide | /,/prestations-tarifs,/memoires-theses,/test-orthographe,/devis,/404 | toutes | 6 | 32 | 10 | échecs |
| 20261211-140853-rapide-cible | rapide | /,/prestations-tarifs,/memoires-theses,/testez-votre-niveau,/devis,/404 | toutes | 7 | 34 | 1 | échecs |
| 20261211-142438-standard | standard | toutes | toutes | 3 | 9 | 1 | échecs |
| 20261211-144138-standard-cible-partiel | standard | /,/prestations-tarifs | fichiers, mesures | 0 | 5 | 0 | complet |
| 20261211-144239-complet-partiel | complet | toutes | mesures, ecran | 3 | 8 | 0 | échecs |
| 20261211-144835-complet-cible-partiel | complet | / | fichiers, mesures | 0 | 2 | 0 | complet |
| **20261211-145357-complet** (celle-ci) | complet | toutes | toutes | 0 | 10 | 1 | complet |

## Échecs

Aucun.

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `devis.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (8)

- **section sans visuel** — `/` — section#questions « Questions fréquentes Quel est le rôle du correcteu » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/devis` — section#debut « Demander un devis Remplir le formulaire Gratuit, s » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 844×390 normal, 1024×768 normal, 1000×560 normal, 1280×720 normal, +15)_
- **section sans visuel** — `/devis` — section#debut « Demander un devis Décrivez votre texte en quatre é » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, 2560×1440 normal, +12)_
- **section sans visuel** — `/memoires-theses` — section#fin « Votre mémoire, relu avant le jury Demander un devi » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/prestations-tarifs` — section#conditions « Frais, délais et paiement Frais de dossier 10 € pa » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/prestations-tarifs` — section#questions « Vos questions Quel est le rôle du correcteur ? Mon » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/prestations-tarifs` — section#fin « Un tarif exact, sous 24 h ouvrables Le devis indiq » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/testez-votre-niveau` — section#fin « Un doute sur tout un manuscrit ? Un test se fait e » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

### effet qui ne bouge pas au défilement (1)

- **effet qui ne bouge pas au défilement** — `/` — figure.avis-citation — guillemets : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 9 étape(s) notée(s), 79 min de travail pour 40 min de budget, 5 min d’attente de l’utilisateur.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2695 ms depuis le premier octet
- Ouverture /devis (1366×768) : 2688 ms depuis le premier octet
- Ouverture /memoires-theses (1366×768) : 2732 ms depuis le premier octet
- film de l'ouverture /memoires-theses 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /prestations-tarifs (1366×768) : 2906 ms depuis le premier octet
- Ouverture /testez-votre-niveau (1366×768) : 2556 ms depuis le premier octet
- Ouverture / (390×844) : 2699 ms depuis le premier octet
- Ouverture /devis (390×844) : 2706 ms depuis le premier octet
- film de l'ouverture /devis 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /memoires-theses (390×844) : 2748 ms depuis le premier octet
- Ouverture /prestations-tarifs (390×844) : 2905 ms depuis le premier octet
- film de l'ouverture /prestations-tarifs 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /testez-votre-niveau (390×844) : 2533 ms depuis le premier octet
- bords de l’écran / 1920×1080 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 574 images d’intro, 9 de voile et 134 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Changements de hauteur /devis : aucun effet ScrollTrigger, rien à recalculer.
- Changements de hauteur /testez-votre-niveau : aucun effet ScrollTrigger, rien à recalculer.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /devis : aucune section épinglée ou plein écran.
- Tient dans l'écran /memoires-theses : aucune section épinglée ou plein écran.
- Tient dans l'écran /prestations-tarifs : aucune section épinglée ou plein écran.
- Tient dans l'écran /testez-votre-niveau : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 336, tâche la plus longue 0 ms
- Fluidité /devis 1366×768 (molette) : 0 % d'images lentes sur 115, tâche la plus longue 0 ms
- Fluidité /memoires-theses 1366×768 (molette) : 0 % d'images lentes sur 186, tâche la plus longue 0 ms
- Fluidité /prestations-tarifs 1366×768 (molette) : 0 % d'images lentes sur 337, tâche la plus longue 0 ms
- Fluidité /testez-votre-niveau 1366×768 (molette) : 0 % d'images lentes sur 112, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1339, tâche la plus longue 0 ms
- Fluidité /devis 390×844 (doigt) : 0 % d'images lentes sur 1341, tâche la plus longue 0 ms
- Fluidité /memoires-theses 390×844 (doigt) : 0 % d'images lentes sur 1339, tâche la plus longue 0 ms
- Fluidité /prestations-tarifs 390×844 (doigt) : 0 % d'images lentes sur 1336, tâche la plus longue 0 ms
- Fluidité /testez-votre-niveau 390×844 (doigt) : 0 % d'images lentes sur 1347, tâche la plus longue 0 ms
- mouvement / 1366×768 : 10 section(s) sur 10 bougent au défilement
- mouvement /devis 1366×768 : 3 section(s) sur 3 bougent au défilement
- mouvement /memoires-theses 1366×768 : 6 section(s) sur 6 bougent au défilement
- mouvement /prestations-tarifs 1366×768 : 9 section(s) sur 9 bougent au défilement
- mouvement /testez-votre-niveau 1366×768 : 3 section(s) sur 3 bougent au défilement
- mouvement / 390×844 : 10 section(s) sur 10 bougent au défilement
- mouvement /devis 390×844 : 3 section(s) sur 3 bougent au défilement
- mouvement /memoires-theses 390×844 : 6 section(s) sur 6 bougent au défilement
- mouvement /prestations-tarifs 390×844 : 9 section(s) sur 9 bougent au défilement
- mouvement /testez-votre-niveau 390×844 : 3 section(s) sur 3 bougent au défilement
- Vitesse / : 0.40 s de calcul au chargement (téléphone ralenti).
- Vitesse /devis : 0.25 s de calcul au chargement (téléphone ralenti).
- Vitesse /memoires-theses : 0.39 s de calcul au chargement (téléphone ralenti).
- Vitesse /prestations-tarifs : 0.37 s de calcul au chargement (téléphone ralenti).
- Vitesse /testez-votre-niveau : 0.21 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
