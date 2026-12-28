AVIATOR PREDICTOR PRO — CORRECTION APP

Ce projet utilise React + Vite. Les fichiers réels sont :
- client/index.html : page HTML d'entrée
- client/src/App.jsx : logique principale de l'application (équivalent du fichier app.js)
- client/src/styles.css : style principal (équivalent de style.css)
- client/src/step6.css : styles de connexion, abonnement et demandes Premium

Installation :
1. Décompresser ce patch à la racine du projet et accepter le remplacement des fichiers.
2. Conserver client/src/main.jsx : il charge App.jsx et styles.css.
3. Dans client, exécuter npm install puis npm run build.
4. Vérifier que client/.env.local contient VITE_SUPABASE_URL et VITE_SUPABASE_PUBLISHABLE_KEY.
5. Exécuter les scripts SQL déjà fournis dans database/auth-step6.sql, database/membership-step7.sql et database/payment-requests-step8.sql dans cet ordre.

Corrections :
- Attente de la vérification de session avant d'afficher l'écran de connexion (évite le flash de connexion).
- Gestion des erreurs réseau lors du chargement de l'abonnement et des demandes de paiement.
- Vérification de la session avant l'envoi d'une demande Premium.
- Texte de description correct sur la page Abonnement.
- Métadonnées HTML et ajustements CSS responsive.

Important : l'application ne peut pas produire de vraies données Aviator sans une source officielle autorisée et configurée. Le système de demande Premium n'encaisse pas les paiements automatiquement.
