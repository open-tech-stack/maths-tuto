import Link from "next/link";
import { ChevronLeft, Download } from "lucide-react";
import ContentRenderer from "@/components/dashboard/ContentRenderer";
import { getModuleInfo, RESOURCE_META, type Resource, type ResourceType } from "@/lib/resources";

export default function ResourcePage({ type, resource }: { type: ResourceType; resource: Resource }) {
  const meta = RESOURCE_META[type];
  const { classeLabel, moduleTitle } = getModuleInfo(resource.classeId, resource.moduleId);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <Link
        href={`/dashboard/${type}`}
        className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-slate-500 transition hover:text-[#1E293B] dark:text-slate-400 dark:hover:text-white"
      >
        <ChevronLeft className="h-4 w-4" />
        {meta.title}
      </Link>

      <h1 className="text-3xl font-extrabold leading-tight text-[#1E293B] dark:text-white">{resource.title}</h1>
      {resource.subtitle && <p className="mt-2 text-slate-600 dark:text-slate-300">{resource.subtitle}</p>}

      <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
        <span className="rounded-full bg-[#1E293B] px-3 py-1 font-medium text-white dark:bg-white dark:text-[#1E293B]">{classeLabel} C</span>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-600 dark:bg-slate-700/60 dark:text-slate-300">{moduleTitle}</span>
      </div>

      <div className="my-6 flex flex-wrap gap-3">
        <a
          href={resource.sujetPdfFile}
          download
          className="inline-flex items-center gap-2 rounded-xl bg-[#1E293B] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#334155] dark:bg-white dark:text-[#1E293B] dark:hover:bg-slate-200"
        >
          <Download className="h-4 w-4" />
          Télécharger {meta.pdfLabel} (PDF, sujet)
        </a>
        <a
          href={resource.pdfFile}
          download
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-700/50"
        >
          <Download className="h-4 w-4" />
          Avec les corrigés (PDF)
        </a>
      </div>

      <ContentRenderer filePath={resource.contentFile} />
    </div>
  );
}
