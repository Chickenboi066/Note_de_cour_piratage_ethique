# Semaine 9 — Les attaques par mots de passe

**Source :** `Notes_de_cours_-_Semaine_09.pdf` (5 pages)

## Objectif

Distinguer les attaques en ligne et hors ligne, comprendre les méthodes de recherche de mots de passe, le rôle de Hydra et John the Ripper, et interpréter correctement les résultats.

## 1. Pourquoi les mots de passe sont ciblés

Un identifiant désigne un compte; le mot de passe est un secret censé être connu de l'utilisateur. Un secret découvert ou réutilisé peut permettre une connexion ressemblant à celle d'un utilisateur légitime.

Les causes possibles diffèrent : mot de passe facile à deviner, réutilisation, hameçonnage ou fuite d'une base d'empreintes. Un formulaire de connexion, un compte ou un port SSH ouvert ne prouve pas une faiblesse.

## 2. Attaques en ligne et hors ligne

| Critère | En ligne | Hors ligne |
|---|---|---|
| Vérification | Service d'authentification | Copie d'empreintes fournie au testeur |
| Réseau | Nécessaire pour le service distant | Pas nécessaire pendant la recherche locale |
| Limites | Débit, délais, verrouillage, supervision, MFA | Calcul, algorithme, sel, coût, qualité du secret |
| Traces | Tentatives, journaux et alertes | Pas nécessairement de tentative sur le serveur |
| Outil cité | Hydra | John the Ripper |

Une attaque en ligne soumet des couples compte/mot de passe au mécanisme de connexion. Elle nécessite une autorisation explicite et un rythme contrôlé.

Une attaque hors ligne compare des candidats à des empreintes fournies dans un exercice. Une correspondance ne prouve pas qu'un service réel accepterait une connexion.

## 3. Méthodes de recherche

- **Dictionnaire** : essaie les mots présents dans une liste. Si le secret n'y figure pas, la recherche échoue même si le mot de passe est faible.
- **Force brute** : explore systématiquement les combinaisons d'un alphabet et d'une longueur donnés. Exemple du cours : 4 chiffres représentent (10^4 = 10,000) possibilités. Avec 26 lettres, passer de 6 à 8 positions multiplie l'espace par (26^2 = 676).
- **Hybride** : combine un mot connu et des transformations prévisibles (majuscule, chiffres, ponctuation, substitutions).
- **Password spraying** : essaie quelques mots de passe communs sur de nombreux comptes.
- **Credential stuffing** : réutilise des couples identifiant/mot de passe déjà exposés sur d'autres services.

Password spraying et credential stuffing sont des stratégies d'authentification en ligne, à distinguer d'une recherche exhaustive par force brute.

## 4. Empreinte, sel et coût de calcul

Un système ne devrait pas conserver les mots de passe en clair. Il stocke une empreinte produite par une fonction de dérivation/hachage adaptée.

`Secret + sel unique → fonction adaptée → empreinte stockée et paramètres`

- **Sel (salt)** : valeur distincte, idéalement aléatoire, pour chaque secret. Il n'a pas besoin d'être secret. Il rend moins efficaces les tables pré-calculées et fait que deux comptes avec le même mot de passe peuvent avoir des empreintes différentes.
- **Fonction adaptée** : volontairement coûteuse en calcul ou en mémoire. Le cours cite Argon2id, scrypt, bcrypt et PBKDF2.
- **SHA-256 simple** : trop rapide pour être recommandé seul comme mécanisme de stockage de mots de passe, même avec un sel.
- **Hachage ≠ chiffrement** : on ne déchiffre pas une empreinte; on vérifie si un candidat produit la même valeur selon le mécanisme.

Les rainbow tables sont des structures de pré-calcul. Le pass-the-hash est une réutilisation d'une valeur cryptographique comme élément d'authentification dans certains protocoles; ce n'est pas une recherche du mot de passe en clair. Ces sujets ne sont pas pratiqués pendant cette semaine.

## 5. Outils étudiés

- **Hydra** : automatise des essais d'identifiants sur certains services; outil de tests en ligne. La semaine présente son rôle, mais ne réalise pas de campagne réseau automatisée.
- **John the Ripper** : effectue notamment des recherches hors ligne sur des empreintes compatibles.

Commandes de démonstration fournies dans le cours :

`john --wordlist=mots_td5.txt --format=sha512crypt empreintes_td5.txt`

`john --show --format=sha512crypt empreintes_td5.txt`

Les empreintes du TD sont fabriquées par l'enseignant et ne proviennent pas de comptes réels.

## 6. Interpréter les résultats

- John retrouve un candidat : ce candidat correspond à l'empreinte fournie.
- Deux empreintes sont différentes : les sels ou paramètres peuvent différer; cela ne prouve pas que les mots de passe sont différents.
- Un mot de passe n'est pas retrouvé : il peut être absent du dictionnaire, le format peut être mal reconnu ou le test incomplet; cela ne prouve pas qu'il est impossible à casser.
- Un service refuse des tentatives : cela peut venir d'une défense ou d'un problème d'authentification.

Un outil exécuté n'est pas une preuve d'intrusion. Il faut documenter méthode, données, limites et résultat réellement démontré.

## 7. Prévention

1. Secrets longs, uniques et non prévisibles; gestionnaire de mots de passe.
2. Bloquer les secrets déjà compromis ou très courants.
3. Limiter les tentatives et surveiller les anomalies sans créer de déni de service par verrouillage abusif.
4. Activer la MFA; les méthodes résistantes à l'hameçonnage sont plus solides.
5. Stocker avec une fonction dédiée, des sels uniques et des paramètres de coût adaptés.
6. Révoquer les sessions ou renouveler les secrets touchés en cas de compromission avérée.
7. Journaliser et surveiller en protégeant les données personnelles.

Le document cite NIST SP 800-63B-4 (2025) pour son cadre particulier : au moins 15 caractères lorsqu'un mot de passe est le seul facteur, pas de règles de composition imposées et pas de changements périodiques sans raison. Ce repère ne s'applique pas automatiquement à tous les systèmes privés.

## À savoir faire

- Comparer en ligne et hors ligne.
- Définir dictionnaire, force brute et hybride.
- Distinguer password spraying et credential stuffing.
- Expliquer le rôle du sel et pourquoi un hachage rapide est inadapté.
- Associer Hydra aux tests en ligne et John aux empreintes hors ligne.
- Interpréter une réussite ou un échec sans surconclure.

## Auto-évaluation

1. Pourquoi un résultat John ne prouve-t-il pas un accès au service ?
2. Quelle différence entre attaque dictionnaire et force brute ?
3. Pourquoi deux comptes avec le même secret peuvent-ils avoir des empreintes différentes ?
4. Qu'est-ce qu'un password spraying ?
5. Pourquoi un dictionnaire qui échoue ne prouve-t-il pas un mot de passe solide ?
