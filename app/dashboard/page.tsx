import data from "@/data/cours.data.json";
import DashboardView from "@/components/dashboard/DashboardView";
import { countWritten } from "@/lib/content";

export default function DashboardPage() {
  // Calculé au build côté serveur : nombre de chapitres réellement rédigés
  const writtenChapters = data.classes.reduce(
    (acc, cls) => acc + cls.modules.reduce((sum, mod) => sum + countWritten(mod.chapters), 0),
    0,
  );
  return <DashboardView writtenChapters={writtenChapters} />;
}
