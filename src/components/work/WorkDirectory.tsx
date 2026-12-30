import { Reveal } from "@/components/ui/Reveal";
import { ProjectScreenMockup } from "@/components/work/ProjectScreenMockup";
import { PROJECT_THEMES, WORK_CONTENT } from "@/data/homepage";

export function WorkDirectory() {
  return (
    <div className="space-y-16 sm:space-y-24 lg:space-y-28">
      {WORK_CONTENT.projects.map((project, index) => {
        const theme = PROJECT_THEMES[project.theme];
        const isImageLeft = index % 2 === 1;

        return (
          <article
            key={project.slug}
            className="grid grid-cols-1 items-start gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-16"
          >
            {/* Content Column */}
            <div
              className={`lg:col-span-6 ${
                isImageLeft ? "lg:order-2" : "lg:order-1"
              }`}
            >
              <Reveal delay={0.04}>
                <div className="flex items-center gap-2.5">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: theme.accentHex }}
                    aria-hidden="true"
                  />
                  <span className="text-xs font-semibold tracking-[0.16em] text-[#D9CBB8] uppercase">
                    {project.code}
                  </span>
                </div>

                <h3 className="mt-3 font-[family-name:var(--font-cormorant)] text-2xl leading-[1.14] font-medium tracking-[-0.02em] text-[#F5EFE6] sm:text-4xl lg:text-[2.65rem]">
                  {project.title} — {project.subtitle}
                </h3>
              </Reveal>

              <Reveal delay={0.1}>
                <p className="mt-5 text-sm font-semibold tracking-wide text-[#F5EFE6] sm:text-base">
                  How we engineered it:
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#CBBBA8] sm:text-base">
                  {project.summary}
                </p>
              </Reveal>

              <Reveal delay={0.16}>
                <ul className="mt-6 space-y-3.5">
                  {project.keyModules.map((mod) => {
                    const [lead, ...rest] = mod.split(":");
                    const hasColon = rest.length > 0;
                    return (
                      <li
                        key={mod}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[#CBBBA8] sm:text-base"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D9CBB8]"
                        />
                        <span>
                          {hasColon ? (
                            <>
                              <strong className="font-semibold text-[#F5EFE6]">
                                {lead}:
                              </strong>
                              {rest.join(":")}
                            </>
                          ) : (
                            mod
                          )}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </Reveal>

              <Reveal delay={0.22}>
                <div className="mt-7 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#47362D] bg-[#251B16] px-3 py-1 text-xs font-medium text-[#D9CBB8]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Reveal>
            </div>

            {/* Showcase Image Column */}
            <div
              className={`lg:col-span-6 ${
                isImageLeft ? "lg:order-1" : "lg:order-2"
              }`}
            >
              <Reveal delay={0.1}>
                <ProjectScreenMockup project={project} />
              </Reveal>
            </div>
          </article>
        );
      })}
    </div>
  );
}
