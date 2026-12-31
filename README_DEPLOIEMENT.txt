GE CONSULTING — PACK GITHUB PAGES (PREMIER JALON)

Contenu :
- index.html : configurateur public
- admin.html : espace de démonstration (import manuel de JSON)
- assets/ : logo GE Consulting et visuels
- manifest.webmanifest + sw.js + icônes : base installable PWA / cache de l'interface
- CNAME : sous-domaine envisagé configurateur.ge-consulting.fr

PUBLICATION :
1. Créer un dépôt GitHub appartenant à GE Consulting (ex. ge-consulting-configurateur).
2. Déposer le contenu de ce dossier à la racine.
3. Activer Settings > Pages > Deploy from a branch > main / root.
4. Configurer le DNS du sous-domaine configurateur.ge-consulting.fr vers GitHub Pages, puis valider le domaine dans GitHub.
5. Pour l'espace admin, ne pas publier de vraies données dans ce prototype.

LIMITES IMPORTANTES :
Ce jalon est un prototype front-end statique. Le code de vérification email 123456 est fictif.
Le formulaire exporte un JSON local ; les demandes ne sont PAS envoyées automatiquement.
Les photos sont prévisualisées dans le navigateur, mais ne sont PAS envoyées vers un stockage.
admin.html est un visualiseur de fichiers JSON importés manuellement, PAS un portail privé sécurisé.
Avant tout usage réel, connecter un backend (ex. Supabase) avec authentification admin, règles RLS, stockage privé des images, fonction serveur pour les codes email, protection anti-abus, sauvegardes et journalisation. Ne pas traiter de vraies données clients avec ce prototype.
