# Sources des cours

Une seule source (Markdown) produit **la page web** et **le PDF** d'un chapitre.

```
course/seconde/vecteurs/
  module.json                 niveau, numéro et titre du module, liste des chapitres
  01-vecteurs.md              chapitre (Markdown + blocs)
  figures/*.tikz              figures de géométrie (TikZ)
  figures/*.R                 figures statistiques / fonctions (R)
```

## Générer

```bash
node scripts/build-figures.mjs seconde/vecteurs   # figures -> public/figures/ (SVG)
node scripts/build-course.mjs  seconde/vecteurs   # pages -> content/generated/ ; PDF -> public/pdf/
```

Prérequis (poste de rédaction uniquement, **pas sur Vercel**) : `pandoc`, `xelatex`
(polices TeX Gyre), `pdftocairo`, et `Rscript` pour les figures `.R`.
Les fichiers générés sont versionnés : Vercel ne fait que les servir.

## Écrire un chapitre

Blocs : `::: {.definition titre="..."}`, `theoreme`, `propriete`, `remarque`, `exemple`,
`methode`, `retenir`, `attention`, `demonstration`, `exercice`, `solution`.

Formules : `$...$` et `$$...$$` (LaTeX, mêmes commandes sur le web et dans le PDF —
écrire `\overrightarrow{AB}`, pas de macros personnalisées).

Figure statique : `![légende](nom-de-la-figure){width=50%}` (fichier `figures/nom-de-la-figure.tikz|R`).

Figure interactive (web) avec figure de repli (PDF) :
`::: {.interactive component="ChaslesExplorer" fallback="chasles" titre="..."}`.
Le composant doit être déclaré dans `components/dashboard/figures.ts`.

Après génération, déclarer le chapitre dans `data/cours.data.json`
(`contentFile`: `content/generated/...`, `pdfFile`: `/pdf/...`).

## Exercices, TD et devoirs

Déclarés dans `module.json` (`"ressources": ["exercices.md", "td.md", "devoir-1.md"]`), avec dans l'en-tête YAML
`type: exercices | td | devoir`, `slug`, `titre`, `soustitre`.
Le build produit pour chacun : la page web (corrections repliables), un PDF **sujet** (`<slug>-sujet.pdf`)
et un PDF **avec corrigés** (`<slug>.pdf`), puis met à jour `data/ressources.data.json`
(lu par les pages `/dashboard/exercices`, `/dashboard/td`, `/dashboard/devoirs`).

Encadré numéroté : `::: {.exercice nom="Problème" titre="..."}` (le `nom` est facultatif, « Exercice » par défaut),
suivi de `::: solution`.
