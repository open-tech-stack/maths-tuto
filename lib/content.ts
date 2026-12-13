import fs from "fs";
import path from "path";

/** Un chapitre est « rédigé » si son fichier de contenu existe réellement. */
export function isChapterWritten(contentFile?: string): boolean {
  if (!contentFile) return false;
  try {
    return fs.existsSync(path.resolve(process.cwd(), contentFile.replace(/^\/+/, "")));
  } catch {
    return false;
  }
}

export function countWritten(chapters: { contentFile?: string }[]): number {
  return chapters.filter((c) => isChapterWritten(c.contentFile)).length;
}
