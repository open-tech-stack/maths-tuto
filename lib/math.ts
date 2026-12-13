import katex from "katex";

/**
 * Rendu des formules KaTeX CÔTÉ SERVEUR (au build).
 * Le HTML livré contient déjà les formules : aucune dépendance au JavaScript
 * du navigateur, affichage immédiat même sur connexion lente.
 *
 * Délimiteurs supportés : \( … \)  ·  \[ … \]  ·  $$ … $$
 */

const ENTITIES: Record<string, string> = {
  "&lt;": "<",
  "&gt;": ">",
  "&amp;": "&",
  "&quot;": '"',
  "&#39;": "'",
  "&nbsp;": " ",
};

function decode(s: string): string {
  return s.replace(/&(lt|gt|amp|quot|#39|nbsp);/g, (m) => ENTITIES[m] ?? m);
}

function render(tex: string, displayMode: boolean): string {
  return katex.renderToString(decode(tex).trim(), {
    displayMode,
    throwOnError: false,
    strict: "ignore",
    trust: false,
    output: "html",
  });
}

const MATH_RE = /\\\(([\s\S]+?)\\\)|\\\[([\s\S]+?)\\\]|\$\$([\s\S]+?)\$\$/g;

function renderText(text: string): string {
  return text.replace(MATH_RE, (_m, inline, bracket, dollars) => {
    if (inline !== undefined) return render(inline, false);
    return render(bracket ?? dollars, true);
  });
}

/** Rend les formules dans les nœuds TEXTE uniquement (jamais dans les balises/attributs). */
export function renderMathInHtml(html: string): string {
  return html
    .split(/(<[a-zA-Z/!][^>]*>)/)
    .map((part, i) => (i % 2 === 1 ? part : renderText(part)))
    .join("");
}

export function countMathErrors(renderedHtml: string): number {
  return (renderedHtml.match(/class="katex-error"/g) ?? []).length;
}
