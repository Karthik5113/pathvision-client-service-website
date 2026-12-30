import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { StickyOverlapSection } from "@/components/ui/StickyOverlapSection";
import { PROJECT_THEMES, type ProjectItem } from "@/data/homepage";

interface WorkProjectSectionProps {
  project: ProjectItem;
  index: number;
  isLight: boolean;
  zIndexClass: string;
}

export function WorkProjectSection({
  project,
  index,
  isLight,
  zIndexClass,
}: WorkProjectSectionProps) {
  const theme = PROJECT_THEMES[project.theme];
  const isImageRight = index % 2 === 1;

  return (
    <StickyOverlapSection className={zIndexClass}>
      <section
        id={`project-${project.slug}`}
        aria-labelledby={`project-heading-${project.slug}`}
        className={
          isLight
            ? "border-y border-[#D6C7B4] bg-[#F5EFE6] py-20 text-[#1C1410] shadow-[0_-24px_60px_rgba(28,20,16,0.35)] sm:py-24 lg:py-28"
            : "bg-[#1C1410] py-20 text-[#F5EFE6] shadow-[0_-24px_60px_rgba(28,20,16,0.45)] sm:py-24 lg:py-28"
        }
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Project Visual */}
            <div
              className={`lg:col-span-5 ${
                isImageRight ? "lg:order-2" : "lg:order-1"
              }`}
            >
              <Reveal>
                <figure
                  className={`group border p-2.5 sm:p-3 ${
                    isLight
                      ? "border-[#D6C7B4] bg-[#EAE0D2]"
                      : "border-[#47362D] bg-[#251B16]"
                  }`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#080808]">
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      loading="lazy"
                      placeholder="blur"
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <figcaption
                    className={`mt-3 flex items-center justify-between border-t px-1 pt-2.5 text-xs font-medium tracking-[0.14em] uppercase ${
                      isLight
                        ? "border-[#D6C7B4] text-[#5C493E]"
                        : "border-[#47362D] text-[#D9CBB8]"
                    }`}
                  >
                    <span>{project.code}</span>
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: theme.accentHex }}
                      aria-hidden="true"
                    />
                  </figcaption>
                </figure>
              </Reveal>
            </div>

            {/* Project Content */}
            <div
              className={`lg:col-span-7 ${
                isImageRight ? "lg:order-1" : "lg:order-2"
              }`}
            >
              <Reveal delay={0.05}>
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: theme.accentHex }}
                    aria-hidden="true"
                  />
                  <span
                    className={`text-xs font-semibold tracking-[0.2em] uppercase ${
                      isLight ? "text-[#5C493E]" : "text-[#D9CBB8]"
                    }`}
                  >
                    0{index + 1} · {project.subtitle}
                  </span>
                </div>

                <h2
                  id={`project-heading-${project.slug}`}
                  className={`mt-3 font-[family-name:var(--font-cormorant)] text-4xl leading-[1.08] font-medium tracking-[-0.02em] sm:text-5xl ${
                    isLight ? "text-[#1C1410]" : "text-[#F5EFE6]"
                  }`}
                >
                  {project.title}
                </h2>
              </Reveal>

              <Reveal delay={0.12}>
                <p
                  className={`mt-5 text-base leading-relaxed sm:text-lg ${
                    isLight ? "text-[#1C1410]/90" : "text-[#F5EFE6]/90"
                  }`}
                >
                  {project.summary}
                </p>
              </Reveal>

              <Reveal delay={0.18}>
                <div
                  className={`mt-6 border-t pt-5 ${
                    isLight ? "border-[#D6C7B4]" : "border-[#47362D]"
                  }`}
                >
                  <p
                    className={`text-xs font-semibold tracking-[0.18em] uppercase ${
                      isLight ? "text-[#5C493E]" : "text-[#D9CBB8]"
                    }`}
                  >
                    Engineering Focus
                  </p>
                  <p
                    className={`mt-2 text-sm leading-relaxed sm:text-base ${
                      isLight ? "text-[#5C493E]" : "text-[#CBBBA8]"
                    }`}
                  >
                    {project.engineeringFocus}
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.22}>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className={`border px-3 py-1 text-xs font-medium ${
                        isLight
                          ? "border-[#D6C7B4] bg-[#EAE0D2]/80 text-[#1C1410]"
                          : "border-[#47362D] bg-[#251B16] text-[#D9CBB8]"
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={0.26} className="mt-8">
                <Link
                  href="/work"
                  className={`group inline-flex items-center gap-2 border px-6 py-3 text-xs font-semibold tracking-wider uppercase transition-colors ${
                    isLight
                      ? "border-[#1C1410] bg-transparent text-[#1C1410] hover:bg-[#1C1410] hover:text-[#F5EFE6]"
                      : "border-[#F5EFE6]/70 bg-transparent text-[#F5EFE6] hover:bg-[#F5EFE6] hover:text-[#1C1410]"
                  }`}
                >
                  <span>Explore Case Study</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </StickyOverlapSection>
  );
}
