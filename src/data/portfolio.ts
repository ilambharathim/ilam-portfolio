export const me = {
  fullName: 'Ilam Bharathi M',
  displayFirst: 'ILAM',
  displayLast: 'BHARATHI.',
  seriesLabel: 'THE ENGINEERING SERIES',
  initials: 'IB',
  tagline: 'ENGINEERING BEYOND SILICON.',
  secondaryTagline:
    'Building at the intersection of semiconductor design, intelligent hardware and next-generation computing.',
  heroDescription:
    "I'm an ECE student exploring semiconductor design, hardware verification, embedded systems and intelligent computing. I enjoy turning engineering concepts into practical hardware-oriented solutions.",
  positioning:
    'Electronics and Communication Engineering Student | VLSI | Semiconductor Design | RTL Verification | Embedded Systems | Edge AI',
  institution: 'CHENNAI INSTITUTE OF TECHNOLOGY',
  degree: 'B.E. ELECTRONICS AND COMMUNICATION ENGINEERING',
  cgpa: '8.34',
  batch: '2024–2028',
  availability: 'OPEN TO INTERNSHIP OPPORTUNITIES',
  location: 'Chennai, Tamil Nadu, India',
  email: 'ilambharathim.ece2024@citchennai.net',
  phone: '+919360239718',
  phoneDisplay: '+91 93602 39718',
  linkedin: 'https://www.linkedin.com/in/ilam-bharathi/',
  github: 'https://github.com/ilambharathim',
  resume: './assets/Ilambharathi_Resume.pdf',
  resumeFilename: 'Ilambharathi_Resume.pdf',
  portraitCutout: './assets/ilam-portrait-cutout.webp',
  portraitEditorial: './assets/ilam-profile-editorial.webp',
  portraitOriginal: './assets/ilam-profile.webp.png',
};

export const heroTags = [
  'VLSI DESIGN',
  'CMOS CIRCUITS',
  'RTL VERIFICATION',
  'EMBEDDED SYSTEMS',
  'EDGE AI',
];

export const aboutParagraphs = [
  'I am Ilam Bharathi M, an Electronics and Communication Engineering student at Chennai Institute of Technology. My interests lie in VLSI design, semiconductor engineering, RTL verification and embedded intelligence.',
  'Through internships, research and engineering projects, I have explored transistor-level CMOS design, FPGA-based systems, digital verification and hardware-efficient AI architectures.',
  'I am particularly interested in understanding how efficient hardware architectures can enable the next generation of intelligent computing.',
];

export const compactProfile = [
  { label: 'Institution', value: 'Chennai Institute of Technology' },
  { label: 'Program', value: 'B.E. ECE (2024–2028)' },
  { label: 'Academic Standing', value: 'CGPA 8.34' },
  { label: 'Core Focus', value: 'VLSI · RTL · Embedded · Edge AI' },
  { label: 'Location', value: 'Chennai, Tamil Nadu, India' },
  { label: 'Status', value: 'Open to Internships' },
];

export type ProjectArtId = 'snn' | 'cdc' | 'pll' | 'sram' | 'riva' | 'gesture';

export type ProjectCategory = 'ALL' | 'VLSI & ANALOG' | 'RTL & VERIFICATION' | 'EDGE AI & FPGA';

export interface Project {
  id: ProjectArtId;
  number: string;
  seasonTag: string;
  title: string;
  shortTitle: string;
  category: Exclude<ProjectCategory, 'ALL'>;
  domain: string;
  status?: string;
  accent: string;
  accentAlt: string;
  hardwareOrNode: string;
  tags: string[];
  summary: string;
  overview: string;
  problem: string;
  objective: string;
  architecture: string;
  archFlow: string[];
  methodology: string;
  technologies: string[];
  results: string;
  highlight?: string;
  repo?: string;
}

const g = `${me.github}/`;

export const projects: Project[] = [
  {
    id: 'snn',
    number: '01',
    seasonTag: 'EDGE AI ORIGINAL',
    title: 'SNN-Based Traffic Violation Monitoring',
    shortTitle: 'SNN Traffic Monitor',
    category: 'EDGE AI & FPGA',
    domain: 'Edge AI / Neuromorphic Computing / FPGA',
    accent: '#38BDF8',
    accentAlt: '#6366F1',
    hardwareOrNode: 'Microchip PolarFire SoC Icicle Kit',
    tags: ['PolarFire SoC', 'SNN', 'Verilog HDL', 'Edge AI'],
    summary:
      'Developed an SNN-based traffic violation monitoring system targeting the Microchip PolarFire SoC Icicle Kit, focusing on hardware-oriented deployment of spiking neural network workloads for edge inference.',
    overview:
      'A neuromorphic edge computing pipeline combining candidate detection with a quantized Leaky Integrate-and-Fire (LIF) spiking neural network targeting Microchip PolarFire SoC FPGA hardware.',
    problem:
      'Monitoring traffic violations at the edge demands low-latency inference under strict power, compute, and memory-bandwidth budgets on resource-constrained hardware.',
    objective:
      'Architect a hardware-oriented deployment flow for spiking neural network workloads targeting the Microchip PolarFire SoC Icicle Kit.',
    architecture:
      'Candidate extraction → ROI preprocessing → spike encoding → quantized LIF SNN core mapped to on-chip FPGA fabric/memory → violation assertion output.',
    archFlow: ['Input Frame', 'Candidate ROI', 'Spike Encoding', 'LIF SNN Core', 'GPIO Alert'],
    methodology:
      'Co-designed software quantization and hardware-oriented SNN execution targeting PolarFire SoC resources and deterministic cycle behaviour.',
    technologies: ['Microchip PolarFire SoC Icicle Kit', 'Spiking Neural Networks', 'Verilog HDL', 'PyTorch'],
    results:
      'Hardware-oriented edge inference architecture documented with RTL accelerator design and verification artifacts in the repository.',
    repo: `${g}AO-SNN-Traffic-Violation-Monitor`,
  },
  {
    id: 'cdc',
    number: '02',
    seasonTag: 'ANALOG CMOS ORIGINAL',
    title: 'Capacitance-to-Digital Converter',
    shortTitle: '180 nm CMOS CDC',
    category: 'VLSI & ANALOG',
    domain: 'Analog and Mixed-Signal VLSI',
    accent: '#38BDF8',
    accentAlt: '#0EA5E9',
    hardwareOrNode: '180 nm CMOS · Cadence Virtuoso & Spectre',
    tags: ['180 nm CMOS', 'Virtuoso', 'Spectre', 'Mixed-Signal'],
    highlight: '6% measured noise reduction',
    summary:
      'Designed a CMOS CDC analog front-end using Cadence Virtuoso and Spectre. Conducted transistor-level simulations, device sizing and parasitic analysis.',
    overview:
      'A switched-capacitor, time-encoded capacitance-to-digital converter analog front-end developed in 180 nm CMOS for capacitive MEMS microphone and sensor readout.',
    problem:
      'High-sensitivity capacitive sensor readout circuits are vulnerable to noise, parasitics, and high-voltage biasing complexity that limit compact CMOS integration.',
    objective:
      'Design a 180 nm CMOS CDC analog front-end and optimize transistor sizing and parasitics to reduce noise.',
    architecture:
      'Switched-capacitor feedback loop around a ring oscillator embedding the sensing capacitor, followed by divider and frequency-to-digital conversion stages.',
    archFlow: ['Bias Reference', 'OTA & C_A', 'Ring Oscillator', 'SC Feedback', 'Digital Output'],
    methodology:
      'Executed transistor-level transient and AC simulations in Cadence Virtuoso and Spectre, iteratively tuning device sizing and analyzing parasitic contributions.',
    technologies: ['180 nm CMOS', 'Cadence Virtuoso', 'Cadence Spectre', 'Switched-Capacitor Design'],
    results:
      'Achieved 6% measured noise reduction through device sizing and parasitic optimization (verified in Cadence Virtuoso / Spectre simulation during the Synopsys CoE internship).',
    repo: `${g}cdc-mems-microphone-readout`,
  },
  {
    id: 'pll',
    number: '03',
    seasonTag: 'MIXED-SIGNAL ORIGINAL',
    title: 'CMOS Integer-N PLL',
    shortTitle: 'CMOS Integer-N PLL',
    category: 'VLSI & ANALOG',
    domain: 'Analog and Mixed-Signal IC Design',
    accent: '#6366F1',
    accentAlt: '#38BDF8',
    hardwareOrNode: 'Cadence Virtuoso & Spectre · ~5 GHz Target',
    tags: ['PLL', 'Virtuoso', 'Spectre', 'TSPC Divider'],
    summary:
      'Designed and verified a PLL architecture comprising a Phase Frequency Detector, Charge Pump, Loop Filter, VCO and Frequency Divider. Performed Spectre-based analysis of locking behaviour, phase noise and stability.',
    overview:
      'A transistor-level integer-N phase-locked loop designed block by block and integrated in closed-loop Cadence Spectre simulation.',
    problem:
      'GHz-range frequency synthesis requires reliable loop locking, controlled phase noise, minimal PFD dead zone, and high-speed feedback division.',
    objective:
      'Design, characterize, and verify every sub-block of an integer-N PLL and evaluate closed-loop locking and stability.',
    architecture:
      'Phase Frequency Detector (PFD) → Charge Pump → passive Loop Filter → Voltage-Controlled Oscillator (VCO) → feedback Frequency Divider closing the loop.',
    archFlow: ['PFD', 'Charge Pump', 'Loop Filter', 'Ring VCO', '÷N Divider'],
    methodology:
      'Individual block verification followed by closed-loop Spectre transient and parametric analysis of locking behaviour, phase noise, and stability.',
    technologies: ['Cadence Virtuoso', 'Cadence Spectre', 'CMOS Analog IC', 'Ring VCO', 'Frequency Divider'],
    results:
      'Complete PLL block hierarchy designed and verified in Spectre simulation; full waveforms and schematics are maintained in the repository.',
    repo: `${g}pll-5ghz-cmos-integer-n`,
  },
  {
    id: 'sram',
    number: '04',
    seasonTag: 'MEMORY DESIGN ORIGINAL',
    title: '6T SRAM Cell — 22 nm FinFET',
    shortTitle: '22 nm FinFET SRAM',
    category: 'VLSI & ANALOG',
    domain: 'Memory Circuit Design',
    accent: '#E50914',
    accentAlt: '#6366F1',
    hardwareOrNode: '22 nm FinFET · Custom Compiler, KLayout, SEMulator3D',
    tags: ['22 nm FinFET', '6T SRAM', 'KLayout', 'SEMulator3D'],
    summary:
      'Designed and analysed a 6T FinFET SRAM cell, investigating layout parameters and their impact on cell area.',
    overview:
      'A physical-design and area-scaling study of a 22 nm 6T FinFET SRAM bitcell examining how coordinated layout parameters impact cell footprint and manufacturability.',
    problem:
      'On-chip memory arrays account for a major share of die area; shrinking the bitcell demands preserving 6T topology, structural element counts, and 22 nm lithography rules.',
    objective:
      'Analyze a 6T FinFET SRAM bitcell across layout and virtual fabrication stages to evaluate cell area scaling.',
    architecture:
      'Standard 6T SRAM topology composed of two cross-coupled inverters (pull-up PMOS and pull-down NMOS) with two access transistors.',
    archFlow: ['6T Topology', 'Layout Study', 'KLayout Inspection', 'SEMulator3D Check'],
    methodology:
      'Physical layout exploration in Synopsys Custom Compiler, dimensional verification in KLayout, and process-integration analysis in SEMulator3D.',
    technologies: ['Synopsys Custom Compiler', 'KLayout', 'SEMulator3D', '22 nm FinFET', '6T SRAM'],
    results:
      'Systematic layout-parameter study documenting bitcell area trade-offs and structural preservation in the repository.',
    repo: `${g}6t-sram-finfet-area-scaling`,
  },
  {
    id: 'riva',
    number: '05',
    seasonTag: 'VERIFICATION ORIGINAL',
    title: 'RIVA — RTL Intelligent Verification Assistant',
    shortTitle: 'RIVA RTL Assistant',
    category: 'RTL & VERIFICATION',
    domain: 'RTL Verification / AI-Assisted Verification',
    status: 'In Development',
    accent: '#38BDF8',
    accentAlt: '#E50914',
    hardwareOrNode: 'SystemVerilog · Linting · Waveform Analysis',
    tags: ['SystemVerilog', 'RTL Validation', 'Waveforms', 'Linting'],
    summary:
      'Developing an AI-assisted SystemVerilog verification framework integrating RTL validation, simulation, waveform analysis and linting to correlate RTL behaviour with specifications and support debugging.',
    overview:
      'An in-development verification framework uniting deterministic RTL checks, simulation feedback, and waveform evidence to accelerate specification-level debugging.',
    problem:
      'Tracing subtle hardware bugs from waveform transitions back to RTL lines and written specifications consumes significant verification effort.',
    objective:
      'Build an integrated SystemVerilog verification assistant that correlates RTL behaviour with design specifications to aid root-cause debugging.',
    architecture:
      'RTL source ingestion → static validation & linting → simulation execution → waveform analysis → specification correlation for interactive debugging.',
    archFlow: ['SystemVerilog RTL', 'Lint & Validation', 'Simulation', 'Waveform Analysis', 'Spec Debug'],
    methodology:
      'Combining tool-derived diagnostic evidence with AI-assisted reasoning inside a single structured verification workflow.',
    technologies: ['SystemVerilog', 'RTL Validation', 'Simulation', 'Waveform Analysis', 'Linting', 'Python'],
    results:
      'In active development — no final benchmark results claimed yet.',
    repo: `${g}AI_RTL_ASSISTANT`,
  },
  {
    id: 'gesture',
    number: '06',
    seasonTag: 'EMBEDDED FPGA ORIGINAL',
    title: 'Gesture-to-Speech System',
    shortTitle: 'Gesture-to-Speech FPGA',
    category: 'EDGE AI & FPGA',
    domain: 'FPGA / Embedded Systems',
    accent: '#6366F1',
    accentAlt: '#A855F7',
    hardwareOrNode: 'FPGA · Flex Sensors · Verilog · FSM',
    tags: ['FPGA', 'Verilog', 'FSM', 'Flex Sensors'],
    summary:
      'Built an FPGA-based offline gesture-to-speech system using flex sensors, real-time signal processing and FSM-based gesture mapping.',
    overview:
      'A standalone assistive hardware prototype translating physical hand gestures into audible speech offline directly on FPGA logic.',
    problem:
      'Assistive communication devices must respond reliably in real time without depending on cloud connectivity or wireless infrastructure.',
    objective:
      'Implement deterministic, offline gesture detection and speech triggering using Verilog finite-state machines on an FPGA.',
    architecture:
      'Flex sensor inputs → real-time signal processing → FSM-based gesture mapping in Verilog → speech output interface.',
    archFlow: ['Flex Sensors', 'Signal Processing', 'Verilog FSM', 'Speech Output'],
    methodology:
      'Digital RTL hardware design using finite-state machines to map real-time sensor patterns cleanly to speech output states.',
    technologies: ['FPGA', 'Flex Sensors', 'Verilog', 'Finite State Machines (FSM)'],
    results:
      'Functional offline FPGA-based prototype built and demonstrated on hardware (no public repository published).',
  },
];

export interface EpisodeExperience {
  episode: string;
  company: string;
  role: string;
  location?: string;
  period: string;
  domain: string;
  summary: string;
  details: string[];
  tags: string[];
}

export const experiences: EpisodeExperience[] = [
  {
    episode: 'EPISODE 03',
    company: 'IIITDM KANCHEEPURAM',
    role: 'Research Intern',
    period: 'May 2026 – June 2026',
    domain: 'Edge AI Accelerators',
    summary:
      'Explored AI accelerator architectures for edge devices, studying hardware-efficient approaches for deploying machine-learning workloads on resource-constrained platforms and evaluating efficient edge inference architectures.',
    details: [
      'Investigated hardware-efficient architectures tailored for edge AI deployment.',
      'Evaluated inference architecture trade-offs across resource-constrained compute platforms.',
    ],
    tags: ['AI Accelerators', 'Edge Inference', 'Hardware Architecture'],
  },
  {
    episode: 'EPISODE 02',
    company: 'SYNOPSYS CENTRE OF EXCELLENCE',
    role: 'Project Intern',
    location: 'Chennai Institute of Technology',
    period: 'October 2025 – November 2025',
    domain: 'Analog & Mixed-Signal VLSI',
    summary:
      'Designed and simulated a 180 nm CMOS Capacitance-to-Digital Converter using Cadence Virtuoso and Spectre. Performed transistor-level transient and AC simulations, optimizing device sizing and parasitic effects to achieve a measured 6% noise reduction.',
    details: [
      'Designed a 180 nm CMOS CDC analog front-end in Cadence Virtuoso and Spectre.',
      'Ran transistor-level transient and AC simulations, optimizing sizing and parasitics for a measured 6% noise reduction.',
    ],
    tags: ['180 nm CMOS', 'Cadence Virtuoso', 'Spectre', 'CDC'],
  },
  {
    episode: 'EPISODE 01',
    company: 'PHOENIX SOFT TECH',
    role: 'Embedded Systems & MERN Intern',
    period: 'May 2025 – June 2025',
    domain: 'Embedded & Full-Stack',
    summary:
      'Worked on microcontroller-based modules and peripheral interfacing, gaining practical exposure to embedded systems fundamentals and MERN stack development.',
    details: [
      'Built and interfaced microcontroller-based hardware modules with external peripherals.',
      'Gained foundational exposure to full-stack MERN development alongside embedded workflows.',
    ],
    tags: ['Microcontrollers', 'Peripheral Interfacing', 'MERN Stack'],
  },
];

export interface SkillLibraryGroup {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
  appliedIn: string;
}

export const skillLibrary: SkillLibraryGroup[] = [
  {
    id: 'vlsi-eda',
    title: 'VLSI & EDA',
    subtitle: 'Full-custom analog, layout, parasitic & verification suites',
    items: [
      'Cadence Virtuoso',
      'Spectre',
      'Assura',
      'Quantus',
      'Synopsys Custom Compiler',
      'HSPICE',
      'ICC/ICC2',
      'StarRC',
      'VCS',
      'Verdi',
      'Xcelium',
    ],
    appliedIn: 'CMOS CDC, Integer-N PLL, 22 nm FinFET 6T SRAM cell',
  },
  {
    id: 'hdl-digital',
    title: 'HDL & Digital Design',
    subtitle: 'RTL architecture, verification flows & transistor logic',
    items: [
      'Verilog',
      'SystemVerilog',
      'RTL Design',
      'Functional Verification',
      'CMOS Design',
      'FSM',
    ],
    appliedIn: 'RIVA verification assistant, SNN LIF hardware, Gesture-to-Speech FSM',
  },
  {
    id: 'embedded-fpga',
    title: 'Embedded & FPGA',
    subtitle: 'SoC FPGA deployment, sensors & microcontroller interfacing',
    items: [
      'Microchip PolarFire SoC',
      'Arduino',
      'ESP32',
      'Xilinx Vivado',
      'Microcontroller Interfacing',
    ],
    appliedIn: 'Traffic violation SNN monitoring, Phoenix Soft Tech internship',
  },
  {
    id: 'programming-ai',
    title: 'Programming & AI',
    subtitle: 'Systems programming, ML workflows & neuromorphic computing',
    items: [
      'C',
      'C++',
      'Python',
      'PyTorch',
      'Machine Learning',
      'Spiking Neural Networks',
      'AI-Assisted Verification',
    ],
    appliedIn: 'SNN Traffic Monitor, RIVA framework, problem solving',
  },
];

export const researchFeature = {
  status: 'MANUSCRIPT IN PREPARATION',
  journal: 'Measurement (Elsevier)',
  title:
    'Provenance-Aware Evidence Reconstruction and Parameter Identifiability in a Switched-Capacitor Time-Encoded CDC',
  description:
    'Developing a research study combining archived Cadence simulation evidence, analytical charge-balance modelling and parameter identifiability analysis.',
  pillars: [
    {
      label: 'Evidence Layer',
      value: 'Archived Cadence Simulation Evidence',
    },
    {
      label: 'Analytical Model',
      value: 'Charge-Balance Formulation',
    },
    {
      label: 'Core Inquiry',
      value: 'Parameter Identifiability Analysis',
    },
  ],
};

export interface AwardItem {
  code: string;
  event: string;
  distinction: string;
  detail: string;
}

export const awards: AwardItem[] = [
  {
    code: 'AWARD 01',
    event: 'ZECKATHON 2026',
    distinction: 'TOP 10',
    detail: 'Secured a Top 10 finish among competing engineering teams.',
  },
  {
    code: 'AWARD 02',
    event: 'CENTRAL INDIA HACKATHON',
    distinction: 'TOP 7 / 100+ TEAMS',
    detail: 'Placed Top 7 among 100+ teams with an SDG-3 aligned air-quality monitoring solution.',
  },
  {
    code: 'AWARD 03',
    event: 'HACKWITHADITYA',
    distinction: 'FINALIST',
    detail: 'Advanced to the finalist stage.',
  },
  {
    code: 'AWARD 04',
    event: 'ATOMBERG 2026',
    distinction: 'FINALIST',
    detail: 'Selected as a finalist.',
  },
  {
    code: 'AWARD 05',
    event: 'DVCON 2026',
    distinction: 'CONTRIBUTOR',
    detail: 'Contributed to AI-assisted hardware verification and intelligent design analysis.',
  },
];

export const educationList = [
  {
    school: 'Chennai Institute of Technology',
    program: 'B.E. Electronics and Communication Engineering',
    period: '2024–2028',
    metric: 'CGPA: 8.34',
  },
  {
    school: 'Mahatma Montessori Higher Secondary School, Alagarkoil',
    program: 'Higher Secondary & Secondary Education',
    period: '2021–2023',
    metric: 'HSC: 93% · SSLC: 95.5%',
  },
];

export const certifications = [
  { name: 'VLSI for Beginners', issuer: 'VLSI Coursework' },
  { name: 'VLSI Design', issuer: 'Internshala' },
  { name: 'System Design through Verilog', issuer: 'NPTEL', score: '73%' },
  { name: 'Verilog HDL', issuer: 'Udemy' },
  { name: 'Introduction to IoT', issuer: 'Cisco' },
  { name: 'Industrial IoT', issuer: 'Cisco', score: '74%' },
  { name: 'Sensors and Actuators', issuer: 'NPTEL', score: '64%' },
  { name: 'Generative AI for Computer Vision', issuer: 'Certification', score: '95%' },
];

export const developerStats = [
  { platform: 'SKILLRACK', value: '800+', label: 'Problems Solved' },
  { platform: 'LEETCODE', value: '235+', label: 'Problems Solved' },
  { platform: 'LEETCODE RATING', value: '1,449', label: 'Contest Rating' },
];
