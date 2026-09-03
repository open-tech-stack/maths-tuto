// components/dashboard/MathContent.tsx
/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { JSX, useEffect, useRef, useState } from "react";
import renderMathInElement from "katex/contrib/auto-render";
import VectorFigure from "./VectorFigure";
import CircleFigure from "./CircleFigure";

// Map des composants disponibles
const componentMap: Record<string, React.ComponentType<any>> = {
  VectorFigure,
  CircleFigure,
};

export default function MathContent({ html }: { html: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [content, setContent] = useState<(string | JSX.Element)[]>([]);

  useEffect(() => {
    const parsed = parseComponents(html);
    setContent(parsed);
  }, [html]);

  useEffect(() => {
    if (containerRef.current) {
      try {
        renderMathInElement(containerRef.current, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "\\[", right: "\\]", display: true },
            { left: "\\(", right: "\\)", display: false },
          ],
          throwOnError: false,
        });
      } catch (error) {
        console.warn("KaTeX render error:", error);
      }
    }
  }, [content]);

  return (
    <div
      ref={containerRef}
      className="font-book prose prose-lg prose-slate dark:prose-invert max-w-none leading-relaxed [&_.katex]:text-[1.05em]"
    >
      {content.map((item, index) => {
        if (typeof item === "string") {
          return <div key={index} dangerouslySetInnerHTML={{ __html: item }} />;
        }
        return item;
      })}
    </div>
  );
}

// Convertit "highlighted-arcs" -> "highlightedArcs"
function toCamelCase(key: string): string {
  return key.replace(/-([a-z0-9])/gi, (_, c: string) => c.toUpperCase());
}

// ✅ Fonction pour parser les props depuis les data-attributes
// Accepte les valeurs entre guillemets DOUBLES ("...") ou SIMPLES ('...'),
// ce qui est indispensable pour les props JSON (data-points='[{"label":...}]').
function parsePropsFromDataAttributes(attrString: string): Record<string, any> {
  const props: Record<string, any> = {};

  // data-nom-attribut="valeur"  OU  data-nom-attribut='valeur'
  const attrRegex = /data-([\w-]+)=(?:"([^"]*)"|'([^']*)')/g;
  let match;

  while ((match = attrRegex.exec(attrString)) !== null) {
    const key = toCamelCase(match[1]);
    // match[2] = valeur si guillemets doubles, match[3] = valeur si guillemets simples
    let value: any = match[2] !== undefined ? match[2] : match[3];

    try {
      // Essayer de parser le JSON pour les objets et tableaux
      if (value.startsWith("{") && value.endsWith("}")) {
        value = JSON.parse(value);
      } else if (value.startsWith("[") && value.endsWith("]")) {
        value = JSON.parse(value);
      } else if (!isNaN(Number(value)) && value !== "") {
        value = Number(value);
      } else if (value === "true") {
        value = true;
      } else if (value === "false") {
        value = false;
      } else if (value === "null") {
        value = null;
      }
      // Sinon, garder comme string
    } catch (error) {
      // Si le parsing JSON échoue, garder la valeur comme string
      console.debug(`[MathContent] Parse error for ${key}:`, error);
    }

    props[key] = value;
  }

  return props;
}

// ✅ Fonction principale de parsing
function parseComponents(html: string): (string | JSX.Element)[] {
  const results: (string | JSX.Element)[] = [];

  // Regex pour les div avec data-component
  const divRegex = /<div\s+data-component="([^"]+)"\s+([^>]*?)><\/div>/g;
  let lastIndex = 0;
  let match;

  while ((match = divRegex.exec(html)) !== null) {
    // Texte avant la balise
    if (match.index > lastIndex) {
      results.push(html.substring(lastIndex, match.index));
    }

    const componentType = match[1];
    const attrString = match[2];
    const Component = componentMap[componentType];

    if (!Component) {
      // Si le composant n'existe pas, on garde le HTML brut
      results.push(
        `<div data-component="${componentType}" ${attrString}></div>`,
      );
      lastIndex = match.index + match[0].length;
      continue;
    }

    try {
      const props = parsePropsFromDataAttributes(attrString);
      results.push(<Component key={`comp-${match.index}`} {...props} />);
    } catch (error) {
      console.error(
        `[MathContent] Error parsing component ${componentType}:`,
        error,
      );
      results.push(
        `<div data-component="${componentType}" ${attrString}></div>`,
      );
    }

    lastIndex = match.index + match[0].length;
  }

  // Texte restant
  if (lastIndex < html.length) {
    results.push(html.substring(lastIndex));
  }

  return results;
}
