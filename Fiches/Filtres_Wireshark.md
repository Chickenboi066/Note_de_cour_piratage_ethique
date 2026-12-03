# Wireshark — Filtres d'affichage

**Source :** `Filtre_Wireshark.pdf` (1 page)

Ces filtres servent à isoler des paquets dans une capture. Les saisir dans la barre de filtre d'affichage Wireshark.

| Objectif | Filtre |
|---|---|
| Tout TCP | `tcp` |
| Tout UDP | `udp` |
| Ping / ICMP | `icmp` |
| Une machine (source ou destination) | `ip.addr == 192.168.56.102` |
| Trafic vers une machine | `ip.dst == 192.168.56.102` |
| FTP | `tcp.port == 21` |
| HTTP | `tcp.port == 80` ou `http` |
| SMB | `tcp.port == 445` ou `smb` |
| DNS | `udp.port == 53` ou `dns` |
| Paquets SYN | `tcp.flags.syn == 1` |
| SYN initial (sans ACK) | `tcp.flags.syn == 1 and tcp.flags.ack == 0` |
| SYN/ACK | `tcp.flags.syn == 1 and tcp.flags.ack == 1` |
| RST | `tcp.flags.reset == 1` |
| Requête HTTP | `http.request` |
| Réponse HTTP | `http.response` |
| Une conversation TCP | `tcp.stream eq N` (remplacer N par le numéro du flux) |

## Comment choisir rapidement ?

- Chercher un protocole : `tcp`, `udp`, `icmp`, `dns`, `http`.
- Chercher une machine : `ip.addr == IP`.
- Chercher uniquement le trafic entrant vers une destination : `ip.dst == IP`.
- Comprendre l'établissement TCP : filtrer SYN initial, puis SYN/ACK et RST.
- Suivre une conversation : utiliser `tcp.stream eq N`.

**À retenir :** `ip.addr` filtre la source ou la destination; `ip.dst` filtre uniquement l'adresse de destination.

## Auto-évaluation

1. Quel filtre montre les paquets SYN initiaux ?
2. Comment afficher le trafic associé à une IP, qu'elle soit source ou destination ?
3. Quelle différence entre `ip.addr` et `ip.dst` ?
4. Comment isoler une conversation TCP précise ?
