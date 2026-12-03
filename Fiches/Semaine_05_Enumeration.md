# Semaine 5 — Énumération des services

**Source :** `Notes_de_cours_-_Semaine_5.pdf` (18 pages)

## 1. Scan ou énumération ?

- **Scanning** : découvre les machines, ports et services accessibles.
- **Énumération** : interroge les services découverts pour obtenir des informations plus détaillées.

Exemple de scan : `445/tcp open microsoft-ds`. On sait qu'un service SMB semble accessible, mais pas quels partages ou utilisateurs sont visibles.

L'énumération est généralement active : elle communique directement avec la cible. Son but principal est de recueillir des informations, pas d'exploiter une vulnérabilité.

## 2. Démarche méthodique

1. Découvrir le service.
2. Identifier le protocole.
3. Choisir un outil adapté.
4. Interroger le service dans le périmètre autorisé.
5. Examiner les résultats.
6. Formuler des hypothèses à vérifier.

Une information intéressante n'est pas automatiquement une vulnérabilité.

## 3. Banner grabbing

Le *banner grabbing* consiste à se connecter à un service et examiner les informations qu'il révèle : nom, logiciel, version ou protocole.

Exemples présents dans le cours :
- `nc 192.168.56.102 21` : contacter un service FTP sur le port 21; une bannière peut répondre `220 FTP Server ready`.
- `curl -I http://192.168.56.102` : demander les en-têtes HTTP; une réponse peut contenir `Server: Apache`.
- `nmap -sV 192.168.56.102` : détection de services et de versions.

Les bannières peuvent être masquées, modifiées ou inexactes; elles sont des indices.

## 4. Services fréquemment énumérés

### FTP — port 21/TCP
FTP (*File Transfer Protocol*) sert au transfert de fichiers. L'énumération peut rechercher le produit/version, l'accès anonyme et les fichiers accessibles.

Commande de connexion vue dans les notes : `ftp <IP_CIBLE>`.

### SMB — ports 139/445 TCP
SMB (*Server Message Block*) est notamment utilisé pour le partage de fichiers et de ressources dans les réseaux Windows. On peut chercher les partages, utilisateurs, groupes, nom de machine et accès invité.

Commandes vues :
- `smbclient`
- `smbclient -L //<IP_CIBLE> -N` : lister les partages en tentant une connexion sans mot de passe (`-N`).

`enum4linux -a 192.168.56.102` interroge des informations SMB/Windows accessibles.

### HTTP — port 80/TCP (HTTPS généralement 443)
L'énumération Web cherche le serveur, les technologies, les en-têtes, les pages et ressources accessibles. `curl -I` permet d'observer les en-têtes.

Les notes présentent **Gobuster** pour rechercher des ressources ou répertoires Web. Les résultats doivent être vérifiés : une ressource trouvée n'est pas automatiquement sensible ou vulnérable.

### DNS
DNS peut révéler des informations sur les noms et l'infrastructure. Le cours présente `dig` comme outil d'interrogation DNS.

### SNMP
SNMP peut exposer des informations de gestion et de configuration selon la version et la configuration. Le cours présente son énumération comme une source d'informations potentielle.

## 5. De l'information à l'hypothèse

Exemples :
- Un nom d'utilisateur découvert n'est pas une preuve qu'on peut se connecter avec ce compte.
- Une version ancienne n'est pas une preuve de vulnérabilité.
- Un partage SMB visible ne prouve pas que son contenu est modifiable.
- Une page Web accessible n'est pas automatiquement une faille.

L'étape suivante consiste à confronter les informations à des faiblesses connues et à valider les conditions.

## À savoir faire

- Expliquer la différence entre scanning et énumération.
- Choisir l'outil selon le service et l'information recherchée.
- Expliquer ce que révèle une bannière.
- Associer FTP, SMB, HTTP, DNS et SNMP à leurs informations possibles.
- Interpréter les résultats sans tirer de conclusions excessives.

## Pièges fréquents

- Confondre collecte d'information et exploitation.
- Croire que toute bannière donne une version fiable.
- Déduire une vulnérabilité à partir d'un simple nom d'utilisateur ou d'une version ancienne.
- Oublier que l'énumération contacte généralement la cible.

## Auto-évaluation

1. Quelle question le scan répond-il et quelle question l'énumération approfondit-elle ?
2. Que signifie *banner grabbing* ?
3. Que peut-on chercher avec SMB ?
4. Que fait `smbclient -L //<IP_CIBLE> -N` ?
5. Pourquoi un résultat Gobuster ou une bannière doit-il être interprété ?
