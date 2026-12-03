# Semaine 3 — Reconnaissance et recherche d'informations (OSINT)

**Source :** `Notes_de_cours_3.pdf` (11 pages)

## Objectif

Comprendre comment recueillir des informations sur une cible avant de lancer des tests techniques. La reconnaissance transforme un nom d'organisation ou un domaine en une représentation plus précise de son environnement.

## 1. Pourquoi faire de la reconnaissance ?

À partir d'un domaine principal, on peut découvrir des éléments utiles :
- autres domaines et sous-domaines;
- adresses IP;
- serveurs DNS et de messagerie;
- technologies Web;
- documents publics et anciennes versions de pages;
- informations organisationnelles et identités publiquement exposées.

Ces informations ne sont pas nécessairement des vulnérabilités. Elles servent à comprendre le contexte et à définir les éléments à examiner ensuite.

## 2. Types d'informations

- **Organisationnelles** : activité, localisation, partenaires, fournisseurs, structure et fonctions professionnelles.
- **Techniques** : domaines, sous-domaines, IP, DNS, messagerie, technologies Web et services.
- **Identités** : conventions d'adresses courriel, noms d'utilisateurs et fonctions professionnelles.

Une convention comme `prenom.nom@entreprise.ca` peut suggérer une structure d'adresse, mais ne donne pas une autorisation d'utiliser ces identités.

## 3. Reconnaissance passive et active

| Passive | Active |
|---|---|
| Utilise des sources tierces ou déjà publiques | Interagit directement avec les systèmes de la cible |
| Ex. moteur de recherche, WHOIS/RDAP, archives Web, journaux de certificats | Ex. ping, requête HTTP, scan de ports, interrogation d'un service |
| Génère généralement peu ou pas de trafic directement vers la cible | Peut être journalisée, détectée ou déclencher une alerte |

**Attention :** passive ne signifie pas invisible ni anonyme. Le moteur de recherche ou la plateforme OSINT peut enregistrer la recherche. La distinction principale est : contacte-t-on directement l'infrastructure de la cible ?

## 4. OSINT : de l'information au renseignement

OSINT signifie *Open Source Intelligence* (renseignement de sources ouvertes).

La démarche ne se limite pas à collecter des résultats :

`Collecte → Validation → Corrélation → Analyse → Renseignement`

- **Collecte** : obtenir des informations.
- **Validation** : vérifier leur exactitude et leur date.
- **Corrélation** : relier plusieurs éléments indépendants.
- **Analyse** : comprendre ce que les éléments indiquent ensemble.
- **Renseignement** : produire une conclusion utile à la décision.

Un résultat isolé peut être ancien, faux ou sorti de son contexte. Plusieurs sources concordantes renforcent une hypothèse, sans la rendre automatiquement certaine.

## 5. Sources et outils du cours

- **WHOIS / RDAP** : données d'enregistrement d'un domaine ou d'une ressource Internet. Les données disponibles et leur précision peuvent varier.
- **DNS** : informations sur les noms et enregistrements associés à un domaine.
- **Recherche Web** : pages, documents et informations indexées publiquement.
- **Archives Web** : anciennes versions de sites; elles peuvent révéler des pages ou contenus qui ne sont plus visibles aujourd'hui.
- **theHarvester** : outil de collecte passive d'informations publiques, notamment des noms et adresses associés à une organisation selon les sources disponibles.

Le cours montre notamment la recherche passive avec theHarvester. La disponibilité des résultats dépend des sources et de la configuration de l'outil.

## 6. Les outils ne remplacent pas l'analyse

Un outil peut retourner 50 résultats sans que les 50 soient utiles. Il faut :
1. vérifier la source;
2. vérifier la date;
3. évaluer la fiabilité;
4. distinguer fait et hypothèse;
5. expliquer en quoi l'information est pertinente.

Documenter les sources, les requêtes ou commandes, les résultats importants et les limites.

## À savoir faire

- Classer une activité comme passive ou active et justifier.
- Expliquer ce qu'est l'OSINT.
- Distinguer information brute et renseignement.
- Donner des exemples d'informations organisationnelles, techniques et d'identités.
- Expliquer pourquoi une donnée publique n'autorise pas automatiquement une action offensive.

## Pièges fréquents

- Croire que passif signifie anonyme.
- Traiter une information trouvée comme une preuve certaine.
- Confondre une donnée publique et une vulnérabilité.
- Oublier de vérifier la date ou la fiabilité d'une source.
- Passer à une reconnaissance active sans vérifier le périmètre.

## Auto-évaluation

1. Un scan du domaine est-il passif ou actif ? Pourquoi ?
2. Pourquoi une recherche Google est-elle classée comme passive dans le cours ?
3. Quelle différence entre collecte et analyse OSINT ?
4. Cite trois catégories d'informations recherchées.
5. Pourquoi faut-il recouper les résultats ?
