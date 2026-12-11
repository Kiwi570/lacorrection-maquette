# Rapport d’audit

Projet : `lacorrection-maquette` · 11/12/2026 14:48:10 · 6 min · 6 page(s) · audit complet (étapes : mesures, ecran)

## Résumé

- Statut : **3 échec(s)**
- Passe : `20261211-144239-complet-partiel` · version ?v=1
- Échecs : **3**
- À regarder : **8**
- Non lancé : **0**
- Contrôles passés : mesures (234), balayage (5)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261211-140419-rapide | rapide | toutes | toutes | 1 | 2 | 21 | échecs |
| 20261211-140437-rapide-cible | rapide | /,/prestations-tarifs,/memoires-theses,/test-orthographe,/devis,/404 | toutes | 6 | 32 | 10 | échecs |
| 20261211-140853-rapide-cible | rapide | /,/prestations-tarifs,/memoires-theses,/testez-votre-niveau,/devis,/404 | toutes | 7 | 34 | 1 | échecs |
| 20261211-142438-standard | standard | toutes | toutes | 3 | 9 | 1 | échecs |
| 20261211-144138-standard-cible-partiel | standard | /,/prestations-tarifs | fichiers, mesures | 0 | 5 | 0 | complet |
| **20261211-144239-complet-partiel** (celle-ci) | complet | toutes | mesures, ecran | 3 | 8 | 0 | échecs |

## Échecs

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/` — section#debut > div.ouverture-texte:nth-of-type(1) > p.ouverture-actions.o-apparait:nth-of-type(3) > a.bouton:nth-of-type(1) « Demander un devis » _(1000×560 normal, 1000×560 sansWebgl, 1000×560 sansJs)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.ouverture-texte:nth-of-type(1) > p.ouverture-info.o-apparait:nth-of-type(4) « Devis gratuit sous 24 h ouvrables, sans envoyer vo » _(1000×560 normal, 1000×560 sansWebgl, 1000×560 sansJs)_

### débordement horizontal (1)

- **débordement horizontal** — `/` — div.conteneur > ul.chiffres-liste.fx-fini > li.chiffre-feuille:nth-of-type(4) > i.feuille-mini — page large de 1006 px pour un écran de 1000 px _(1000×560 normal, 1000×560 sansWebgl)_

## À regarder

### section sans visuel (8)

- **section sans visuel** — `/` — section#questions « Questions fréquentes Quel est le rôle du correcteu » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/devis` — section#debut « Demander un devis Remplir le formulaire Gratuit, s » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 844×390 normal, 1024×768 normal, 1000×560 normal, 1280×720 normal, +15)_
- **section sans visuel** — `/devis` — section#debut « Demander un devis Décrivez votre texte en quatre é » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, 2560×1440 normal, +12)_
- **section sans visuel** — `/memoires-theses` — section#fin « Votre mémoire, relu avant le jury Demander un devi » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/prestations-tarifs` — section#conditions « Frais, délais et paiement Frais de dossier 10 € pa » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/prestations-tarifs` — section#questions « Vos questions Quel est le rôle du correcteur ? Mon » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/prestations-tarifs` — section#fin « Un tarif exact, sous 24 h ouvrables Le devis indiq » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/testez-votre-niveau` — section#fin « Un doute sur tout un manuscrit ? Un test se fait e » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

## Non lancé

Tout a été lancé.


## Repères

- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /devis : aucune section épinglée ou plein écran.
- Tient dans l'écran /memoires-theses : aucune section épinglée ou plein écran.
- Tient dans l'écran /prestations-tarifs : aucune section épinglée ou plein écran.
- Tient dans l'écran /testez-votre-niveau : aucune section épinglée ou plein écran.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/ --seulement=fichiers,mesures
```
