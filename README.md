# Piratage éthique — Notes et révision

Ce dépôt rassemble les PDF originaux du cours et des fiches Markdown de révision construites à partir de leur contenu.

## Comment utiliser les fiches

- **Essentiel** : notions à savoir définir et distinguer.
- **À comprendre** : raisonnement attendu, pas seulement les définitions.
- **Commandes** : exemples présents dans les notes ou le laboratoire; adapte toujours les adresses à ton environnement.
- **Pièges fréquents** : conclusions trop rapides à éviter.
- **Auto-évaluation** : questions pour vérifier que tu sais expliquer la matière sans regarder.

Les explications complémentaires servent à clarifier les notes. Les exemples et commandes du cours restent la référence. Les tests offensifs doivent être effectués uniquement dans le laboratoire ou sur une cible explicitement autorisée.

## Index des fiches

| Fiche | Sujet | Source |
|---|---|---|
| [Semaine 2 — Réseaux et pentest](Fiches/Semaine_02_Reseaux_et_pentest.md) | TCP/IP, IP, ports, protocoles, phases d'un test | `Notes_de_cours_semaine_2.pdf` |
| [Semaine 3 — Reconnaissance et OSINT](Fiches/Semaine_03_Reconnaissance_OSINT.md) | Reconnaissance passive/active, sources ouvertes | `Notes_de_cours_3.pdf` |
| [Semaine 4 — Scanning et Nmap](Fiches/Semaine_04_Scanning_Nmap.md) | Hôtes, ports, états, types de scan, NSE | `Notes_de_cours_-_Semaine_4.pdf` |
| [Semaine 5 — Énumération](Fiches/Semaine_05_Enumeration.md) | FTP, SMB, HTTP, DNS, SNMP, banner grabbing | `Notes_de_cours_-_Semaine_5.pdf` |
| [Semaine 6 — Analyse des vulnérabilités](Fiches/Semaine_06_Vulnerabilites.md) | CVE, CWE, CVSS, Searchsploit, scanners | `Notes_de_cours_-_Semaine-06.pdf` |
| [Semaine 7 — Exploitation](Fiches/Semaine_07_Exploitation.md) | Exploit, payload, Metasploit, validation d'accès | `Notes_de_cours_-_Semaine_07.pdf` |
| [Semaine 9 — Mots de passe](Fiches/Semaine_09_Mots_de_passe.md) | En ligne/hors ligne, dictionnaire, force brute, hachage | `Notes_de_cours_-_Semaine_09.pdf` |
| [Attaques Web](Fiches/Attaques_Web.md) | HTTP, SQLi, XSS, CSRF, IDOR, Burp Suite | `Notes_de_cours_-_Attaques_Web.pdf` |
| [Filtres Wireshark](Fiches/Filtres_Wireshark.md) | Filtres d'affichage utiles | `Filtre_Wireshark.pdf` |
| [Laboratoire 1 — Solution et interprétation](Fiches/Laboratoire_01_Solution.md) | Kali, Metasploitable, Nmap, NSE, DVWA, UDP | `Laboratoire_1_-_Solution.pdf` |

## Ordre logique de la matière

1. Comprendre le réseau et le cadre du mandat.
2. Collecter de l'information (OSINT), puis découvrir les hôtes et les ports.
3. Énumérer les services pour obtenir des détails.
4. Transformer les observations en hypothèses de vulnérabilité et les vérifier.
5. Exploiter seulement si c'est autorisé et nécessaire, puis prouver l'impact minimal.
6. Comprendre les attaques Web et les tests de mots de passe comme familles de vulnérabilités spécifiques.
7. Documenter les preuves, les limites et les corrections.

## Plan de révision proposé — du 3 au 20 décembre

Plan volontairement progressif : vise des séances concentrées et des rappels actifs, plutôt que de relire toutes les fiches passivement.

| Date | Travail principal | Résultat attendu |
|---|---|---|
| 3 déc. | Semaine 2 + vocabulaire réseau | Expliquer IP, port, TCP/UDP, encapsulation |
| 4 déc. | Semaine 3 — OSINT | Classer des exemples passifs/actifs |
| 5 déc. | Semaine 4 — Nmap | Choisir et expliquer les options Nmap |
| 6 déc. | Semaine 5 — Énumération | Associer service, outil et information recherchée |
| 7 déc. | Rappel semaines 2 à 5 | Refaire les questions sans les fiches |
| 8 déc. | Semaine 6 — Vulnérabilités | Distinguer CVE, CWE, CVSS, faux positif/négatif |
| 9 déc. | Semaine 7 — Exploitation | Expliquer exploit, payload, session et limites |
| 10 déc. | Laboratoire 1 | Reconstituer la démarche et justifier les commandes |
| 11 déc. | Wireshark | Retrouver rapidement les filtres selon l'objectif |
| 12 déc. | Attaques Web — HTTP, SQLi, XSS | Expliquer le mécanisme et la correction |
| 13 déc. | Attaques Web — CSRF, IDOR | Comparer les contrôles de sécurité |
| 14 déc. | Semaine 9 — Mots de passe | Comparer les méthodes et interpréter les résultats |
| 15 déc. | Révision croisée | Faire des liens entre les semaines |
| 16 déc. | Questions pratiques / commandes | Expliquer chaque commande et son résultat |
| 17 déc. | Simulation d'examen | Répondre sans notes, relever les lacunes |
| 18 déc. | Revoir uniquement les lacunes | Corriger les erreurs récurrentes |
| 19 déc. | Préparer la feuille permise et la navigation Web | Retrouver vite les références utiles |
| 20 déc. | Révision légère et sommeil | Consolider, ne pas apprendre tout à la dernière minute |

**Examen : 21 décembre à 9 h.** Vérifie les consignes exactes du professeur pour la feuille de notes et les ressources autorisées. Ce plan ne présume pas du format de l'examen.

## Priorités à maîtriser

- Savoir **expliquer le raisonnement** derrière une commande, pas seulement la recopier.
- Distinguer systématiquement : information / exposition / faiblesse / vulnérabilité / exploit / impact.
- Interpréter les résultats et connaître leurs limites.
- Être capable de justifier une conclusion avec une preuve.
- Ne jamais confondre présence d'un outil ou d'un exploit avec preuve qu'une cible est vulnérable.

## Sources et limites

Les fiches sont fondées sur les 10 PDF présents dans `Note_pdf/`. Le laboratoire est une solution pédagogique; ses adresses IP sont des exemples et peuvent varier. Les documents ne couvrent pas nécessairement toute la matière vue oralement en classe, les exercices ou les évaluations distinctes. Ajoute les TD et travaux d'équipe dans des fiches séparées lorsqu'ils seront disponibles.

## Portail Web de référence

Le dépôt contient aussi un portail Web statique :

- **Fichier d'accueil :** [index.html](index.html)
- **Parcours guidés :** 5 démarches construites à partir des fiches du cours.
- **Recherche :** recherche plein texte dans les 10 fiches Markdown.
- **Commandes rapides :** commandes Nmap, Searchsploit, Metasploit, John et filtres Wireshark présents dans les documents.

### Activer l'hébergement GitHub Pages

Le workflow `.github/workflows/pages.yml` déploie automatiquement le site après un changement sur `main`. Pour activer le premier déploiement :

1. Ouvrir **Settings → Pages** dans le dépôt GitHub.
2. Dans **Build and deployment**, choisir **GitHub Actions** comme source.
3. Aller dans **Actions** et vérifier l'exécution du workflow **Deploy static portal to GitHub Pages**.

Une fois le déploiement terminé, le site sera disponible à l'adresse :

`https://chickenboi066.github.io/Note_de_cour_piratage_ethique/`

Le portail charge directement les fiches Markdown du dépôt. Les documents PDF originaux restent accessibles dans `Note_pdf/`.
