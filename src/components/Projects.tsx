"use client";

import { useState } from "react";
import { ChartColumn, CodeXml, Database, LayoutGrid, Table2 } from "lucide-react";
import { projects, Project } from "@/lib/data";
import { projectsAr } from "@/lib/data-ar";
import { useLanguage } from "@/lib/language-context";
import ProjectCard from "./ProjectCard";
import ImageViewerModal from "./ImageViewerModal";
import SectionHeader from "./SectionHeader";

const filters = [
  { label: "All work", icon: LayoutGrid },
  { label: "SQL", icon: Database },
  { label: "Power BI", icon: ChartColumn },
  { label: "Python", icon: CodeXml },
  { label: "Excel", icon: Table2 }
].map(({ label, icon }) => ({
  label,
  icon,
  matches: label === "All work" ? projects : projects.filter(({ tools }) =>
    tools.some((tool) => tool.includes(label))
  )
}));

// Rail previews use their own order and 16:10 files. Open the matching full report.
function galleryIndex(project: Project, slide: number) {
  const preview = project.cardImages?.[slide];
  if (!preview) return slide;
  const full = preview.replace("/card-", "/");
  return Math.max(0, project.gallery?.findIndex((item) => item.src === full) ?? 0);
}

export default function Projects() {
  const [active, setActive] = useState<{ project: Project; slide: number } | null>(null);
  const [selected, setSelected] = useState(0);
  const { lang } = useLanguage();
  const isAr = lang === "ar";
  const visibleProjects = filters[selected].matches;

  return (
    <section id="projects" className="py-20 sm:py-28">
      <div className="container-x">
        <SectionHeader
          title={isAr ? "مشاريع مختارة" : "Selected Projects"}
          subtitle={
            isAr
              ? "مشاريع تحليل بيانات متكاملة تركّز على تحويل البيانات الخام إلى رؤى عمل قابلة للقياس."
              : "End-to-end analytics projects focused on turning raw data into measurable business insights."
          }
        />

        <div
          role="group"
          aria-label={isAr ? "تصفية المشاريع حسب الأداة" : "Filter projects by tool"}
          className="mx-auto -mt-4 mb-8 w-full max-w-[720px] rounded-2xl border border-ink-100 bg-ink-50 p-1 shadow-sm sm:-mt-6 sm:mb-10 sm:p-1.5 dark:border-navy-border dark:bg-navy-850"
        >
          <div className="relative isolate grid grid-cols-5">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 start-0 w-1/5 rounded-xl bg-[#2864e3] shadow-[inset_0_1px_0_#ffffff30,0_3px_12px_#245dd533] transition-transform duration-300 ease-out motion-reduce:transition-none dark:bg-[#3069e6]"
              style={{ transform: `translateX(${selected * (isAr ? -100 : 100)}%)` }}
            />
            {filters.map(({ label, icon: Icon, matches }, index) => {
              const current = index === selected;
              return (
                <button
                  key={label}
                  type="button"
                  aria-pressed={current}
                  aria-controls="project-results"
                  onClick={() => setSelected(index)}
                  className={`focus-ring group relative flex min-h-[58px] flex-col items-center justify-center gap-1 whitespace-nowrap rounded-xl text-[11px] font-semibold transition-colors duration-200 min-[375px]:text-xs sm:min-h-12 sm:flex-row sm:gap-2 sm:text-sm ${
                    current
                      ? "text-white"
                      : "text-ink-600 hover:bg-accent-blue/10 hover:text-ink-900 dark:text-ink-300 dark:hover:text-white"
                  }`}
                >
                  <Icon
                    size={17}
                    aria-hidden="true"
                    className={`transition-transform duration-200 motion-safe:group-hover:-translate-y-0.5 ${
                      current ? "text-white" : "text-accent-blue dark:text-accent-cyan"
                    }`}
                  />
                  {isAr && index === 0 ? "الكل" : label}
                  <span
                    aria-hidden="true"
                    className={`num hidden h-5 min-w-5 items-center justify-center rounded-md px-1 text-[11px] sm:inline-flex ${
                      current ? "bg-white/20" : "bg-ink-100 dark:bg-navy-700"
                    }`}
                  >
                    {matches.length}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
        <p role="status" className="sr-only">
          {isAr ? `عدد المشاريع المعروضة: ${visibleProjects.length}` : `${visibleProjects.length} projects shown`}
        </p>

        <div id="project-results" className="flex flex-col gap-8 sm:gap-10">
          {visibleProjects.map((project, i) => {
            const localized = isAr
              ? { ...project, ...projectsAr.find((item) => item.slug === project.slug) }
              : project;
            return (
              <ProjectCard
                key={project.slug}
                project={localized}
                reversed={i % 2 === 1}
                onOpenImage={(item, slide) => setActive({ project: item, slide })}
              />
            );
          })}
        </div>
      </div>

      {active && (
        <ImageViewerModal
          title={active.project.title}
          items={active.project.gallery ?? [{ src: active.project.image, caption: active.project.title }]}
          initialIndex={galleryIndex(active.project, active.slide)}
          onClose={() => setActive(null)}
        />
      )}
    </section>
  );
}

