// components/dashboard/ContentRenderer.tsx  (composant SERVEUR)
import path from "path";
import { promises as fs } from "fs";
import { BookOpen } from "lucide-react";
import { renderMathInHtml } from "@/lib/math";
import { figureRegistry } from "./figures";

/* ---------- parsing des props d'une figure (data-*) ---------- */
function toCamelCase(key: string): string {
  return key.replace(/-([a-z0-9])/gi, (_, c: string) => c.toUpperCase());
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function parseProps(attrString: string): Record<string, any> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const props: Record<string, any> = {};
  const attrRegex = /data-([\w-]+)=(?:"([^"]*)"|'([^']*)')/g;
  let m;
  while ((m = attrRegex.exec(attrString)) !== null) {
    const key = toCamelCase(m[1]);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let value: any = m[2] !== undefined ? m[2] : m[3];
    try {
      if (
        (value.startsWith("{") && value.endsWith("}")) ||
        (value.startsWith("[") && value.endsWith("]"))
      ) {
        value = JSON.parse(value);
      } else if (value !== "" && !isNaN(Number(value))) value = Number(value);
      else if (value === "true") value = true;
      else if (value === "false") value = false;
      else if (value === "null") value = null;
    } catch {
      /* on garde la chaîne */
    }
    props[key] = value;
  }
  return props;
}

const FIGURE_RE = /<div\s+data-component="([^"]+)"\s+([^>]*?)><\/div>/g;

function Draft() {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
      <BookOpen className="h-10 w-10 text-slate-400" />
      <p className="text-lg font-semibold text-[#1E293B] dark:text-white">
        Ce chapitre est en cours de rédaction
      </p>
      <p className="max-w-md text-sm text-slate-500 dark:text-slate-400">
        Le contenu sera publié très bientôt. Revenez consulter cette page.
      </p>
    </div>
  );
}

export default async function ContentRenderer({ filePath }: { filePath?: string }) {
  if (!filePath) return <Draft />;

  let html: string;
  try {
    html = await fs.readFile(
      path.resolve(process.cwd(), filePath.replace(/^\/+/, "")),
      "utf-8",
    );
  } catch {
    return <Draft />; // jamais de chemin serveur affiché au visiteur
  }

  // Formules rendues au build → présentes dans le HTML livré
  html = renderMathInHtml(html);

  // Découpage : segments HTML et figures
  const nodes: React.ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  FIGURE_RE.lastIndex = 0;
  while ((m = FIGURE_RE.exec(html)) !== null) {
    if (m.index > last) {
      nodes.push(
        <div key={`h-${last}`} dangerouslySetInnerHTML={{ __html: html.slice(last, m.index) }} />,
      );
    }
    const Figure = figureRegistry[m[1]];
    if (Figure) {
      nodes.push(<Figure key={`f-${m.index}`} {...parseProps(m[2])} />);
    } else {
      // Figure inconnue : message visible UNIQUEMENT en développement
      if (process.env.NODE_ENV !== "production") {
        nodes.push(
          <div key={`e-${m.index}`} className="my-4 rounded-lg border border-red-500/40 p-3 text-sm text-red-400">
            Figure « {m[1]} » non enregistrée (components/dashboard/figures.ts)
          </div>,
        );
      }
    }
    last = m.index + m[0].length;
  }
  if (last < html.length) {
    nodes.push(<div key={`h-${last}`} dangerouslySetInnerHTML={{ __html: html.slice(last) }} />);
  }

  return (
    <div className={`font-book max-w-none [&_.katex]:text-[1.05em] ${html.includes("class=\"bloc ") || html.includes("class=\"exercice") ? "cours" : "prose prose-lg prose-slate dark:prose-invert leading-relaxed"}`}>
      {nodes}
    </div>
  );
}
