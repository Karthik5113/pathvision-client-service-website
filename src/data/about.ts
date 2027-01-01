import aboutRdLabImage from "../../public/images/about-rd-lab.jpg";

export const ABOUT_OVERVIEW_CONTENT = {
  eyebrow: "ABOUT PATHVISION INNOVATIONS",
  heading: "Where Innovation Meets Engineering.",
  lead: "PathVision Innovations is an applied Research & Development and technology engineering company working across software platforms, intelligent algorithms, embedded hardware, and full-cycle product innovation.",
  body: "We bridge exploratory technical discovery with disciplined system implementation—moving methodically from problem framing and feasibility studies to functional prototypes and validated engineering systems.",
  image: aboutRdLabImage,
  imageAlt:
    "PathVision Innovations engineering workbench with embedded microcontroller hardware, test probes, calipers, and optical prism",
  imageCaption: "Applied R&D & Integrated Systems Lab",
  pillars: [
    {
      code: "01",
      title: "Applied Research",
      detail: "Structured feasibility studies and proof-of-concept validation.",
    },
    {
      code: "02",
      title: "Intelligent Systems",
      detail: "Computer vision, CNN architectures, and real-time processing.",
    },
    {
      code: "03",
      title: "Hardware & Prototypes",
      detail: "Embedded firmware, sensor integration, and physical demonstrators.",
    },
  ],
};

export const VISION_MISSION_CONTENT = {
  eyebrow: "PURPOSE & DIRECTION",
  heading: "Guided by Engineering Rigor.",
  subheading:
    "Every initiative at PathVision Innovations is anchored by clear long-term intent and disciplined technical execution.",
  vision: {
    label: "Our Vision",
    title: "Making Intelligent Engineering Practical & Accessible.",
    description:
      "To build a trusted research and product-engineering studio where complex ideas in software, computer vision, and embedded hardware evolve into reliable, real-world technology systems.",
    highlights: [
      "Bridge experimental R&D with production-grade engineering.",
      "Build modular systems designed for longevity and clarity.",
      "Advance practical technology across mobility, agriculture, and sustainability.",
    ],
  },
  mission: {
    label: "Our Mission",
    title: "From Technical Discovery to Working Prototypes.",
    description:
      "To partner with innovators and organizations through structured discovery, algorithmic design, custom electronics, and rapid prototyping—turning ambiguous technical challenges into testable, demonstrable solutions.",
    highlights: [
      "Frame real-world constraints before writing code or laying out PCBs.",
      "Unify software, AI models, and embedded hardware under one roof.",
      "Validate every prototype through iterative testing and refinement.",
    ],
  },
};

export interface TeamUnit {
  code: string;
  role: string;
  discipline: string;
  focus: string;
  capabilities: string[];
}

export const TEAM_CONTENT = {
  eyebrow: "OUR TEAM",
  heading: "Multidisciplinary Engineering Units.",
  subheading:
    "PathVision Innovations operates through tightly integrated engineering units spanning research, software architecture, computer vision, and embedded hardware.",
  units: [
    {
      code: "UNIT 01",
      role: "Research & Systems Architecture",
      discipline: "Feasibility & Technical Discovery",
      focus:
        "Leads problem decomposition, architecture trade-off studies, and proof-of-concept validation before full system build.",
      capabilities: ["Feasibility Analysis", "System Architecture", "PoC Design"],
    },
    {
      code: "UNIT 02",
      role: "AI & Computer Vision Engineering",
      discipline: "Algorithms & Perception",
      focus:
        "Develops deep learning models, image-processing pipelines, and edge-optimized inference systems for real-time environments.",
      capabilities: ["CNN & Deep Learning", "Image Processing", "Edge Inference"],
    },
    {
      code: "UNIT 03",
      role: "Software & Digital Product Team",
      discipline: "Web, Mobile & Telemetry",
      focus:
        "Builds intuitive UI/UX interfaces, full-stack web applications, and live telemetry dashboards connecting users to intelligent systems.",
      capabilities: ["UI/UX Engineering", "Full-Stack Web", "Telemetry Platforms"],
    },
    {
      code: "UNIT 04",
      role: "Hardware & Prototyping Lab",
      discipline: "Embedded Systems & Integration",
      focus:
        "Designs microcontroller firmware, sensor-interface boards, and physical functional prototypes for field and bench testing.",
      capabilities: ["Firmware & MCU", "Sensor Integration", "Rapid Prototyping"],
    },
  ] satisfies TeamUnit[],
};

export interface RoadmapMilestone {
  phase: string;
  title: string;
  side: "left" | "right";
  entries: string[];
}

export const ROADMAP_CONTENT = {
  eyebrow: "JOURNEY & ROADMAP",
  heading: "Journey & Roadmap to Engineering Excellence",
  subheading:
    "PathVision Innovations progresses from foundational research and core system capabilities toward validated prototypes and collaborative product deployments.",
  milestones: [
    {
      phase: "PHASE 01",
      title: "Foundation & R&D Identity",
      side: "left",
      entries: [
        "Established PathVision Innovations as an applied R&D and product-engineering studio.",
        "Unified software engineering, computer vision, and embedded hardware under one workflow.",
        "Defined our six-stage engineering methodology from Discovery to Validation.",
      ],
    },
    {
      phase: "PHASE 02",
      title: "Core Capability Architecture",
      side: "right",
      entries: [
        "Built end-to-end UI/UX, web, and mobile application engineering pipelines.",
        "Developed custom CNN, image-processing, and perception algorithm workflows.",
        "Set up microcontroller firmware and hardware-software integration benches.",
      ],
    },
    {
      phase: "PHASE 03",
      title: "Concept & Prototype Initiatives",
      side: "left",
      entries: [
        "Initiated IMAS (Intelligent Mobility Assistance System) perception prototype.",
        "Architected AgriPulse 360 smart agriculture & field telemetry concept.",
        "Launched Dravyantra precision fluidics & analytical instrumentation R&D.",
      ],
    },
    {
      phase: "PHASE 04",
      title: "Sustainability & Telemetry Systems",
      side: "right",
      entries: [
        "Designed CarbonnTracer emissions telemetry and carbon-footprint tracking architecture.",
        "Scoped Carbonlantis marine & blue-carbon ecosystem intelligence platform.",
        "Expanded cross-domain hardware-software co-engineering workflows.",
      ],
    },
    {
      phase: "PHASE 05",
      title: "Validation & Collaborative Scale",
      side: "left",
      entries: [
        "Advancing active prototypes through structured bench and field validation.",
        "Opening co-engineered R&D sprints for industry and research partners.",
        "Transitioning validated systems toward production-ready product deployments.",
      ],
    },
  ] satisfies RoadmapMilestone[],
};

export const WHAT_SETS_US_APART_CONTENT = {
  eyebrow: "WHAT SETS US APART",
  heading: "Built Where Research Meets Execution.",
  subheading:
    "Rather than treating software, AI, and hardware as separate silos, we engineer complete systems from first-principles feasibility to field-ready prototypes.",
  pillars: [
    {
      number: "01",
      title: "Cross-Domain Integration",
      description:
        "We unite UI/UX, full-stack software, computer vision, and embedded electronics under one engineering roof—eliminating handoff friction.",
    },
    {
      number: "02",
      title: "De-Risked R&D Sprints",
      description:
        "Every ambitious concept is validated through structured feasibility studies and rapid Proof of Concept builds before scaling.",
    },
    {
      number: "03",
      title: "Real-World Constraints First",
      description:
        "Models and hardware are engineered for actual operating conditions—latency, power budgets, lighting variability, and rugged environments.",
    },
    {
      number: "04",
      title: "Transparent Architecture",
      description:
        "Clear technical documentation, modular codebases, and reproducible hardware schematics you can confidently build upon.",
    },
  ],
};

export const OUR_VALUES_CONTENT = {
  eyebrow: "OUR VALUES",
  heading: "Principles That Guide Every Build.",
  subheading:
    "Our engineering culture is grounded in rigor, clarity, and purposeful innovation.",
  values: [
    {
      code: "01",
      title: "Engineering Integrity",
      description:
        "Honest technical assessments, realistic milestones, and solutions built on verifiable performance rather than hype.",
    },
    {
      code: "02",
      title: "Purposeful Simplicity",
      description:
        "Reducing complex multi-sensor and AI workflows into intuitive interfaces and maintainable architectures.",
    },
    {
      code: "03",
      title: "Curiosity & Rigor",
      description:
        "Questioning assumptions early through disciplined experimentation, prototyping, and measurable validation.",
    },
    {
      code: "04",
      title: "Collaborative Ownership",
      description:
        "Working alongside founders, researchers, and product teams as an invested technical partner from day one.",
    },
  ],
};

export const OUR_PROCESS_CONTENT = {
  eyebrow: "OUR PROCESS",
  heading: "From Technical Question to Functional System.",
  subheading:
    "A structured four-stage workflow designed to move complex ideas cleanly from investigation to deployment.",
  steps: [
    {
      step: "STEP 01",
      title: "Discovery & Feasibility",
      description:
        "Define operational constraints, evaluate technical risks, and map the system architecture across hardware, AI, and software.",
    },
    {
      step: "STEP 02",
      title: "Architecture & Design",
      description:
        "Design UI/UX wireframes, data pipelines, PCB schematics, and algorithm baselines tailored to your target environment.",
    },
    {
      step: "STEP 03",
      title: "Iterative Prototyping",
      description:
        "Build and test functional prototypes—combining embedded firmware, trained models, and live dashboards in tight feedback loops.",
    },
    {
      step: "STEP 04",
      title: "Validation & Delivery",
      description:
        "Benchmark real-world accuracy, refine performance, and deliver clean, documented systems ready for field deployment.",
    },
  ],
};

export const CLIENT_REVIEWS_CONTENT = {
  eyebrow: "CLIENT REVIEWS",
  heading: "Trusted by Partners Building What's Next.",
  subheading:
    "Feedback from collaborators and product teams we have partnered with across digital platforms, AI perception, and embedded R&D.",
  reviews: [
    {
      quote:
        "PathVision Innovations translated our early agricultural telemetry concept into a cohesive mobile platform and sensor workflow with remarkable clarity and engineering discipline.",
      author: "Product Lead",
      context: "Agritech & Field Intelligence Engagement",
    },
    {
      quote:
        "Their ability to bridge computer vision models with practical embedded constraints saved us months of trial-and-error during prototype validation.",
      author: "Engineering Director",
      context: "Intelligent Mobility & Vision R&D",
    },
    {
      quote:
        "Clean UI/UX thinking paired with solid full-stack execution—every milestone was delivered with transparent architecture and zero guesswork.",
      author: "Program Manager",
      context: "Climate & Sustainability Platform",
    },
  ],
};
