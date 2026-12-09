# 🌙 Code Clash V2.0 : Moon Knight Edition

Site web officiel de **Code Clash V2.0**, la compétition de programmation organisée par le club **ACM ENISo** (École Nationale d'Ingénieurs de Sousse, Tunisie) le **26 avril 2026**.

🔗 **Démo en ligne : https://code-clash-website.vercel.app/**

## ✨ Fonctionnalités

- **Thème Moon Knight / Égypte antique** : identité visuelle complète (palette, typographies Cinzel et EB Garamond, hiéroglyphes, séparateurs décoratifs).
- **Compte à rebours dynamique** jusqu'au jour de l'événement (jours, heures, minutes, secondes).
- **Carrousel infini** pour le bureau exécutif et le comité d'organisation :
  - technique du clonage de cartes pour une boucle sans saut visible,
  - responsive (3, 2 ou 1 carte selon la largeur de l'écran),
  - navigation par boutons, indicateurs (dots) et **gestes tactiles** (swipe).
- **Palmarès** des événements passés avec slider d'images et **modale plein écran** (navigation clavier : flèches et Échap).
- **Animations** : curseur personnalisé fluide (`requestAnimationFrame`), particules flottantes, apparitions progressives.
- **Inscription** via formulaire Google Forms et liens vers les réseaux sociaux (Instagram, Facebook).
- Navigation par sections : Événement, Comité, Club, Bureau.

## 🛠️ Stack technique

| Domaine | Technologies |
|---|---|
| Structure | HTML5 |
| Style | CSS3 (variables CSS, animations, media queries) |
| Logique | JavaScript vanilla (aucune dépendance) |
| Polices | Google Fonts (Cinzel, Cinzel Decorative, EB Garamond) |
| Hébergement | Vercel |

## 📁 Structure du projet

```
code-clash_website/
├── index.html      # Structure de la page
├── style.css       # Styles, thème et responsive
├── script.js       # Compte à rebours, carrousels, palmarès, animations
├── Images/         # Logos, photos du bureau/comité, galeries d'événements
├── react.txt       # Prototype de version React (non utilisé en production)
└── .gitignore
```

## 🚀 Lancer le projet en local

Le site est statique : aucune installation ni étape de build n'est nécessaire.

**Option 1 : ouvrir directement le fichier**

```bash
git clone https://github.com/bechakhaled1932-coder/code-clash_website.git
cd code-clash_website
# puis ouvrir index.html dans le navigateur
```

**Option 2 : serveur local (recommandé)**

```bash
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

## 🌐 Déploiement

Le site est déployé sur **Vercel** : https://code-clash-website.vercel.app/

Pour déployer votre propre copie :

1. Forker ce dépôt.
2. Importer le dépôt sur [vercel.com](https://vercel.com/new).
3. Laisser les paramètres par défaut (projet statique, pas de commande de build).

## ⚙️ Personnalisation

- **Date de l'événement** : modifier la date cible dans la fonction `updateCountdown()` de `script.js`.
- **Bureau et comité** : modifier les tableaux `bureau` et `committee` au début de `script.js` (nom, rôle, chemin de la photo dans `Images/`).
- **Palmarès** : modifier la liste des événements et leurs images dans `script.js`.

## 👤 Auteur

**Khaled Becha** : étudiant ingénieur en Télécommunications et Systèmes Embarqués à l'ENISo, Responsable Formation du bureau ACM ENISo 2025–2026.

- GitHub : [@bechakhaled1932-coder](https://github.com/bechakhaled1932-coder)
- LinkedIn : [khaled-becha](https://www.linkedin.com/in/khaled-becha)

## 📣 À propos d'ACM ENISo

ACM ENISo est la communauté des passionnés d'informatique de l'ENISo : ateliers, formations et compétitions comme Code Clash pour former la prochaine génération d'ingénieurs.

- [Instagram Code Clash](https://www.instagram.com/codeclash_eniso)
- [Facebook ENISo Code Clash](https://www.facebook.com/people/ENISo-Code-Clash/61570406530932/)
