import type { StaticImageData } from "next/image";
import aboutRdLabImage from "../../public/images/about-rd-lab.jpg";
import heroEngineeringImage from "../../public/images/hero-engineering.jpg";
import projectAgriPulseGoldImage from "../../public/images/project-agripulse.jpg";
import projectAgriPulseGreenImage from "../../public/images/project-agripulse-green.jpg";
import projectCarbonlantisOceanBlueImage from "../../public/images/project-carbonlantis-oceanblue.jpg";
import projectCarbonnTracerDarkGreenImage from "../../public/images/project-carbonntracer-darkgreen.jpg";
import projectConnectedDeviceImage from "../../public/images/project-connected-device.jpg";
import projectDravyantraBlueImage from "../../public/images/project-dravyantra-blue.jpg";
import projectImasGoldImage from "../../public/images/project-imas.jpg";
import projectImasDarkBlueImage from "../../public/images/project-imas-darkblue.jpg";
import serviceAlgorithmsImage from "../../public/images/service-algorithms.jpg";

export type NavSectionId = "home" | "work" | "about" | "services" | "contact";

export interface NavItem {
  id: NavSectionId;
  label: string;
  href: "/" | "/work" | "/about" | "/services" | "/contact";
}

export interface ServiceItem {
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  extendedOverview: string;
  iconKey: "digital" | "vision" | "hardware" | "research" | "prototyping";
  image: StaticImageData;
  imageAlt: string;
  capabilities: string[];
}

export type ProjectStatus = "Prototype" | "Concept" | "In Development";

export type ProjectThemeKey =
  | "green"
  | "darkBlue"
  | "blue"
  | "darkGreen"
  | "oceanBlue";

export interface ProjectThemeTokens {
  label: string;
  accentHex: string;
  cardBgClass: string;
  borderClass: string;
  hoverBorderClass: string;
  badgeClass: string;
  accentTextClass: string;
  buttonClass: string;
  tagClass: string;
  glowGradientClass: string;
}

export const PROJECT_THEMES: Record<ProjectThemeKey, ProjectThemeTokens> = {
  green: {
    label: "Green Theme",
    accentHex: "#22C55E",
    cardBgClass: "bg-[#09150E]",
    borderClass: "border-emerald-800/60",
    hoverBorderClass: "hover:border-emerald-400/80",
    badgeClass: "border-emerald-500/60 bg-emerald-500/15 text-emerald-300",
    accentTextClass: "text-emerald-400",
    buttonClass:
      "bg-emerald-500 text-[#051109] hover:bg-emerald-400",
    tagClass: "border-emerald-900/70 bg-[#0D1E14] text-emerald-100/90",
    glowGradientClass: "from-emerald-950/60 via-transparent to-transparent",
  },
  darkBlue: {
    label: "Dark Blue Theme",
    accentHex: "#3B82F6",
    cardBgClass: "bg-[#080F1E]",
    borderClass: "border-blue-900/70",
    hoverBorderClass: "hover:border-blue-500/80",
    badgeClass: "border-blue-600/60 bg-blue-900/35 text-blue-300",
    accentTextClass: "text-blue-400",
    buttonClass: "bg-blue-600 text-white hover:bg-blue-500",
    tagClass: "border-blue-900/80 bg-[#0C162B] text-blue-100/90",
    glowGradientClass: "from-blue-950/70 via-transparent to-transparent",
  },
  blue: {
    label: "Blue Theme",
    accentHex: "#38BDF8",
    cardBgClass: "bg-[#091526]",
    borderClass: "border-sky-800/60",
    hoverBorderClass: "hover:border-sky-400/80",
    badgeClass: "border-sky-500/60 bg-sky-500/15 text-sky-300",
    accentTextClass: "text-sky-400",
    buttonClass: "bg-sky-500 text-[#04101D] hover:bg-sky-400",
    tagClass: "border-sky-900/70 bg-[#0E1E36] text-sky-100/90",
    glowGradientClass: "from-sky-950/60 via-transparent to-transparent",
  },
  darkGreen: {
    label: "Dark Green Theme",
    accentHex: "#16A34A",
    cardBgClass: "bg-[#07120B]",
    borderClass: "border-green-900/70",
    hoverBorderClass: "hover:border-green-500/80",
    badgeClass: "border-green-700/70 bg-green-900/35 text-green-300",
    accentTextClass: "text-green-400",
    buttonClass: "bg-green-700 text-white hover:bg-green-600",
    tagClass: "border-green-900/80 bg-[#0B1C11] text-green-100/90",
    glowGradientClass: "from-green-950/70 via-transparent to-transparent",
  },
  oceanBlue: {
    label: "Ocean Blue Theme",
    accentHex: "#0EA5E9",
    cardBgClass: "bg-[#06141D]",
    borderClass: "border-cyan-800/65",
    hoverBorderClass: "hover:border-cyan-400/80",
    badgeClass: "border-cyan-500/60 bg-cyan-500/15 text-cyan-300",
    accentTextClass: "text-cyan-400",
    buttonClass: "bg-cyan-500 text-[#04131B] hover:bg-cyan-400",
    tagClass: "border-cyan-900/70 bg-[#091D29] text-cyan-100/90",
    glowGradientClass: "from-cyan-950/65 via-transparent to-transparent",
  },
};

export interface ProjectItem {
  slug: string;
  code: string;
  title: string;
  subtitle: string;
  status: ProjectStatus;
  theme: ProjectThemeKey;
  summary: string;
  problemStatement: string;
  engineeringFocus: string;
  architectureOverview: string;
  keyModules: string[];
  technologies: string[];
  image: StaticImageData;
  imageAlt: string;
}

export interface ApproachStep {
  step: string;
  title: string;
  description: string;
}

export interface CollaborationPillar {
  code: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface PlaceholderLink {
  label: string;
  placeholderValue: string;
  note: string;
}

export const SITE_METADATA = {
  brandName: "PathVision Innovations",
  title: "PathVision Innovations | R&D, Software Engineering & Product Innovation",
  description:
    "PathVision Innovations combines applied research, intelligent algorithms, software engineering, embedded hardware, and rapid prototyping to turn complex ideas into working systems.",
  keywords: [
    "PathVision Innovations",
    "Research and Development",
    "Software Engineering",
    "Computer Vision",
    "Embedded Systems",
    "Hardware Prototyping",
    "Product Innovation",
  ],
};

export const NAVIGATION_ITEMS: NavItem[] = [
  { id: "about", label: "About Us", href: "/about" },
  { id: "work", label: "Work", href: "/work" },
  { id: "services", label: "Services", href: "/services" },
];

export const CONTACT_NAV_ITEM: NavItem = {
  id: "contact",
  label: "Contact Us",
  href: "/contact",
};

export const HERO_CONTENT = {
  eyebrow: "RESEARCH | ENGINEERING | INNOVATION",
  headlineLead: "Engineering Ideas Into",
  headlineAccent: "Intelligent Solutions.",
  description:
    "From intelligent algorithms and digital products to embedded systems and advanced prototyping, we transform complex challenges into practical engineering solutions.",
  primaryCta: {
    label: "Explore Our Work",
    href: "/work",
  },
  secondaryCta: {
    label: "Start a Project",
    href: "/contact",
  },
  image: heroEngineeringImage,
  imageAlt:
    "Precision matte-black optical sensor module and brushed-gold circuit architecture representing PathVision Innovations R&D",
  disciplines: [
    {
      label: "01 / Digital Systems",
      title: "Software & Product Engineering",
    },
    {
      label: "02 / Applied Intelligence",
      title: "Computer Vision & Deep Learning",
    },
    {
      label: "03 / Physical Systems",
      title: "Embedded Hardware & Prototyping",
    },
  ],
};

export const ABOUT_CONTENT = {
  eyebrow: "ABOUT PATHVISION",
  heading: "Where Innovation Meets Engineering.",
  lead: "PathVision Innovations is a dedicated Research & Development and technology engineering company working across software platforms, intelligent algorithms, embedded hardware, and full-cycle product development.",
  body: "Rather than treating research and product engineering as separate worlds, our multidisciplinary approach bridges exploratory technical discovery with disciplined system implementation—moving methodically from problem definition to validated functional prototypes.",
  image: aboutRdLabImage,
  imageAlt:
    "PathVision Innovations engineering workbench with embedded microcontroller hardware, test probes, calipers, and optical prism",
  imageCaption: "Applied R&D & Integrated Systems Lab",
  approachPointsTitle: "Our Engineering Discipline",
  approachPoints: [
    "Understanding real-world problems.",
    "Exploring technical possibilities.",
    "Designing engineering solutions.",
    "Developing functional systems.",
    "Testing and refining products.",
  ],
  cta: {
    label: "Discover PathVision",
    href: "/about",
  },
};

export const SERVICES_CONTENT = {
  eyebrow: "WHAT WE DO",
  heading: "Engineering Solutions Across Technology.",
  subheading:
    "Five specialized engineering capabilities structured to take complex initiatives from early technical investigation through functional systems and demonstrations.",
  items: [
    {
      number: "01",
      slug: "ui-ux-digital-development",
      shortTitle: "Digital Product",
      title: "UI/UX Design & Digital Development",
      summary:
        "Thoughtfully architected interfaces and resilient full-stack applications built for clarity, usability, and scalable digital operations.",
      extendedOverview:
        "We design and engineer digital platforms with clean information architecture, responsive interfaces, and maintainable backend integrations—supporting web applications, mobile platforms, and connected product dashboards.",
      iconKey: "digital",
      image: projectAgriPulseGoldImage,
      imageAlt:
        "Dark-studio digital system and precision product design representation",
      capabilities: [
        "UI/UX design",
        "Website development",
        "Web application development",
        "Mobile application development",
        "End-to-end development",
      ],
    },
    {
      number: "02",
      slug: "algorithms-intelligent-systems",
      shortTitle: "Intelligent Systems",
      title: "Algorithms & Intelligent Systems",
      summary:
        "Applied machine perception and analytical pipelines engineered to interpret visual, spatial, and complex operational data reliably.",
      extendedOverview:
        "Our intelligent systems practice focuses on computer vision, deep learning architectures, and custom image processing algorithms tailored to real-world lighting, latency, and edge compute constraints.",
      iconKey: "vision",
      image: serviceAlgorithmsImage,
      imageAlt:
        "Precision multi-element machine-vision optical lens and dark calibration prism",
      capabilities: [
        "Algorithm development",
        "Computer Vision",
        "CNN and Deep Learning",
        "Image processing",
        "Intelligent system development",
      ],
    },
    {
      number: "03",
      slug: "hardware-embedded-systems",
      shortTitle: "Embedded Engineering",
      title: "Hardware & Embedded Systems",
      summary:
        "Tightly integrated electronics, low-level firmware, and sensor-connected architectures designed for responsive real-world operation.",
      extendedOverview:
        "From custom board design and firmware state machines to multi-sensor acquisition and edge-to-cloud telemetry, we engineer embedded systems built for reliability in physical environments.",
      iconKey: "hardware",
      image: projectConnectedDeviceImage,
      imageAlt:
        "Custom matte-black PCB with gold pads beside CNC anodized aluminum enclosure",
      capabilities: [
        "Hardware development",
        "Embedded software",
        "Firmware development",
        "Hardware-software integration",
        "Sensor and device integration",
      ],
    },
    {
      number: "04",
      slug: "research-and-development",
      shortTitle: "Applied R&D",
      title: "Research & Development",
      summary:
        "Structured technical exploration to de-risk novel concepts, verify architectural feasibility, and validate emerging engineering paths.",
      extendedOverview:
        "We conduct systematic technical investigations, feasibility evaluations, and Proof of Concept builds so organizations can validate assumptions before committing to full-scale engineering.",
      iconKey: "research",
      image: aboutRdLabImage,
      imageAlt:
        "Applied research and development hardware workbench with optical prism and probes",
      capabilities: [
        "Technical research",
        "Feasibility studies",
        "Proof of Concept development",
        "Experimental development",
        "Technical problem-solving",
      ],
    },
    {
      number: "05",
      slug: "prototyping-product-development",
      shortTitle: "Prototyping",
      title: "Prototyping & Product Development",
      summary:
        "Iterative physical and digital builds that convert research blueprints into tangible functional demonstrations and testable products.",
      extendedOverview:
        "We unite rapid prototyping, functional assemblies, and rigorous system integration testing to turn complex technical concepts into demonstrable, evaluable products.",
      iconKey: "prototyping",
      image: projectImasGoldImage,
      imageAlt:
        "Functional multi-sensor stereo-vision prototype rig mounted on calibration plinth",
      capabilities: [
        "Rapid prototyping",
        "Functional prototypes",
        "Large-scale demonstrations",
        "Product development",
        "System integration and testing",
      ],
    },
  ] satisfies ServiceItem[],
};

export const WORK_CONTENT = {
  eyebrow: "OUR WORK",
  heading: "Turning Technical Challenges Into Solutions.",
  subheading:
    "Focused R&D initiatives and system builds across precision agriculture, intelligent mobility, fluidic instrumentation, and environmental carbon telemetry.",
  projects: [
    {
      slug: "agripulse-360",
      code: "PV-01",
      title: "AgriPulse 360",
      subtitle: "Smart Agriculture & Field Telemetry Platform",
      status: "Concept",
      theme: "green",
      summary:
        "A smart agriculture platform uniting low-power field telemetry nodes, optical sensing, and unified web analytics for data-informed crop monitoring.",
      problemStatement:
        "Agricultural operators often rely on fragmented manual sampling or disconnected sensors that lack unified field-level context for moisture, microclimate, and crop stress.",
      engineeringFocus:
        "Defining low-power wireless sensor architectures, weather-sealed field enclosure geometry, and longitudinal analytics workflows for precision agricultural monitoring.",
      architectureOverview:
        "AgriPulse 360 models a modular multi-node environmental telemetry topology pairing ruggedized optical and soil-atmosphere sensor nodes with a responsive web analytics dashboard.",
      keyModules: [
        "Low-power environmental & optical field telemetry node architecture",
        "Automated sensor calibration and threshold alerting workflows",
        "Unified web analytics dashboard for multi-zone field visibility",
      ],
      technologies: [
        "IoT Telemetry",
        "Environmental Sensing",
        "Web Application",
        "Low-Power Firmware",
        "Data Analytics",
      ],
      image: projectAgriPulseGreenImage,
      imageAlt:
        "AgriPulse 360 matte-black agricultural telemetry sensor node in emerald green studio lighting",
    },
    {
      slug: "imas",
      code: "PV-02",
      title: "IMAS",
      subtitle: "Intelligent Mobility Assistance System",
      status: "Prototype",
      theme: "darkBlue",
      summary:
        "A functional multi-sensor mobility assistance prototype combining stereo computer vision, spatial perception algorithms, and embedded edge compute.",
      problemStatement:
        "Dynamic real-world mobility environments require low-latency obstacle awareness and spatial perception without relying on constant cloud round-trips.",
      engineeringFocus:
        "Integrating synchronized dual optical camera feeds, depth estimation, and convolutional neural network inference directly on compact edge compute hardware.",
      architectureOverview:
        "The IMAS prototype pairs calibrated stereo vision lenses with onboard edge inference pipelines and real-time spatial telemetry translation for responsive assistance.",
      keyModules: [
        "Synchronized stereo-vision optical acquisition & calibration rig",
        "Real-time CNN perception & depth-assisted spatial awareness pipeline",
        "Embedded edge compute integration with low-latency telemetry output",
      ],
      technologies: [
        "Computer Vision",
        "CNN & Deep Learning",
        "Sensor Fusion",
        "Edge Compute",
        "Hardware-Software Integration",
      ],
      image: projectImasDarkBlueImage,
      imageAlt:
        "IMAS carbon-fiber stereo-vision perception sensor bar in dark blue studio lighting",
    },
    {
      slug: "dravyantra",
      code: "PV-03",
      title: "Dravyantra",
      subtitle: "Precision Fluidics & Analytical Instrumentation System",
      status: "In Development",
      theme: "blue",
      summary:
        "A precision instrumentation and fluidic sensing initiative uniting CNC-machined flow hardware, embedded control firmware, and diagnostic software.",
      problemStatement:
        "Experimental and industrial fluidic testing setups frequently require custom flow control, repeatable sensor logging, and modular benchtop integration.",
      engineeringFocus:
        "Co-engineering precision-machined optical flow chambers, closed-loop microcontroller actuation, and real-time diagnostic telemetry interfaces.",
      architectureOverview:
        "Dravyantra combines a borosilicate optical measurement cell, anodized aluminum manifold assembly, deterministic embedded firmware, and a companion telemetry control interface.",
      keyModules: [
        "CNC-machined anodized manifold & optical borosilicate flow chamber",
        "Closed-loop microcontroller sensing and flow-control firmware",
        "Real-time calibration and diagnostic visualization software",
      ],
      technologies: [
        "Precision Hardware",
        "Embedded Firmware",
        "Sensor Integration",
        "Signal Processing",
        "Diagnostic UI",
      ],
      image: projectDravyantraBlueImage,
      imageAlt:
        "Dravyantra matte-black and brushed-aluminum fluidics prototype module in blue studio lighting",
    },
    {
      slug: "carbonntracer",
      code: "PV-04",
      title: "CarbonnTracer",
      subtitle: "Emissions Telemetry & Carbon Footprint Tracking System",
      status: "In Development",
      theme: "darkGreen",
      summary:
        "An environmental carbon telemetry and footprint tracking platform connecting atmospheric sensing arrays with verifiable digital emissions reporting.",
      problemStatement:
        "Organizations exploring emissions reduction need reliable, continuous measurement pipelines rather than static periodic spreadsheet estimates.",
      engineeringFocus:
        "Designing multi-channel gas and particulate sensor arrays alongside structured time-series ingestion and emissions accounting software.",
      architectureOverview:
        "CarbonnTracer integrates ruggedized atmospheric telemetry hardware, edge validation firmware, and a centralized web platform for emissions trend analysis.",
      keyModules: [
        "Multi-channel atmospheric & carbon sensor intake assembly",
        "Automated telemetry validation and time-series data ingestion",
        "Structured footprint reporting and anomaly detection dashboard",
      ],
      technologies: [
        "Environmental Telemetry",
        "Sensor Arrays",
        "Embedded Systems",
        "Time-Series Analytics",
        "Web Platform",
      ],
      image: projectCarbonnTracerDarkGreenImage,
      imageAlt:
        "CarbonnTracer rugged atmospheric carbon telemetry sensor array in dark green studio lighting",
    },
    {
      slug: "carbonlantis",
      code: "PV-05",
      title: "Carbonlantis",
      subtitle: "Marine & Blue-Carbon Ecosystem Intelligence Platform",
      status: "Concept",
      theme: "oceanBlue",
      summary:
        "A coastal and marine blue-carbon intelligence concept pairing pressure-sealed aquatic telemetry pods with spatial and ecological data modeling.",
      problemStatement:
        "Monitoring coastal and marine carbon dynamics is logistically demanding due to harsh aquatic environments and limited continuous telemetry coverage.",
      engineeringFocus:
        "Exploring marine-grade composite sensor housing geometry, optical water-column sensing, and ecological telemetry visualization.",
      architectureOverview:
        "Carbonlantis conceptualizes a hydrodynamic aquatic sensor pod feeding water-quality and coastal carbon telemetry into a spatial monitoring web interface.",
      keyModules: [
        "Hydrodynamic pressure-sealed marine sensor pod concept",
        "Multi-parameter aquatic & optical telemetry acquisition model",
        "Coastal blue-carbon analytics and spatial visualization interface",
      ],
      technologies: [
        "Marine Telemetry",
        "Optical Sensing",
        "System Architecture",
        "Spatial Analytics",
        "Product Design",
      ],
      image: projectCarbonlantisOceanBlueImage,
      imageAlt:
        "Carbonlantis hydrodynamic marine telemetry sensor pod in ocean blue studio lighting",
    },
  ] satisfies ProjectItem[],
};

export const APPROACH_CONTENT = {
  eyebrow: "OUR APPROACH",
  heading: "From Research to Real-World Implementation.",
  subheading:
    "A disciplined six-stage engineering workflow engineered to reduce technical uncertainty and ensure every system is grounded in measurable performance.",
  steps: [
    {
      step: "01",
      title: "Discover",
      description: "Understand the problem and requirements.",
    },
    {
      step: "02",
      title: "Research",
      description: "Explore technologies and technical feasibility.",
    },
    {
      step: "03",
      title: "Design",
      description: "Develop the architecture and solution approach.",
    },
    {
      step: "04",
      title: "Develop",
      description: "Build software, hardware and integrated systems.",
    },
    {
      step: "05",
      title: "Prototype",
      description: "Convert ideas into working demonstrations.",
    },
    {
      step: "06",
      title: "Validate",
      description: "Test, evaluate and refine the solution.",
    },
  ] satisfies ApproachStep[],
};

export const COLLABORATION_CONTENT = {
  eyebrow: "COLLABORATIONS",
  heading: "Built Through Collaboration.",
  description:
    "Meaningful innovation happens when domain experts and engineering teams work closely together. We collaborate with startups, technology teams, research initiatives, and businesses exploring ambitious technical builds.",
  pillars: [
    {
      code: "01",
      title: "Co-Engineered Product R&D",
      description:
        "Partner directly with our engineering team on software platforms, intelligent vision systems, or custom connected products from initial scope to functional build.",
    },
    {
      code: "02",
      title: "Feasibility & Proof of Concept Sprints",
      description:
        "Evaluate unfamiliar technical territory through focused research, experimental prototyping, and objective feasibility validation before full-scale investment.",
    },
    {
      code: "03",
      title: "Hardware–Software Integration",
      description:
        "Align electronics, embedded firmware, cloud/web interfaces, and mechanical demonstrators under one coordinated engineering workflow.",
    },
  ] satisfies CollaborationPillar[],
  partnerInvite: {
    label: "PARTNERSHIP & COLLABORATION",
    title: "Open to Technical & Research Collaborations",
    body: "Verified partner logos and joint case references are added only as public collaborations are formally published. If your organization is looking for an R&D or product engineering partner, let’s explore how we can work together.",
    ctaLabel: "Discuss a Collaboration",
    ctaHref: "/contact",
  },
};

export interface TestimonialsContent {
  eyebrow: string;
  heading: string;
  items: TestimonialItem[];
}

export const TESTIMONIALS_CONTENT: TestimonialsContent = {
  eyebrow: "PARTNER PERSPECTIVES",
  heading: "What Our Partners Say.",
  items: [],
};

export const FAQ_CONTENT = {
  eyebrow: "QUESTIONS & ANSWERS",
  heading: "Frequently Asked Questions.",
  subheading:
    "Clear answers on how PathVision Innovations scopes R&D engagements, builds custom software and hardware systems, and collaborates with partners.",
  items: [
    {
      id: "faq-services",
      question: "What services does PathVision Innovations provide?",
      answer:
        "PathVision Innovations provides integrated engineering across five core areas: UI/UX Design & Digital Development (websites, web apps, mobile apps), Algorithms & Intelligent Systems (Computer Vision, CNNs, Deep Learning, image processing), Hardware & Embedded Systems (electronics, firmware, sensor integration), Research & Development (feasibility studies, Proof of Concept work), and Prototyping & Product Development.",
    },
    {
      id: "faq-custom-software",
      question: "Do you develop custom software and applications?",
      answer:
        "Yes. We design and engineer custom websites, interactive web applications, mobile applications, and end-to-end digital products tailored to your operational workflows, user experience goals, and system integrations.",
    },
    {
      id: "faq-ai-vision",
      question: "Can you develop AI and Computer Vision solutions?",
      answer:
        "Yes. Intelligent algorithms and Computer Vision are core pillars of our R&D work. We develop image processing pipelines, Convolutional Neural Network (CNN) models, deep learning systems, and edge-ready perception software designed for practical real-world constraints.",
    },
    {
      id: "faq-embedded-hardware",
      question: "Do you work on embedded hardware projects?",
      answer:
        "Yes. Our hardware and embedded engineering capabilities cover custom hardware development, embedded software, firmware engineering, sensor and device integration, and end-to-end hardware-software integration.",
    },
    {
      id: "faq-research-prototyping",
      question: "Do you provide research and prototyping services?",
      answer:
        "Yes. We support technical research, feasibility studies, Proof of Concept (PoC) development, rapid prototyping, functional working prototypes, and large-scale engineering demonstrations to help validate ideas before broader production.",
    },
    {
      id: "faq-collaboration",
      question: "Can businesses collaborate on product development?",
      answer:
        "Absolutely. We partner with founders, product teams, R&D departments, and organizations seeking a dedicated technical partner—whether you need end-to-end execution or specialized engineering support on a defined component of your product.",
    },
    {
      id: "faq-start-project",
      question: "How can we start a project?",
      answer:
        "Visit our Contact page to use the interactive Project Scope Builder to structure your technical goals, select relevant disciplines, and prepare an engineering brief, or reach out through our configured contact channels.",
    },
  ] satisfies FaqItem[],
};

export const FINAL_CTA_CONTENT = {
  eyebrow: "START BUILDING",
  headline: "Have an Idea? Let's Engineer It Together.",
  description:
    "Whether you are exploring a new technology, developing a product or looking for an engineering partner, let's discuss how we can bring your vision to life.",
  primaryCta: {
    label: "Start a Project",
  },
  secondaryCta: {
    label: "Get in Touch",
    href: "#footer-contact",
  },
};

export const FOOTER_CONTENT = {
  description:
    "A Research & Development, Software Engineering, and Product Innovation studio turning complex technical ideas into intelligent, functional systems.",
  contactPlaceholders: {
    email: {
      label: "Email",
      placeholderValue: "contact@pathvision-placeholder.example",
      note: "Configurable contact email placeholder",
    },
    phone: {
      label: "Phone",
      placeholderValue: "+00 (000) 000-0000 [Placeholder]",
      note: "Configurable phone number placeholder",
    },
    address: {
      label: "Office",
      placeholderValue: "R&D Studio Address [Configurable Placeholder]",
      note: "Configurable office location placeholder",
    },
  },
  socialLinks: [
    {
      label: "LinkedIn",
      placeholderValue: "LinkedIn profile URL (Configurable Placeholder)",
      note: "Configure official LinkedIn URL in src/data/homepage.ts",
    },
    {
      label: "GitHub",
      placeholderValue: "GitHub organization URL (Configurable Placeholder)",
      note: "Configure official GitHub URL in src/data/homepage.ts",
    },
    {
      label: "X / Twitter",
      placeholderValue: "X profile URL (Configurable Placeholder)",
      note: "Configure official X profile URL in src/data/homepage.ts",
    },
  ] satisfies PlaceholderLink[],
  legalLinks: [
    {
      label: "Privacy Policy",
      placeholderValue: "Privacy Policy Document (Placeholder)",
      note: "Link to published Privacy Policy page once legal documents are finalized.",
    },
    {
      label: "Terms",
      placeholderValue: "Terms of Service Document (Placeholder)",
      note: "Link to published Terms page once legal documents are finalized.",
    },
  ] satisfies PlaceholderLink[],
  copyrightYear: "2026",
  copyrightHolder: "PathVision Innovations",
};
