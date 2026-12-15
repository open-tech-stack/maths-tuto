import Link from "next/link";
import { ChevronRight, ClipboardList, Calendar, FileText, Clock } from "lucide-react";
import { getClasses, getResources, RESOURCE_META, type ResourceType } from "@/lib/resources";

const ICONS = { exercices: FileText, td: ClipboardList, devoirs: Calendar } as const;

export default function ResourceIndex({ type }: { type: ResourceType }) {
  const meta = RESOURCE_META[type];
  const Icon = ICONS[type];
  const items = getResources(type);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <header className="mb-10">
        <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1E293B] text-[#FCD34D] dark:bg-white dark:text-[#1E293B]">
          <Icon className="h-6 w-6" />
        </div>
        <h1 className="text-3xl font-extrabold text-[#1E293B] dark:text-white">{meta.title}</h1>
        <p className="mt-2 max-w-2xl text-slate-600 dark:text-slate-300">{meta.description}</p>
      </header>

      {getClasses().map((classe) => {
        const rows = classe.modules.map((m) => ({ ...m, list: items.filter((r) => r.classeId === classe.id && r.moduleId === m.id) }));
        const available = rows.filter((r) => r.list.length > 0);
        const upcoming = rows.filter((r) => r.list.length === 0);
        if (available.length === 0 && upcoming.length === 0) return null;

        return (
          <section key={classe.id} className="mb-12">
            <h2 className="mb-4 text-xl font-bold text-[#1E293B] dark:text-white">{classe.label}</h2>

            {available.length === 0 ? (
              <p className="rounded-xl border border-dashed border-slate-300 p-6 text-sm text-slate-500 dark:border-slate-600 dark:text-slate-400">
                Les premiers contenus arrivent bientôt.
              </p>
            ) : (
              <ul className="space-y-3">
                {available.flatMap((m) =>
                  m.list.map((r) => (
                    <li key={r.slug}>
                      <Link
                        href={`/dashboard/${type}/${r.slug}`}
                        className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-[#FCD34D] hover:shadow-md dark:border-slate-700 dark:bg-[#1E293B]"
                      >
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-[#1E293B] dark:bg-slate-700 dark:text-white">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">{m.title}</span>
                          <span className="block truncate font-semibold text-[#1E293B] dark:text-white">{r.title}</span>
                          {r.subtitle && <span className="block truncate text-sm text-slate-500 dark:text-slate-400">{r.subtitle}</span>}
                        </span>
                        <ChevronRight className="h-5 w-5 shrink-0 text-slate-400 transition group-hover:translate-x-1" />
                      </Link>
                    </li>
                  )),
                )}
              </ul>
            )}

            {upcoming.length > 0 && available.length > 0 && (
              <details className="mt-5 rounded-xl border border-slate-200 p-4 dark:border-slate-700">
                <summary className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-slate-600 dark:text-slate-300">
                  <Clock className="h-4 w-4" />
                  {upcoming.length} module{upcoming.length > 1 ? "s" : ""} à venir
                </summary>
                <ul className="mt-3 grid gap-1 text-sm text-slate-500 dark:text-slate-400 sm:grid-cols-2">
                  {upcoming.map((m) => (
                    <li key={m.id}>• {m.title}</li>
                  ))}
                </ul>
              </details>
            )}
          </section>
        );
      })}
    </div>
  );
}
