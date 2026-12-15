// ============================================================
//  Génère, à partir des sources Markdown d'un module :
//    - la page web de chaque chapitre   -> content/generated/<module>/<slug>.html
//    - le PDF de chaque chapitre         -> public/pdf/<module>/<slug>.pdf
//    - le PDF du module complet          -> public/pdf/<module>/<moduleId>-complet.pdf
//  Prérequis : pandoc, xelatex, (figures déjà compilées : build-figures.mjs)
//  Usage : node scripts/build-course.mjs seconde/vecteurs
// ============================================================
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const mod = process.argv[2];
if (!mod) { console.error("Usage: node scripts/build-course.mjs <niveau/module>"); process.exit(1); }

const root = process.cwd();
const srcDir = path.join(root, "course", mod);
const cfg = JSON.parse(fs.readFileSync(path.join(srcDir, "module.json"), "utf8"));
const buildDir = path.join(srcDir, ".build");
const htmlOut = path.join(root, "content", "generated", mod);
const pdfOut = path.join(root, "public", "pdf", mod);
const filter = path.join(root, "scripts/filters/cours.lua");
const preamble = path.join(root, "scripts/latex/preamble.tex");
const preambleModule = path.join(root, "scripts/latex/preamble-module.tex");
for (const d of [buildDir, htmlOut, pdfOut]) fs.mkdirSync(d, { recursive: true });

const texEsc = (s) => s.replace(/[\\&%$#_{}]/g, (c) => "\\" + c).replace(/~/g, "\\textasciitilde{}");

function meta(md) {
  const m = md.match(/^---\n([\s\S]*?)\n---\n/);
  const get = (k) => (m?.[1].match(new RegExp(`^${k}:\\s*"?(.*?)"?\\s*$`, "m")) ?? [])[1];
  return { chapitre: Number(get("chapitre")), slug: get("slug"), titre: get("titre"), type: get("type"), soustitre: get("soustitre"), body: md.replace(/^---\n[\s\S]*?\n---\n/, "") };
}

/** Espaces insécables à la française (hors formules et hors balises). */
function frenchTypography(html) {
  let inMath = false;
  return html.split(/(<[a-zA-Z/!][^>]*>)/).map((part, i) => {
    if (i % 2 === 1) {
      if (/^<span class="math/.test(part)) inMath = true;
      else if (inMath && part === "</span>") inMath = false;
      return part;
    }
    if (inMath) return part;
    return part
      .replace(/ ([:;!?»])/g, "\u00a0$1")
      .replace(/(«) /g, "$1\u00a0");
  }).join("");
}

const run = (cmd, args, opts = {}) => {
  try { return execFileSync(cmd, args, { stdio: "pipe", ...opts }); }
  catch (e) {
    console.error(`✗ ${cmd} a échoué :\n` + String(e.stderr || e.message).split("\n").slice(0, 25).join("\n"));
    process.exit(1);
  }
};
const figArgs = (fmt) => ["-M", fmt === "web" ? `figdir_web=/figures/${mod}` : "figdir_tex=figures"];

const chapters = cfg.fichiers.map((f) => ({ file: f, ...meta(fs.readFileSync(path.join(srcDir, f), "utf8")) }));
const entetePdf = `Module ${cfg.moduleNumero} \\textbullet{} ${texEsc(cfg.moduleTitre)}`;

// ---------- 1) Pages web ----------
for (const ch of chapters) {
  const html = run("pandoc", [
    path.join(srcDir, ch.file), "-f", "markdown+smart", "-t", "html5", "--wrap=none", "--no-highlight",
    "--mathjax", "--number-sections", "--lua-filter", filter, ...figArgs("web"),
  ], { maxBuffer: 64 * 1024 * 1024 }).toString("utf8");
  // Sur la page, le titre du chapitre est déjà un <h1> : les sections deviennent des <h2>, etc.
  const shifted = html.replace(/<(\/?)h2\b/g, "<$1h3").replace(/<(\/?)h1\b/g, "<$1h2");
  fs.writeFileSync(path.join(htmlOut, `${ch.slug}.html`), frenchTypography(shifted));
  console.log("✓ web", ch.slug);
}

// ---------- 2) PDF par chapitre ----------
const pandocPdf = (inputs, out, { module = false, before, noSolutions = false }) => {
  const beforeFile = path.join(buildDir, `before-${path.basename(out, ".pdf")}.tex`);
  fs.writeFileSync(beforeFile, before);
  const args = [
    ...inputs, "-f", "markdown+smart", "-o", out, "--pdf-engine=xelatex",
    "-H", preamble, ...(module ? ["-H", preambleModule] : []), "-B", beforeFile,
    "--number-sections", "--lua-filter", filter, ...figArgs("tex"),
    "-V", `documentclass=${module ? "scrreprt" : "scrartcl"}`, "-V", "classoption=11pt",
    "-V", "papersize=a4", "-V", "geometry=margin=2.1cm,top=2.5cm,bottom=2.4cm",
    "-V", "mainfont=TeX Gyre Pagella", "-V", "mathfont=TeX Gyre Pagella Math", "-V", "sansfont=TeX Gyre Heros",
    "-V", "lang=fr", "-V", "colorlinks=true", "-V", "linkcolor=cdef", "-V", "urlcolor=cdef", "-V", `title-meta=${cfg.moduleTitre}`, "-V", "author-meta=maths-tuto.opennumeric.com",
    ...(module ? ["--toc", "--toc-depth=2", "--top-level-division=chapter"] : []),
    ...(noSolutions ? ["-M", "sans_corrige=true"] : []),
  ];
  run("pandoc", args, { cwd: buildDir, maxBuffer: 64 * 1024 * 1024 });
};

for (const ch of chapters) {
  const out = path.join(pdfOut, `${ch.slug}.pdf`);
  const before =
    `\\renewcommand{\\headright}{${entetePdf} \\textbullet{} Chapitre ${ch.chapitre}}\n` +
    `\\chaptertitlebox{MODULE ${cfg.moduleNumero} \\textbullet{} CHAPITRE ${ch.chapitre}}{${texEsc(ch.titre)}}{${texEsc(cfg.niveau)} \\textbullet{} Mathématiques \\textbullet{} ${texEsc(cfg.moduleTitre)}}\n`;
  pandocPdf([path.join(srcDir, ch.file)], out, { before });
  console.log("✓ pdf", ch.slug);
}

// ---------- 2 bis) Exercices, TD, devoirs ----------
const LABELS = { exercices: "FICHE D'EXERCICES", td: "TRAVAUX DIRIGÉS", devoir: "DEVOIR" };
const KEYS = { exercices: "exercices", td: "td", devoir: "devoirs" };
const dataFile = path.join(root, "data", "ressources.data.json");
const registry = fs.existsSync(dataFile) ? JSON.parse(fs.readFileSync(dataFile, "utf8")) : { exercices: [], td: [], devoirs: [] };
const classeId = mod.split("/")[0];

for (const f of cfg.ressources ?? []) {
  const md = fs.readFileSync(path.join(srcDir, f), "utf8");
  const r = meta(md);
  const label = LABELS[r.type];
  if (!label) throw new Error(`type de ressource inconnu dans ${f} : ${r.type}`);

  // page web (corrections repliables)
  const html = run("pandoc", [
    path.join(srcDir, f), "-f", "markdown+smart", "-t", "html5", "--wrap=none", "--no-highlight",
    "--mathjax", "--number-sections", "--lua-filter", filter, ...figArgs("web"),
  ], { maxBuffer: 64 * 1024 * 1024 }).toString("utf8");
  const shifted = html.replace(/<(\/?)h2\b/g, "<$1h3").replace(/<(\/?)h1\b/g, "<$1h2");
  fs.writeFileSync(path.join(htmlOut, `${r.slug}.html`), frenchTypography(shifted));

  // PDF : avec corrigés + sujet seul
  for (const variante of ["corrige", "sujet"]) {
    const out = path.join(pdfOut, variante === "sujet" ? `${r.slug}-sujet.pdf` : `${r.slug}.pdf`);
    const sous = [r.soustitre, variante === "sujet" ? "Sujet" : "Avec corrigés"].filter(Boolean).map(texEsc).join(" \\textbullet{} ");
    const before =
      `\\renewcommand{\\headright}{${entetePdf} \\textbullet{} ${label.charAt(0) + label.slice(1).toLowerCase()}}\n` +
      `\\makeatletter\\@removefromreset{exo}{section}\\makeatother\n` +
      `\\chaptertitlebox{${texEsc(cfg.niveau.toUpperCase())} \\textbullet{} ${label}}{${texEsc(r.titre)}}{${sous}}\n`;
    pandocPdf([path.join(srcDir, f)], out, { before, noSolutions: variante === "sujet" });
  }

  const key = KEYS[r.type];
  registry[key] = (registry[key] ?? []).filter((x) => !(x.moduleId === cfg.moduleId && x.slug === r.slug));
  registry[key].push({
    classeId, moduleId: cfg.moduleId, slug: r.slug, title: r.titre, subtitle: r.soustitre ?? "",
    contentFile: `content/generated/${mod}/${r.slug}.html`,
    pdfFile: `/pdf/${mod}/${r.slug}.pdf`, sujetPdfFile: `/pdf/${mod}/${r.slug}-sujet.pdf`,
  });
  console.log("✓", r.type, r.slug);
}
fs.writeFileSync(dataFile, JSON.stringify(registry, null, 2) + "\n");

// ---------- 3) PDF du module complet ----------
{
  const combined = chapters
    .map((ch) => `# ${ch.titre}\n\n` + ch.body.replace(/^(#+) /gm, "#$1 "))
    .join("\n\n");
  const tmp = path.join(buildDir, "module-complet.md");
  fs.writeFileSync(tmp, combined);
  const out = path.join(pdfOut, `${cfg.moduleId}-complet.pdf`);
  const before =
    `\\renewcommand{\\headright}{${entetePdf}}\n` +
    `\\chaptertitlebox{${texEsc(cfg.niveau.toUpperCase())} \\textbullet{} MATHÉMATIQUES}{Module ${cfg.moduleNumero} : ${texEsc(cfg.moduleTitre)}}{Cours complet \\textbullet{} maths-tuto.opennumeric.com}\n`;
  pandocPdf([tmp], out, { module: true, before });
  console.log("✓ pdf module complet");
}
