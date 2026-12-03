# Attaques Web — HTTP, SQLi, XSS, CSRF et IDOR

**Source :** `Notes_de_cours_-_Attaques_Web.pdf` (8 pages)

## Objectifs

Comprendre comment une application Web traite les données contrôlées par l'utilisateur, distinguer quatre familles de failles, observer une requête HTTP et proposer une vérification ciblée et une correction adaptée.

Les scénarios du document sont fictifs. Les manipulations doivent rester dans une application d'entraînement ou une cible explicitement autorisée.

## 1. HTTP, paramètres et sessions

Exemple de requête :

`GET /produit?id=42 HTTP/1.1`

- `GET` : méthode HTTP.
- `/produit` : route ou ressource.
- `id=42` : paramètre transmis.
- `Host` : nom d'hôte demandé.
- `Cookie` : peut contenir un identifiant de session.

Les données contrôlables ne sont pas uniquement dans l'URL : elles peuvent se trouver dans le corps d'une requête POST, les en-têtes, les cookies ou le chemin.

Une réponse comporte un code d'état, des en-têtes et parfois un corps. Un code 200 ne prouve pas à lui seul que l'action métier a réussi; un 403 ne prouve pas qu'aucune autre route n'expose la ressource.

### Authentification et autorisation

- **Authentification** : « Qui est à l'origine de cette requête ? »
- **Autorisation** : « Cette identité a-t-elle le droit d'effectuer cette action sur cette ressource précise ? »

Un cookie peut identifier Alice sans lui donner accès aux données de Bob. Le serveur doit vérifier les droits pour chaque demande pertinente. Masquer un bouton dans l'interface ne suffit pas.

## 2. Observer avec Burp Suite

Burp Suite sert d'intermédiaire entre le navigateur de test et l'application :
- **Proxy** : inspecter les échanges HTTP(S).
- **Repeater** : rejouer une requête et modifier un élément à la fois.

Démarche :
1. Identifier le paramètre pertinent et établir une réponse de référence.
2. Modifier une seule valeur.
3. Renvoyer la requête dans le cadre autorisé.
4. Comparer code HTTP, contenu, redirection, message d'erreur et état réel de la ressource.
5. Conserver les preuves utiles sans capturer inutilement des données sensibles.

Changer `id=42` en `id=43` n'est pas automatiquement une faille. Il faut démontrer qu'un contrôle attendu est réellement contourné.

## 3. Injection SQL (SQLi)

**Mécanisme :** une application mélange une entrée non fiable à la structure d'une requête SQL. La base de données peut interpréter une partie de l'entrée comme une instruction plutôt que comme une simple valeur.

Exemple de construction vulnérable :

`requete = "SELECT * FROM produits WHERE id = " + id_saisi`

Le problème est la concaténation : code et donnée ne sont pas séparés.

### Impacts possibles
- lecture de données non autorisées;
- modification ou suppression si le compte SQL possède ces droits;
- contournement possible d'une vérification mal implémentée.

Une erreur SQL peut suggérer une piste, mais ne prouve pas une injection exploitable. Les effets dépendent de la requête, du langage, du moteur et des permissions.

### Correction centrale : requêtes paramétrées

Exemple Python/SQLite du cours :

```python
curseur.execute(
    "SELECT * FROM produits WHERE id = ?",
    (id_saisi,)
)
```

La requête et la valeur sont séparées. Ajouter validation des types, privilèges SQL limités, gestion prudente des erreurs et mises à jour. L'échappement manuel n'est pas un remplacement général des paramètres.

## 4. Cross-Site Scripting (XSS)

**Mécanisme :** du contenu non fiable est placé dans un contexte où le navigateur l'interprète comme du code actif, généralement JavaScript.

Exemple pédagogique de chaîne :
`<script>alert("XSS")</script>`

Dans une application d'entraînement vulnérable, l'exécution d'une alerte peut servir de preuve non destructive.

### Trois formes

| Type | Fonctionnement | Exemple |
|---|---|---|
| Réfléchie | Une donnée de requête est réinsérée dans la réponse | Terme de recherche réaffiché sans encodage |
| Stockée | Une donnée est enregistrée puis affichée plus tard | Commentaire visible par d'autres |
| DOM-based | Le JavaScript côté navigateur utilise une donnée non fiable dans un contexte dangereux | Fragment d'URL transformé en HTML |

Une XSS stockée ne touche que les personnes qui rencontrent l'élément vulnérable. Une XSS réfléchie n'est pas simplement « un script stocké dans l'URL ».

### Protections
- encoder les sorties selon le contexte (HTML, attribut, URL, JavaScript);
- utiliser des API DOM sûres comme `textContent`;
- éviter d'insérer des chaînes non fiables avec `innerHTML`;
- utiliser une CSP en défense supplémentaire, pas comme remplacement de l'encodage.

`zone.textContent = commentaire;` affiche du texte; `innerHTML` interprète du HTML.

Le vol de cookies n'est pas automatique; HttpOnly empêche les scripts de lire directement les cookies qui possèdent cet attribut, mais ne supprime pas tous les risques XSS.

## 5. Cross-Site Request Forgery (CSRF)

**Mécanisme :** un site tiers tente de faire envoyer par le navigateur d'un utilisateur authentifié une requête qui déclenche une action non souhaitée. Le serveur fait trop confiance aux informations de session envoyées automatiquement.

Le scénario dépend des cookies, de SameSite, des méthodes HTTP, des jetons et de la logique métier. La CSRF n'a pas nécessairement besoin de lire la réponse. CORS seul n'est donc pas une défense anti-CSRF complète.

### Protections
- jeton anti-CSRF imprévisible, lié au contexte utilisateur et vérifié côté serveur;
- configuration SameSite appropriée;
- vérification Origin ou Referer lorsque pertinente;
- ne pas modifier l'état avec une simple requête GET;
- confirmation ou réauthentification pour certaines actions sensibles.

Une session valide ne prouve pas que l'utilisateur a voulu effectuer chaque action.

## 6. IDOR — Insecure Direct Object Reference

**Mécanisme :** l'application expose une référence directe à une ressource mais ne vérifie pas correctement si l'utilisateur courant peut y accéder.

Exemple :
- `GET /factures/1042` → facture d'Alice;
- `GET /factures/1043` → facture de Bob.

Changer l'identifiant n'est pas en soi une vulnérabilité. La faille existe si le serveur retourne la facture de Bob à Alice sans autorisation.

Des identifiants difficiles à deviner ne remplacent pas le contrôle d'accès. Le serveur doit vérifier les droits sur l'objet exact pour les pages, API, téléchargements et fonctions d'administration. Tester les accès horizontaux (A versus B) et verticaux (utilisateur versus administrateur).

## 7. Comparaison rapide

| Famille | Cause | Question de diagnostic | Protection centrale |
|---|---|---|---|
| SQLi | Entrée intégrée à une instruction SQL | La donnée change-t-elle le sens de la requête ? | Requêtes paramétrées |
| XSS | Contenu non fiable exécuté par le navigateur | La sortie devient-elle du code actif ? | Encodage contextuel / API sûres |
| CSRF | Action acceptée sans preuve suffisante d'intention | Un site tiers peut-il déclencher l'action avec la session ? | Jetons anti-CSRF / contrôle d'origine |
| IDOR | Contrôle d'accès incorrect à un objet | Un compte accède-t-il à l'objet d'un autre ? | Autorisation serveur par objet |

## 8. Démarche de test et documentation

1. Décrire le fonctionnement métier attendu : qui peut consulter, saisir ou modifier quoi ?
2. Capturer une requête de référence.
3. Identifier les valeurs contrôlables.
4. Formuler une hypothèse testable.
5. Modifier une seule valeur et effectuer une vérification limitée.
6. Distinguer observation, interprétation et éléments non confirmés.
7. Évaluer un impact crédible et recommander une correction qui traite la cause.
8. Retester si le mandat le prévoit.

Une fiche de constat devrait préciser : fonctionnalité, compte/role de test, requête de référence, valeur modifiée, réponse observée, contrôle attendu, preuve, impact, limites et recommandation.

## À savoir faire

- Lire une requête HTTP et repérer ses paramètres.
- Distinguer authentification et autorisation.
- Expliquer le mécanisme et la correction de SQLi, XSS, CSRF et IDOR.
- Comparer les quatre familles sans les confondre.
- Décrire l'utilisation de Proxy et Repeater dans une vérification contrôlée.

## Pièges fréquents

- Croire que tout paramètre modifiable est vulnérable.
- Confondre code HTTP et succès réel de l'action.
- Dire qu'une erreur SQL prouve une SQLi.
- Confondre XSS et CSRF.
- Croire qu'un identifiant aléatoire corrige un IDOR.
- Croire qu'une session authentifiée autorise toutes les ressources.

## Hors périmètre explicite des notes

Les prolongements suivants sont cités comme complémentaires, mais ne sont pas développés dans cette séance : injection SQL avancée/aveugle, sqlmap, traversée de répertoires, SSRF et problèmes complexes de session. Le document précise aussi que le quiz cumulatif de fin de séance est une évaluation distincte dont le contenu s'arrête aux attaques par mots de passe.
