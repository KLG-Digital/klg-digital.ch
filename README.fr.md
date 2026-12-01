<div align="center">

<h1 align="center">
<br>
<a href="https://klg-digital.ch">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="images/KLG-Digital-blanc.png">
<img src="images/KLG-Digital-noir.png" alt="Logo KLG Digital" width="140">
</picture>
</a>
<br>
<b>KLG Digital</b>
<br>
</h1>

[English](./README.md) · **Français**

[![Site](https://img.shields.io/badge/site-klg--digital.ch-a855f7.svg)](https://klg-digital.ch)
[![Hébergement](https://img.shields.io/badge/h%C3%A9bergement-GitHub%20Pages-222222.svg)](https://pages.github.com)
[![Technique](https://img.shields.io/badge/HTML%20%7C%20CSS%20%7C%20JavaScript-sans%20framework-blue.svg)](#technique)
[![Sitemap](https://github.com/KLG-Digital/klg-digital.ch/actions/workflows/update-sitemap.yml/badge.svg)](https://github.com/KLG-Digital/klg-digital.ch/actions/workflows/update-sitemap.yml)

[**Voir le site**](https://klg-digital.ch) · [**Fonctionnalités**](#fonctionnalités) · [**Démarrage rapide**](#démarrage-rapide) · [**Contact**](https://klg-digital.ch/contact/)

</div>

---

## Description

**KLG Digital** est le site personnel de Kevin Lemos Graça, informaticien CFC en infrastructure basé dans le Chablais vaudois. Il réunit quatre activités — **IT**, **vidéo**, **photo** et **acting** — ainsi que le parcours professionnel, les programmes publiés et un formulaire de contact.

## Pages

| Page | Contenu |
|------|---------|
| [Accueil](https://klg-digital.ch/) | Les quatre activités, présentées en planètes |
| [IT](https://klg-digital.ch/it/) · [Vidéo](https://klg-digital.ch/video/) · [Photo](https://klg-digital.ch/photo/) | Prestations et réalisations |
| [Acting](https://klg-digital.ch/acting/) | Portfolio : profil, formation et projets |
| [Services](https://klg-digital.ch/services/) | Vue d'ensemble des prestations |
| [Parcours](https://klg-digital.ch/parcours/) | Parcours professionnel |
| [Programmes](https://klg-digital.ch/programmes/) | Programmes publiés |
| [À propos](https://klg-digital.ch/apropos/) · [Contact](https://klg-digital.ch/contact/) | Présentation et formulaire |
| [Confidentialité](https://klg-digital.ch/privacy/) | Traitement des données |

## Fonctionnalités

| # | Fonctionnalité | Description |
|---|----------------|-------------|
| 1 | Deux thèmes | Ciel étoilé en mode sombre, surface lunaire en mode clair |
| 2 | Horizon vivant | En mode clair, la lune monte au défilement et le texte s'adapte |
| 3 | Parcours animé | Météorite en mode sombre, rover martien en mode clair |
| 4 | Portfolio acting | Projets classés par type et par date, vidéos dans une fenêtre intégrée |
| 5 | Avant / après | Curseur de comparaison pour la retouche photo |
| 6 | Mobile | Mise en page et menu adaptés aux petits écrans |
| 7 | Accessibilité | Animations réduites si le système le demande |
| 8 | Sitemap | Régénéré automatiquement à chaque push |

## Aperçu

| Sombre | Clair |
|:---:|:---:|
| <img src="docs/screenshots/accueil-sombre.png" alt="Accueil en mode sombre" width="420"> | <img src="docs/screenshots/accueil-clair.png" alt="Accueil en mode clair" width="420"> |

## Démarrage rapide

```bash
git clone https://github.com/KLG-Digital/klg-digital.ch.git
cd klg-digital.ch
python3 -m http.server 8000
```

Ouvrir ensuite <http://localhost:8000>. Aucune installation ni compilation n'est nécessaire.

## Technique

HTML, CSS et JavaScript, hébergés sur GitHub Pages avec un nom de domaine personnalisé. Le formulaire de contact utilise [Web3Forms](https://web3forms.com), les icônes viennent de [Font Awesome](https://fontawesome.com).

<details>
<summary><b>Structure du projet</b></summary>
<br>

```
index.html         accueil
*/index.html       une page par dossier
style.css          styles communs
js/theme.js        thème sombre / clair
js/navbar.js       barre de navigation partagée
js/footer.js       pied de page partagé
js/stars.js        fond étoilé (mode sombre)
js/moon.js         surface lunaire (mode clair)
js/services.js     liste des services (source unique)
images/            logos et illustrations
docs/screenshots/  images du README
```

</details>

<details>
<summary><b>Mettre à jour le contenu</b></summary>
<br>

| Quoi | Où |
|------|----|
| Services proposés | `SERVICES_DATA` dans `js/services.js` |
| Projets d'acting | `PROJECTS` dans `acting/index.html` |
| Bande démo | `DEMO_REEL` dans `acting/index.html` |
| Comparaisons avant / après | `COMPARISONS` dans `photo/index.html` |

Le workflow ajoute un commit après chaque push : faire un `git pull --rebase` avant de reprendre le travail. Une nouvelle page doit aussi être ajoutée au sitemap dans `.github/workflows/update-sitemap.yml`.

</details>

## Auteur

| [StarKev](https://github.com/StarKev) |
|---------------------------------------|
| [![StarKev](https://avatars.githubusercontent.com/u/122538129?s=80&v=4)](https://github.com/StarKev) |

## Licence

Copyright (C) 2026 Kevin Lemos Graça (StarKev) — KLG Digital.

Tous droits réservés : textes, photos, vidéos, logos et code ne peuvent pas être réutilisés sans autorisation. Les logos d'entreprises appartiennent à leurs propriétaires respectifs.
