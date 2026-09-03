/* eslint-disable @typescript-eslint/no-explicit-any */
// components/dashboard/ContentRenderer.tsx
import path from 'path';
import { promises as fs } from 'fs';
import MathContent from './MathContent';

export default async function ContentRenderer({ filePath }: { filePath: string }) {
  let contentHtml = `<p class="text-zinc-400 italic text-center py-10">📖 Contenu en cours de rédaction...</p>`;
  let absolutePath = "";

  try {
    const cleanPath = filePath.replace(/^\/+/, '');
    absolutePath = path.resolve(process.cwd(), cleanPath);

    console.log(`🔍 [ContentRenderer] Tentative de lecture du fichier :`, absolutePath);

    if (absolutePath) {
      contentHtml = await fs.readFile(absolutePath, 'utf-8');
      console.log(`✅ [ContentRenderer] Fichier lu avec succès !`);
    }
  } catch (error: any) {
    console.error(`❌ [ContentRenderer] ERREUR FATALE :`, error.message);

    contentHtml = `
      <div class="bg-red-50/10 border border-red-500/30 rounded-xl p-8 text-center shadow-lg">
        <p class="text-red-400 font-bold text-lg mb-2">📂 Fichier introuvable (404)</p>
        <p class="text-zinc-400 text-sm mb-4">Le serveur a essayé de lire ce chemin exact :</p>
        <div class="bg-red-900/20 border border-red-500/20 p-3 rounded-lg text-red-300 font-mono text-xs break-all mb-4">
          ${absolutePath || "Chemin vide / erreur"}
        </div>
        <p class="text-zinc-500 text-xs">Détail de l'erreur serveur : ${error.message}</p>
      </div>
    `;
  }

  return <MathContent html={contentHtml} />;
}