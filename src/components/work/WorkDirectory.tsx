import { Fragment } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectScreenMockup } from "@/components/work/ProjectScreenMockup";
import { WorkScrollConnector } from "@/components/work/WorkScrollConnector";
import { PROJECT_THEMES, WORK_CONTENT } from "@/data/homepage";

interface ProjectOverviewCopy {
  highlights: { label: string; text: string }[];
  domains: string[];
}

const PROJECT_OVERVIEW: Record<string, ProjectOverviewCopy> = {
  carbonlantis: {
    highlights: [
      {
        label: "Real-Time Aquatic & Dosing Telemetry",
        text: "Built a live IoT monitoring pipeline integrating AquaDrone, AquaNode, and RiverNode edge sensors over MQTT and WebSockets—with offline SD-card CSV backfill, threshold alerting, and GPS tracking.",
      },
      {
        label: "Automated MRV & Carbon Accounting",
        text: "Engineered a deterministic calculation engine using TEOS-10 GSW and PyCO2SYS to convert raw water-quality readings, slurry dosing, and mineral lifecycle data into net CO₂e removal metrics.",
      },
      {
        label: "Audit-Ready Reporting & Evidence",
        text: "Delivered role-based operational dashboards and immutable, self-contained PDF/ZIP carbon removal reports with embedded verification evidence for regulatory and VVB compliance.",
      },
    ],
    domains: [
      "Water-Based Carbon Removal (CDR)",
      "Environmental MRV & IoT Telemetry",
      "Climate & Carbonate Analytics",
    ],
  },
  "agripulse-360": {
    highlights: [
      {
        label: "Farmer-First Multilingual Mobile Experience",
        text: "Built a 6-language Android platform (English, Hindi, Kannada, Malayalam, Tamil, and Telugu) uniting farm profiles, Soil Health Card OCR scanning, stagewise crop planning with offline PDF guides, and 30-day irrigation calculators in one workspace.",
      },
      {
        label: "Hybrid AI Crop, Soil & Weather Intelligence",
        text: "Integrated a cloud hybrid_v3 ML + agronomic recommendation engine (120 crops across single/double/triple farm splits), a multilingual AI Agronomist chatbot, regional soil-health diagnostics, and live GPS weather & air-quality alerts.",
      },
      {
        label: "Connected Marketplace, Finance & Learning",
        text: "Delivered a direct produce marketplace with secure S3 photo storage and call/WhatsApp buyer inquiries, visual income-and-expense tracking, and S3-cached vernacular YouTube training videos, supported by a static web portal.",
      },
    ],
    domains: [
      "Smart Agriculture",
      "AgriTech",
      "Crop & Soil Intelligence",
    ],
  },
  dravyantra: {
    highlights: [
      {
        label: "Real-Time Fuel & Fleet Visibility",
        text: "Built an end-to-end fleet intelligence platform so operators can monitor fuel usage, vehicle routes, and live fleet status in one place.",
      },
      {
        label: "Proactive Loss & Theft Alerts",
        text: "Automated instant flagging for sudden fuel drops, excessive idling, and route anomalies to protect operational margins.",
      },
      {
        label: "Unified Web & Mobile Operations",
        text: "Delivered a responsive dashboard with live trip tracking, mileage insights, and state-wise fuel price comparisons for fleet managers.",
      },
    ],
    domains: [
      "Fleet Management",
      "Logistics & Transportation",
      "Fuel Intelligence",
    ],
  },
  imas: {
    highlights: [
      {
        label: "Proactive Driver & Road Safety",
        text: "Designed a multi-layered mobility safety system that monitors driver attentiveness and forward road risks in real time.",
      },
      {
        label: "Live Fleet Tracking & Alerts",
        text: "Built centralized vehicle tracking, overspeed monitoring, and instant safety alerts so fleet owners can respond quickly.",
      },
      {
        label: "Seamless Mobile Fleet Oversight",
        text: "Created a clean mobile companion app for vehicle registration, live fleet maps, and driver safety management.",
      },
    ],
    domains: [
      "Intelligent Mobility",
      "Fleet Safety",
      "Driver Assistance",
    ],
  },
  carbonntracer: {
    highlights: [
      {
        label: "End-to-End Lifecycle & Emissions Tracking",
        text: "Built a token-based MRV (Monitoring, Reporting, and Verification) platform that replaces static spreadsheets with batch-level traceability—tracking biomass sourcing, preprocessing, pyrolysis, post-processing, lab quality analysis, storage, and deployment per production token.",
      },
      {
        label: "Verifiable Carbon Accounting & Reporting",
        text: "Automated net carbon removal (tCO₂e) calculations using versioned methodologies and emission factors, organizing gross stored CO₂e, project emissions, and audit evidence into structured, review-ready MRV dashboards and exportable Excel reports.",
      },
      {
        label: "Unified Operational & Audit Intelligence",
        text: "Connected multi-facility field operations, reactor batches, and lab workflows with role-based access control, MRV review queues, and phase-change approval workflows to surface missing data, calculation discrepancies, and operational anomalies early.",
      },
    ],
    domains: [
      "Carbon Accounting & MRV",
      "Carbon Removal (Biochar)",
      "Sustainability & Auditability",
    ],
  },
};

export function WorkDirectory() {
  return (
    <div>
      {/* Connector starting directly below Hero Explore Projects button down to first project */}
      <div className="-mt-12 mb-6 sm:-mt-16 lg:-mt-36 lg:mb-8">
        <WorkScrollConnector variant="hero-to-first" />
      </div>

      {WORK_CONTENT.projects.map((project, index) => {
        const theme = PROJECT_THEMES[project.theme];
        const isImageLeft = index % 2 === 1;
        const hasNext = index < WORK_CONTENT.projects.length - 1;
        const overview = PROJECT_OVERVIEW[project.slug];

        return (
          <Fragment key={project.slug}>
            <article className="grid grid-cols-1 items-center gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-16">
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
                      {project.subtitle}
                    </span>
                  </div>

                  <h3 className="mt-3 font-[family-name:var(--font-cormorant)] text-2xl leading-[1.14] font-medium tracking-[-0.02em] text-[#F5EFE6] sm:text-4xl lg:text-[2.65rem]">
                    {project.title}
                  </h3>
                </Reveal>

                {overview && (
                  <Reveal delay={0.1}>
                    <p className="mt-5 text-sm font-semibold tracking-wide text-[#F5EFE6] sm:text-base">
                      How did we help them?
                    </p>
                    <ul className="mt-4 space-y-3.5">
                      {overview.highlights.map((item) => (
                        <li
                          key={item.label}
                          className="flex items-start gap-3 text-sm leading-relaxed text-[#CBBBA8] sm:text-base"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D9CBB8]"
                          />
                          <span>
                            <strong className="font-semibold text-[#F5EFE6]">
                              {item.label}:
                            </strong>{" "}
                            {item.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                )}

                {overview && overview.domains.length > 0 && (
                  <Reveal delay={0.16}>
                    <div className="mt-7">
                      <p className="text-[11px] font-semibold tracking-[0.18em] text-[#8B7664] uppercase">
                        Domains
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {overview.domains.map((domain) => (
                          <span
                            key={domain}
                            className="border border-[#47362D] bg-[#251B16] px-3 py-1 text-xs font-medium text-[#D9CBB8]"
                          >
                            {domain}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Reveal>
                )}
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

            {hasNext && (
              <div className="my-6 sm:my-8 lg:my-10">
                <WorkScrollConnector
                  variant={index % 2 === 0 ? "left-to-right" : "right-to-left"}
                />
              </div>
            )}
          </Fragment>
        );
      })}
    </div>
  );
}
