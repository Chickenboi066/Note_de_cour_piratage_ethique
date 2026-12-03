# Laboratoire 1 — Solution et interprétation

**Source :** `Laboratoire_1_-_Solution.pdf` (10 pages)

Cette fiche reprend la solution pédagogique du laboratoire. Les IP sont des exemples : elles varient selon le réseau utilisé. N'exécuter les commandes que dans le laboratoire autorisé.

## 1. Environnement du laboratoire

Exemples du document :
- Kali : `192.168.56.10`
- Metasploitable 2 : `192.168.56.101`
- Réseau : `192.168.56.0/24`

Commandes :
```bash
ip addr
ip route
```

Elles permettent d'examiner les interfaces et les routes. Le préfixe observé avec l'adresse IP aide à déterminer le réseau à scanner. Connaître le réseau autorisé évite de tester des systèmes hors périmètre.

## 2. Découverte des hôtes

```bash
nmap -sn 192.168.56.0/24
```

`-sn` demande une découverte d'hôtes sans scan de ports classique. Le résultat peut montrer Kali, l'hôte/hyperviseur et Metasploitable. Il faut distinguer sa propre machine de la cible.

## 3. Scan initial et interprétation

```bash
nmap 192.168.56.101
```

Metasploitable 2 expose volontairement plusieurs services. Le document cite notamment :

| Port | Service courant |
|---:|---|
| 21 | FTP |
| 22 | SSH |
| 23 | Telnet |
| 25 | SMTP |
| 53 | DNS |
| 80 | HTTP |
| 111 | rpcbind |
| 139 / 445 | NetBIOS / SMB |
| 3306 | MySQL |
| 5432 | PostgreSQL |
| 5900 | VNC |
| 8180 | HTTP / Tomcat |

`open` signifie qu'un service accepte des communications sur ce port. Cela ne prouve pas une vulnérabilité.

## 4. TCP Connect et SYN scan

```bash
nmap -sT 192.168.56.101
sudo nmap -sS 192.168.56.101
```

- `-sT` : connexion TCP normale, schéma SYN → SYN/ACK → ACK.
- `-sS` : SYN scan; le schéma simplifié du cours montre SYN → SYN/ACK → RST pour un port ouvert. Le handshake normal n'est pas complété.

Le SYN scan n'est pas invisible : un IDS ou un pare-feu peut identifier le trafic.

## 5. Scan de tous les ports TCP

```bash
sudo nmap -sS -p- 192.168.56.101
```

Avantage : découvrir des services sur des ports qui ne seraient pas examinés dans un scan par défaut. Inconvénients : durée plus longue, plus de trafic et activité potentiellement plus visible.

Le document cite notamment les ports 1099, 1524, 2121, 3632, 6000, 6667, 8009 et 8180 comme ports supplémentaires pouvant être remarqués sur Metasploitable 2. Les résultats dépendent de l'image.

## 6. Détection de versions et système d'exploitation

```bash
nmap -sV 192.168.56.101
sudo nmap -O 192.168.56.101
sudo nmap -sS -sV -O 192.168.56.101
```

- `-sV` : ajoute l'identification du produit et de la version probable.
- `-O` : estime le système d'exploitation par fingerprinting du comportement réseau.
- La commande combinée associe SYN scan, détection de versions et estimation de l'OS.

Exemples de versions attendues sur une installation classique : vsftpd 2.3.4, OpenSSH 4.7p1, Apache 2.2.8, MySQL 5.0.51a, etc. Les résultats peuvent varier. Une estimation d'OS ou de version reste une estimation.

## 7. NSE et HTTP

```bash
nmap --script=http-title -p 80 192.168.56.101
nmap --script=http-headers -p 80 192.168.56.101
```

- `http-title` récupère le titre HTML de la ressource Web.
- `http-headers` affiche les en-têtes renvoyés, par exemple Server, Content-Type, Date ou Connection selon la réponse.

## 8. DVWA et autorisation

Metasploitable 2 fournit normalement une page regroupant des applications Web vulnérables. DVWA est classiquement accessible à :

`http://192.168.56.101/dvwa/`

DVWA est une application volontairement vulnérable conçue pour l'apprentissage. L'activité est permise parce que la cible est installée dans un environnement contrôlé et explicitement prévu pour les expérimentations.

Même technique + cible différente + absence d'autorisation = situation juridique différente.

## 9. Scan UDP

```bash
sudo nmap -sU -p 53,69,111,137,161 192.168.56.101
```

Interpréter les états `open`, `closed` et `open|filtered`. UDP n'a pas le handshake TCP; l'absence de réponse ne permet pas toujours de conclure qu'un port est fermé.

## 10. Conclusion de laboratoire

Les services à approfondir peuvent inclure FTP, HTTP, SMB, MySQL, Telnet, SSH et Tomcat. Il faut justifier le choix :
- HTTP : plusieurs applications Web semblent présentes, dont DVWA.
- FTP : service exposé dont la configuration mérite une analyse.
- SMB : peut révéler partages, utilisateurs ou informations supplémentaires.

Réponse conceptuelle attendue :
- **Scanner** : collecter des informations sur les systèmes et services accessibles.
- **Exploiter** : tirer parti d'une faiblesse pour obtenir un effet sur le système.

Conclusion type : la cible est une machine Linux exposant plusieurs services réseau; la reconnaissance révèle une surface d'attaque importante à approfondir.

## Barème du laboratoire (40 points)

| Élément | Points |
|---|---:|
| Identification réseau et cible | 4 |
| Découverte des ports | 2 |
| Compréhension -sT / -sS | 3 |
| Scan complet et interprétation | 4 |
| Services et versions | 6 |
| Détection OS | 2 |
| Commande combinée | 3 |
| NSE | 4 |
| DVWA / périmètre éthique | 2 |
| UDP | 2 |
| Cartographie et conclusion | 6 |
| **Total** | **40** |

Le barème accorde davantage de poids à l'interprétation qu'à la simple exécution : il faut être capable d'expliquer ce que les résultats signifient et leurs limites.
