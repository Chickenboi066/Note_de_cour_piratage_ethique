# Semaine 4 — Reconnaissance active et scanning réseau

**Source :** `Notes_de_cours_-_Semaine_4.pdf` (22 pages)

## Objectif

Passer de la reconnaissance passive à l'interaction directe avec les systèmes autorisés afin de découvrir les hôtes, les ports, les services, les versions et parfois le système d'exploitation.

## 1. Reconnaissance active

Elle consiste à envoyer des paquets ou des requêtes directement à la cible. Elle peut laisser des traces dans les journaux, pare-feu ou IDS. Elle doit donc rester dans le périmètre autorisé.

Progression étudiée :

`Reconnaissance passive → reconnaissance active → énumération → analyse → exploitation`

Les phases peuvent se chevaucher dans un vrai test, mais l'idée est de comprendre la cible avant d'exploiter quoi que ce soit.

## 2. Nmap

Nmap (*Network Mapper*) cartographie un réseau. Il peut :
- découvrir des machines actives;
- détecter les ports accessibles;
- identifier des services;
- estimer des versions;
- tenter d'identifier le système d'exploitation;
- exécuter des scripts NSE.

Structure générale : `nmap [options] cible`

### Commandes du cours

| Objectif | Commande | À comprendre |
|---|---|---|
| Scan simple d'une IP | `nmap 192.168.56.10` | Scan par défaut de la cible |
| Scanner un réseau | `nmap 192.168.56.0/24` | Cible sous forme de réseau CIDR |
| Découverte d'hôtes | `nmap -sn 192.168.56.0/24` | Découverte sans scan de ports classique |
| Ports ciblés | `nmap -p 22,80,443 IP` | Limiter aux ports indiqués |
| Tous les ports TCP | `nmap -p- IP` | Examiner les ports TCP 1 à 65535 |
| Détection de versions | `nmap -sV IP` | Identifier le service et sa version probable |
| Détection OS | `sudo nmap -O IP` | Estimation par fingerprinting |
| TCP Connect | `nmap -sT IP` | Connexion TCP complète |
| SYN scan | `sudo nmap -sS IP` | Analyse à partir de la réponse SYN/ACK sans compléter le handshake normal |
| Combiner | `sudo nmap -sS -sV -O IP` | SYN, versions et estimation OS |
| Titre HTTP | `nmap --script=http-title -p 80 IP` | Récupérer le titre de la page |
| En-têtes HTTP | `nmap --script=http-headers -p 80 IP` | Examiner les en-têtes retournés |
| Scripts vuln | `nmap --script=vuln IP` | Vérifications automatisées, avec prudence |

Remplace `IP` par l'adresse de la cible autorisée. Les exemples du cours utilisent souvent `192.168.56.101`.

## 3. Ports et états

Ports courants :
- 21 FTP, 22 SSH, 23 Telnet, 25 SMTP, 53 DNS;
- 80 HTTP, 443 HTTPS;
- 3306 MySQL.

États à interpréter :
- **open** : un service accepte des communications.
- **closed** : la cible répond, mais aucun service n'écoute sur ce port.
- **filtered** : Nmap ne peut pas déterminer l'état parce qu'un filtrage empêche une réponse concluante.
- **open|filtered** : notamment courant avec UDP lorsque l'absence de réponse ne permet pas de trancher.

## 4. TCP Connect et SYN scan

- **TCP Connect (`-sT`)** : effectue l'établissement normal de la connexion TCP (SYN, SYN/ACK, ACK).
- **SYN scan (`-sS`)** : pour un port ouvert, Nmap reçoit SYN/ACK puis n'achève pas le handshake normal; le schéma simplifié du cours montre ensuite un RST.

Un SYN scan n'est pas invisible : le trafic existe et peut être observé par un IDS ou un pare-feu.

## 5. UDP, versions et OS

Le scan UDP est parfois plus difficile à interpréter car UDP ne possède pas le handshake TCP. L'absence de réponse ne suffit pas à prouver qu'un port est fermé.

`-sV` identifie les services et versions probables à partir de réponses et de comportements observés. `-O` effectue un fingerprinting du comportement réseau pour estimer le système d'exploitation. Cette estimation peut être incertaine.

## 6. NSE — Nmap Scripting Engine

NSE permet d'exécuter des scripts spécialisés, par exemple :
- `http-title` : titre HTML;
- `http-headers` : en-têtes HTTP;
- catégorie `vuln` : certaines vérifications liées aux vulnérabilités.

Les scripts vulnérabilités peuvent envoyer des requêtes particulières et être intrusifs. Il faut lire leur documentation et ne les lancer que sur une cible autorisée.

## 7. Interpréter et documenter

Un résultat de scan ne dit pas automatiquement :
- si le logiciel est réellement vulnérable;
- si une version détectée est exacte;
- si une authentification est nécessaire;
- si une faiblesse est exploitable;
- quel est l'impact réel.

Documenter au minimum : IP, port, protocole, service, produit/version, observation et prochaine étape proposée.

## À savoir faire

- Construire une commande Nmap selon une question précise.
- Expliquer `-sn`, `-p`, `-p-`, `-sT`, `-sS`, `-sV`, `-O`.
- Distinguer les états de ports.
- Lire une ligne comme `80/tcp open http Apache`.
- Expliquer les limites d'un scan et pourquoi il ne prouve pas une vulnérabilité.

## Pièges fréquents

- Copier une commande sans savoir ce que font les options.
- Croire qu'un SYN scan ne laisse aucune trace.
- Conclure qu'un port UDP est fermé parce qu'il ne répond pas.
- Confondre version détectée et vulnérabilité confirmée.
- Oublier le périmètre autorisé.

## Auto-évaluation

1. Quelle option permet une découverte d'hôtes sans scan de ports classique ?
2. Quelle différence entre `-sT` et `-sS` ?
3. Que fait `-sV` ? Et `-O` ?
4. Pourquoi `open|filtered` peut-il apparaître en UDP ?
5. Que récupèrent `http-title` et `http-headers` ?
