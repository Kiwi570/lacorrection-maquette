# Rapport d’audit

Projet : `lacorrection-maquette` · 11/12/2026 16:12:28 · 17 min · 6 page(s) · audit standard

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261211-155558-standard` · version ?v=2
- Échecs : **0**
- À regarder : **10**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (66), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (10), liens vers la page en cours (5), changements de hauteur (3), parcours du projet (1), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (15), souris immobile (1), vitesse (5), captures (1)

## Échecs

Aucun.

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `devis.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (8)

- **section sans visuel** — `/` — section#questions « Questions fréquentes Quel est le rôle du correcteu » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/devis` — section#debut « Demander un devis Décrivez votre texte en quatre é » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 390×844 sansJs, 1920×1080 normal, 390×844 sansWebgl)_
- **section sans visuel** — `/devis` — section#debut « Demander un devis Remplir le formulaire Gratuit, s » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 844×390 normal, 1366×768 normal, 1366×768 sansJs, 320×568 sansJs, 1366×768 sansWebgl)_
- **section sans visuel** — `/memoires-theses` — section#fin « Votre mémoire, relu avant le jury Demander un devi » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/prestations-tarifs` — section#conditions « Frais, délais et paiement Frais de dossier 10 € pa » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/prestations-tarifs` — section#questions « Vos questions Quel est le rôle du correcteur ? Mon » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/prestations-tarifs` — section#fin « Un tarif exact, sous 24 h ouvrables Le devis indiq » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/testez-votre-niveau` — section#fin « Un doute sur tout un manuscrit ? Un test se fait e » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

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

- Numéro de version des fichiers : ?v=2
- Journal v2 : 3 étape(s) notée(s), 17 min de travail, 11 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /devis, /memoires-theses, /prestations-tarifs, /testez-votre-niveau.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2715 ms depuis le premier octet
- Ouverture /devis (1366×768) : 2713 ms depuis le premier octet
- film de l'ouverture /devis 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /memoires-theses (1366×768) : 2719 ms depuis le premier octet
- Ouverture /prestations-tarifs (1366×768) : 2895 ms depuis le premier octet
- film de l'ouverture /prestations-tarifs 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /testez-votre-niveau (1366×768) : 2577 ms depuis le premier octet
- film de l'ouverture /testez-votre-niveau 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture / (390×844) : 2813 ms depuis le premier octet
- Ouverture /devis (390×844) : 2694 ms depuis le premier octet
- Ouverture /memoires-theses (390×844) : 2721 ms depuis le premier octet
- Ouverture /prestations-tarifs (390×844) : 2914 ms depuis le premier octet
- Ouverture /testez-votre-niveau (390×844) : 2548 ms depuis le premier octet
- Bords de l’écran : 537 images d’intro, 9 de voile et 134 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Changements de hauteur /devis : aucun effet ScrollTrigger, rien à recalculer.
- Changements de hauteur /testez-votre-niveau : aucun effet ScrollTrigger, rien à recalculer.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /devis : aucune section épinglée ou plein écran.
- Tient dans l'écran /memoires-theses : aucune section épinglée ou plein écran.
- Tient dans l'écran /prestations-tarifs : aucune section épinglée ou plein écran.
- Tient dans l'écran /testez-votre-niveau : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 390, tâche la plus longue 0 ms
- Fluidité /devis 1366×768 (molette) : 0 % d'images lentes sur 114, tâche la plus longue 0 ms
- Fluidité /memoires-theses 1366×768 (molette) : 0 % d'images lentes sur 179, tâche la plus longue 0 ms
- Fluidité /prestations-tarifs 1366×768 (molette) : 0 % d'images lentes sur 329, tâche la plus longue 0 ms
- Fluidité /testez-votre-niveau 1366×768 (molette) : 0 % d'images lentes sur 112, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1420, tâche la plus longue 0 ms
- Fluidité /devis 390×844 (doigt) : 0 % d'images lentes sur 1340, tâche la plus longue 0 ms
- Fluidité /memoires-theses 390×844 (doigt) : 0 % d'images lentes sur 1348, tâche la plus longue 0 ms
- Fluidité /prestations-tarifs 390×844 (doigt) : 0 % d'images lentes sur 1344, tâche la plus longue 0 ms
- Fluidité /testez-votre-niveau 390×844 (doigt) : 0 % d'images lentes sur 1344, tâche la plus longue 0 ms
- mouvement / 1366×768 : 11 section(s) sur 11 bougent au défilement
- mouvement /devis 1366×768 : 3 section(s) sur 3 bougent au défilement
- mouvement /memoires-theses 1366×768 : 6 section(s) sur 6 bougent au défilement
- mouvement /prestations-tarifs 1366×768 : 9 section(s) sur 9 bougent au défilement
- mouvement /testez-votre-niveau 1366×768 : 3 section(s) sur 3 bougent au défilement
- mouvement / 390×844 : 11 section(s) sur 11 bougent au défilement
- mouvement /devis 390×844 : 3 section(s) sur 3 bougent au défilement
- mouvement /memoires-theses 390×844 : 6 section(s) sur 6 bougent au défilement
- mouvement /prestations-tarifs 390×844 : 9 section(s) sur 9 bougent au défilement
- mouvement /testez-votre-niveau 390×844 : 3 section(s) sur 3 bougent au défilement
- Vitesse / : 0.45 s de calcul au chargement (téléphone ralenti).
- Vitesse /devis : 0.26 s de calcul au chargement (téléphone ralenti).
- Vitesse /memoires-theses : 0.26 s de calcul au chargement (téléphone ralenti).
- Vitesse /prestations-tarifs : 0.28 s de calcul au chargement (téléphone ralenti).
- Vitesse /testez-votre-niveau : 0.35 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
