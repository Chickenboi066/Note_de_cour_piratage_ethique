# Semaine 6 — Identification et analyse des vulnérabilités

**Source :** `Notes_de_cours_-_Semaine-06.pdf` (16 pages)

## Objectif

Transformer les informations recueillies pendant le scan et l'énumération en hypothèses de vulnérabilité, puis vérifier si elles s'appliquent réellement à la cible.

## 1. Qu'est-ce qu'une vulnérabilité ?

Une vulnérabilité est une faiblesse susceptible d'être exploitée et pouvant compromettre la sécurité d'un système. Elle peut provenir :
- du logiciel : dépassement mémoire, injection, validation insuffisante, contournement d'authentification;
- d'une mauvaise configuration : service sans authentification, permissions excessives, partage ouvert, interface d'administration exposée;
- de l'environnement : logiciel non corrigé, protocole obsolète, composant en fin de support;
- du facteur humain : mot de passe faible, mauvaise gestion des privilèges ou des informations sensibles.

## 2. Information ≠ vulnérabilité

Exemple : `80/tcp open http Apache httpd 2.2.8`.

Cela indique un service et une version probable. Avant de conclure, vérifier :
1. La version détectée est-elle exacte ?
2. La distribution a-t-elle rétroporté des correctifs sans modifier le numéro de version apparent ?
3. La vulnérabilité concerne-t-elle cette plateforme ?
4. Le module vulnérable est-il activé ?
5. La configuration nécessaire est-elle présente ?
6. Une authentification est-elle requise ?
7. L'exploitation est-elle distante ou locale ?

Progression :
`indice → recherche → vérification des conditions → évaluation → conclusion justifiée`

## 3. CVE, CWE et CVSS

| Terme | Fonction | Question |
|---|---|---|
| CVE | Identifiant unique d'une vulnérabilité publique | De quelle vulnérabilité précise parle-t-on ? |
| CWE | Catégorie de faiblesse | De quel type de faiblesse s'agit-il ? |
| CVSS | Mesure de sévérité technique (généralement 0 à 10) | Quelle est sa sévérité technique ? |

Le CVSS tient compte notamment du vecteur et de la complexité d'attaque, des privilèges et de l'interaction nécessaires, ainsi que des impacts sur confidentialité, intégrité et disponibilité.

**Sévérité technique ≠ risque réel automatique.** Le risque dépend du contexte : exposition Internet, importance du service, données, protections, exploit public et conditions nécessaires.

## 4. Sources de recherche

- **CVE** : identifiant de référence.
- **NVD** : description, références, métriques CVSS et produits/configurations concernés.
- **Avis de l'éditeur** : versions concernées/corrigées, conditions et mitigations; souvent une source importante pour confirmer l'applicabilité.
- **Exploit Database** : exploits publics et preuves de concept; ne contient pas toutes les vulnérabilités.
- **GitHub / PoC** : code de démonstration à examiner avec prudence. Vérifier la provenance, lire le code et ne l'utiliser que dans un environnement autorisé.

La présence d'un exploit public ne prouve pas que la cible est vulnérable; son absence ne prouve pas le contraire.

## 5. Searchsploit

Searchsploit recherche localement dans l'archive Exploit Database installée sur Kali.

| Objectif | Commande |
|---|---|
| Recherche par produit/version | `searchsploit vsftpd 2.3.4` |
| Recherche par CVE | `searchsploit --cve 2011-2523` |
| Afficher le chemin complet d'une entrée | `searchsploit -p <numéro>` |
| Copier une entrée dans le répertoire courant | `searchsploit -m <numéro>` |

Copier un exploit ne signifie pas qu'il faut l'exécuter. Il faut lire sa description, les versions et prérequis, et comprendre son fonctionnement.

## 6. Nmap et les scanners

- `nmap --script=vuln <cible>` lance des scripts NSE classés dans la catégorie vuln.
- Certains scripts envoient des requêtes particulières et peuvent être intrusifs; choisir et comprendre le script avant usage.
- Nessus et OpenVAS/Greenbone automatisent la découverte, l'identification, certains contrôles de configuration et la comparaison avec des bases de vulnérabilités.

### Faux positifs et faux négatifs

- **Faux positif** : l'outil signale une vulnérabilité qui n'est pas réellement applicable (ex. version ancienne détectée, mais correctif rétroporté).
- **Faux négatif** : une vulnérabilité existe, mais l'outil ne la détecte pas (service masqué, test absent, filtrage réseau, logique applicative complexe).

Un scanner aide l'analyse; il ne constitue pas une preuve absolue.

## 7. Détection, validation et exploitation

- **Détection** : indice qu'une vulnérabilité pourrait exister.
- **Validation** : vérification que les conditions s'appliquent à la cible.
- **Exploitation** : utilisation contrôlée de la faiblesse pour démontrer un impact.

Cette semaine porte surtout sur l'identification, l'analyse et la validation. L'exploitation est une étape distincte.

## 8. Fiche de constat à remplir

| Élément | À noter |
|---|---|
| Hôte / port / service | Cible précise |
| Produit / version | Information observée et source |
| CVE / CVSS | Identifiant et sévérité si disponibles |
| Conditions | Prérequis techniques |
| Exploit public | Oui / non / inconnu |
| Validation | Méthode et résultat |
| Confiance | Faible / moyenne / élevée |
| Impact | Confidentialité, intégrité, disponibilité |
| Conclusion | Vulnérable / probablement / non confirmé / non vulnérable |

## À savoir faire

- Distinguer CVE, CWE et CVSS.
- Expliquer pourquoi une ancienne version ne prouve pas une vulnérabilité.
- Décrire un faux positif et un faux négatif.
- Expliquer la place de Searchsploit, Nmap NSE et d'un scanner.
- Passer d'une observation à une conclusion argumentée.

## Auto-évaluation

1. CVE et CVSS : quelle différence ?
2. Pourquoi un correctif rétroporté peut-il créer un faux positif ?
3. Que signifie un faux négatif ?
4. Que fait `searchsploit --cve` ?
5. Quelle différence entre détection, validation et exploitation ?
