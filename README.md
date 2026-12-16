# Site ARIB DIETS : étape 1

Site statique trilingue (arabe RTL, français, anglais), sans serveur ni base de données.
Il peut être hébergé gratuitement (GitHub Pages, Netlify, Cloudflare Pages).

## Fichiers
- `index.html` : squelette de la page
- `style.css` : charte graphique (bleu marine du logo, accent rouge grenade)
- `app.js` : navigation, changement de langue, affichage des pages
- `data.js` : tous les textes et contenus (articles, dossiers, liste des outils)
- `tools.js` : les 10 calculateurs patients (formules, textes AR/FR/EN, références)
- `logo.png`, `logo-white.png` : logo détouré

## Circuit de validation des articles
Chaque article dans `data.js` a un champ `status` :
1. `brouillon` : en cours de rédaction, invisible sur le site
2. `a-valider` : prêt pour votre relecture, invisible sur le site
3. `publie` : visible, uniquement après votre accord

La page `#relecture` liste tous les articles avec leur statut (à retirer ou protéger avant la mise en ligne publique).

## Règles éditoriales
- Références de moins de 5 ans, au format Vancouver, pour chaque article.
- Sources primaires (OMS, ANSES, EFSA, PubMed) ; aucun contenu repris de LaNutrition.fr.

## Outils patients (étape 2)
IMC, poids de forme, tour de taille / taille, besoins caloriques (Mifflin-St Jeor), macronutriments, besoins en eau, planificateur de repas, prise de poids pendant la grossesse, fonction rénale (CKD-EPI 2021, stades KDIGO 2024), sel et sodium.
Chaque outil (page `#outil-<id>`) montre sa formule, un avertissement et ses références au format Vancouver. Les publications d'origine des formules, plus anciennes que 5 ans, sont signalées comme telles.
