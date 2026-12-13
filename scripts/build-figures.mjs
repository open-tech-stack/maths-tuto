// Compile les figures d'un module : TikZ (.tikz) et R (.R) -> SVG (web) + PDF (impression)
// Usage : node scripts/build-figures.mjs seconde/vecteurs
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const mod = process.argv[2];
if (!mod) { console.error("Usage: node scripts/build-figures.mjs <niveau/module>"); process.exit(1); }

const root = process.cwd();
const src = path.join(root, "course", mod, "figures");
const webOut = path.join(root, "public", "figures", mod);
const pdfOut = path.join(root, "course", mod, ".build", "figures");
const tmp = path.join(root, "course", mod, ".build", "tmp");
for (const d of [webOut, pdfOut, tmp]) fs.mkdirSync(d, { recursive: true });

const template = fs.readFileSync(path.join(root, "scripts/latex/figure-template.tex"), "utf8");
let ok = 0;
for (const f of fs.readdirSync(src).sort()) {
  const name = f.replace(/\.[^.]+$/, "");
  const file = path.join(src, f);
  try {
    if (f.endsWith(".tikz")) {
      const tex = template.replace("%%CONTENT%%", fs.readFileSync(file, "utf8"));
      const texFile = path.join(tmp, `${name}.tex`);
      fs.writeFileSync(texFile, tex);
      execFileSync("xelatex", ["-interaction=nonstopmode", "-halt-on-error", `-output-directory=${tmp}`, texFile], { stdio: "pipe" });
      fs.copyFileSync(path.join(tmp, `${name}.pdf`), path.join(pdfOut, `${name}.pdf`));
      execFileSync("pdftocairo", ["-svg", path.join(tmp, `${name}.pdf`), path.join(webOut, `${name}.svg`)]);
    } else if (f.endsWith(".R")) {
      execFileSync("Rscript", [file, path.join(tmp, name)], { stdio: "pipe" });
      fs.copyFileSync(path.join(tmp, `${name}.pdf`), path.join(pdfOut, `${name}.pdf`));
      fs.copyFileSync(path.join(tmp, `${name}.svg`), path.join(webOut, `${name}.svg`));
    } else continue;
    ok++; console.log("✓", f);
  } catch (e) {
    console.error("✗", f, String(e.stdout || e.message).split("\n").slice(-12).join("\n"));
    process.exitCode = 1;
  }
}
console.log(`${ok} figure(s) compilée(s)`);
