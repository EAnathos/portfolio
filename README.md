# Portfolio EAnathos

Portfolio personnel construit avec **[Astro](https://docs.astro.build/)**, en français et en anglais. Le site presente mes projets, competences, et une section photo.

## Apercu

- Accueil : A propos, Stack, Projets, Photo, Contact.
- Photographie : une fiche par sujet, la page prend les couleurs de la photo choisie.

## Modifier le contenu

- **Tampon « Embauché ! »** : `jobStatus` dans `src/data/portfolioData.ts` (`'hired'` ou `'looking'`). Change aussi le texte sous le bouton de l'accueil.
- **Stack et projets** : `src/data/portfolioData.ts`.
- **Photos** : deposer le fichier dans `src/assets/photography/`, puis completer la fiche et la couleur dans `src/data/photography.ts`.
- **Textes** : `src/i18n/translations.ts`.

## Structure du projet

```mermaid
graph TD
	root["/"]
	root --> src[src/]
	src --> components[components/]
	src --> layouts[layouts/]
	src --> pages[pages/]
	src --> styles[styles/]
	root --> pkg[package.json]
	root --> ts[tsconfig.json]
```

## Commandes

Toutes les commandes se lancent a la racine du projet :

| Commande         | Action                                  |
| :--------------- | :-------------------------------------- |
| `npm install`    | Installe les dependances                |
| `npm run dev`    | Lance le serveur local (localhost:4321) |
| `npm run build`  | Genere le build de production           |
| `npm run preview`| Previsualise le build                   |
