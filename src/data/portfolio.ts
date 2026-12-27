export const me = {
  fullName: 'ILAM BHARATHI M',
  displayFirst: 'ILAM',
  displayLast: 'BHARATHI.',
  seriesLabel: 'THE ENGINEERING SERIES',
  initials: 'IB',
  tagline: 'ENGINEERING BEYOND SILICON.',
  heroSubtitle: 'Electronics & Communication Engineering',
  heroDescription:
    'Exploring the intersection of semiconductor design, intelligent hardware and next-generation computing.',
  institution: 'CHENNAI INSTITUTE OF TECHNOLOGY',
  degree: 'B.E. ECE',
  fullDegree: 'B.E. Electronics and Communication Engineering',
  cgpa: '8.34',
  batch: '2024–2028',
  location: 'Chennai, India',
  email: 'ilambharathim.ece2024@citchennai.net',
  phone: '+919360239718',
  phoneDisplay: '+91 9360239718',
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
  'SEMICONDUCTOR ENGINEERING',
  'RTL VERIFICATION',
  'EMBEDDED SYSTEMS',
  'EDGE AI',
];

export interface EngineeringDomain {
  code: string;
  id: string;
  title: string;
  shortTitle: string;
  involves: string;
  interests: string;
  tools: string[];
  projects: string[];
  exposure: string;
}

export const engineeringDomains: EngineeringDomain[] = [
  {
    code: '01',
    id: 'analog-vlsi',
    title: 'ANALOG & MIXED-SIGNAL VLSI',
    shortTitle: 'Analog & Mixed-Signal',
    involves:
      'Transistor-level schematic design, biasing, noise analysis, parasitic extraction, and layout compaction in nanometer CMOS and FinFET technologies.',
    interests:
      'Switched-capacitor sensor front-ends, time-encoded capacitance-to-digital conversion, and bitcell area scaling.',
    tools: ['Cadence Virtuoso', 'Spectre', 'Assura', 'Quantus', 'Custom Compiler', 'KLayout', 'SEMulator3D'],
    projects: ['180 nm CMOS CDC (Synopsys CoE)', '22 nm 6T FinFET SRAM Cell'],
    exposure:
      'Designed and simulated a 180 nm CMOS CDC during my Project Internship at Synopsys Centre of Excellence, CIT, investigating device sizing and parasitics.',
  },
  {
    code: '02',
    id: 'digital-rtl',
    title: 'DIGITAL DESIGN & VERIFICATION',
    shortTitle: 'Digital & RTL Verification',
    involves:
      'Synthesizable RTL architecture, finite-state machines, SystemVerilog linting, simulation regression, and waveform-driven root-cause debugging.',
    interests:
      'Correlating RTL behaviour directly with hardware specifications and building deterministic verification workflows.',
    tools: ['Verilog', 'SystemVerilog', 'VHDL', 'Xcelium', 'VCS', 'Verdi'],
    projects: ['RIVA — RTL Intelligent Verification Assistant', 'Gesture-to-Speech System'],
    exposure:
      'Developing RIVA to integrate RTL validation, simulation, waveform analysis, and linting; contributed to AI-assisted hardware verification at DVCon 2026.',
  },
  {
    code: '03',
    id: 'fpga-embedded',
    title: 'FPGA & EMBEDDED SYSTEMS',
    shortTitle: 'FPGA & Embedded',
    involves:
      'Board-level sensor interfacing, real-time signal conditioning, microcontroller firmware, and deterministic FPGA hardware synthesis.',
    interests:
      'Offline assistive hardware, field-deployable environmental sensor nodes, and hardware-software co-design on SoC FPGAs.',
    tools: ['Microchip PolarFire SoC', 'Xilinx Vivado Design Suite', 'ESP32', 'Arduino'],
    projects: ['AquaSentry (ESP32 Node)', 'SNN-Based Object Detection', 'Gesture-to-Speech System'],
    exposure:
      'Built microcontroller peripheral modules at Phoenix Soft Tech and deployed offline Verilog FSM logic on FPGA hardware.',
  },
  {
    code: '04',
    id: 'edge-ai',
    title: 'INTELLIGENT EDGE COMPUTING',
    shortTitle: 'Intelligent Edge AI',
    involves:
      'Adapting neural and neuromorphic workloads for strict power, memory, and latency constraints on edge hardware accelerators.',
    interests:
      'Event-driven Spiking Neural Networks (SNNs), hardware-oriented inference, and edge AI accelerator architectures.',
    tools: ['Python', 'Spiking Neural Networks', 'PolarFire SoC Icicle Kit', 'Verilog'],
    projects: ['SNN-Based Object Detection', 'IIITDM Kancheepuram Research Internship'],
    exposure:
      'Research Intern at IIITDM Kancheepuram exploring AI accelerator architectures for resource-constrained edge platforms.',
  },
  {
    code: '05',
    id: 'software-systems',
    title: 'SOFTWARE & SYSTEM INTEGRATION',
    shortTitle: 'Software & Systems',
    involves:
      'Connecting physical sensors and analytics engines into reliable end-to-end applications with structured APIs, retrieval pipelines, and role-checked workflows.',
    interests:
      'Spatio-temporal outbreak analytics, multilingual RAG pipelines, and full-stack engineering tools.',
    tools: ['Python', 'C', 'C++', 'React', 'FastAPI', 'Firebase', 'ST-DBSCAN'],
    projects: ['AquaSentry', 'Multilingual RAG Chatbot', 'RIVA'],
    exposure:
      'Engineered multi-layer cloud-to-edge system flows in AquaSentry and retrieval-grounded multilingual Q&A pipelines.',
  },
];

export type ProjectId = 'aquasentry' | 'rag' | 'snn' | 'riva' | 'sram' | 'gesture';

export type ProjectCategory =
  | 'ALL'
  | 'EMBEDDED & EDGE AI'
  | 'VLSI & SEMICONDUCTOR'
  | 'RTL & VERIFICATION'
  | 'AI & SOFTWARE SYSTEMS';

export interface ArchLayer {
  code: string;
  title: string;
  subtitle: string;
  bullets: string[];
}

export interface ProjectDocumentaryData {
  id: ProjectId;
  letter: string;
  number: string;
  category: Exclude<ProjectCategory, 'ALL'>;
  domainLabel: string;
  title: string;
  subtitle: string;
  status: 'Completed' | 'In Development' | 'Ongoing Evaluation' | 'Prototype Built';
  hardwareOrNode: string;
  tags: string[];
  summary: string;
  // 8 Documentary Scenes
  scene01Subtitle: string;
  scene02Problem: string;
  scene02Limitations: string;
  scene03Objective: string;
  scene04Pipeline: string[];
  scene04Layers?: ArchLayer[];
  scene05Implementation: string[];
  scene06Stack: { group: string; items: string[] }[];
  scene07Outcomes: string[];
  scene07Limitations: string[];
  repo?: string;
  liveUrl?: string;
}

export const projects: ProjectDocumentaryData[] = [
  {
    id: 'aquasentry',
    letter: 'A',
    number: '01',
    category: 'EMBEDDED & EDGE AI',
    domainLabel: 'IoT · Embedded Sensing · Geospatial Analytics',
    title: 'AQUASENTRY',
    subtitle: 'AI-Powered Aquaculture Outbreak Intelligence and Early-Warning Network',
    status: 'Completed',
    hardwareOrNode: 'ESP32 Sensor Node · Firebase · Python ST-DBSCAN · React PWA',
    tags: ['ESP32', 'ST-DBSCAN', 'Firebase', 'React PWA', 'GeoPandas'],
    summary:
      'Integrated aquaculture monitoring and outbreak intelligence platform connecting a farmer PWA, ESP32 water-quality sensing, spatio-temporal outbreak detection, and a fisheries investigator workflow.',
    scene01Subtitle:
      'Connecting pond-side ESP32 water-quality telemetry, multilingual farmer reporting, and spatio-temporal outbreak detection into one early-warning network.',
    scene02Problem:
      'Aquaculture disease outbreaks spread rapidly across neighbouring ponds when abnormal mortality, feeding drops, and water-quality shifts are reported late or remain isolated on paper.',
    scene02Limitations:
      'Fragmented manual reporting, lack of offline-capable multilingual field tools, and no automated spatial-temporal clustering across nearby farms delay veterinary investigation.',
    scene03Objective:
      'Connect farmer field reporting, 60-second ESP32 water-quality sensing, ST-DBSCAN spatio-temporal outbreak detection, and a role-protected investigator console.',
    scene04Pipeline: [
      'ESP32 SENSOR NODE',
      'FIREBASE INGESTION',
      'FARM DATA',
      'OUTBREAK ANALYTICS',
      'PRIORITY CLUSTERS',
      'INVESTIGATOR CONSOLE',
      'FARMER ADVISORIES',
    ],
    scene04Layers: [
      {
        code: 'LAYER 01',
        title: 'Farmer Reporting PWA',
        subtitle: 'React Progressive Web App',
        bullets: [
          'Mortality, feeding-drop, and disease-sign reporting',
          'Photo and voice notes with Telugu input support',
          'IndexedDB offline reporting queue & water-quality trends',
        ],
      },
      {
        code: 'LAYER 02',
        title: 'Water-Quality Monitoring',
        subtitle: 'ESP32 Sensor Node (60s interval)',
        bullets: [
          'pH, DS18B20 temperature, and TDS sensing',
          'Optional turbidity and dissolved oxygen channels',
          'Documented sensor sampling interval: 60 seconds',
        ],
      },
      {
        code: 'LAYER 03',
        title: 'Outbreak Intelligence',
        subtitle: 'Python Analytics Service',
        bullets: [
          'ST-DBSCAN clustering via Scikit-learn, GeoPandas, and Pandas',
          'Haversine spatial distance & temporal adjacency',
          'Per-farm reporting baselines and late-report handling',
        ],
      },
      {
        code: 'LAYER 04',
        title: 'Investigator Workflow',
        subtitle: 'React + Leaflet Officer Console',
        bullets: [
          'Visit assignment, lab-result recording, and case closure',
          'Priority-cluster mapping and CSV case-history export',
          'Telugu advisories to registered farms within 5 km',
        ],
      },
      {
        code: 'LAYER 05',
        title: 'Security & Data Management',
        subtitle: 'Firebase Trust Boundary',
        bullets: [
          'Firebase Authentication with role-based access claims',
          'Firestore, Firebase Storage, and Cloud Functions',
          'Role-checked operations and admin audit logging',
        ],
      },
    ],
    scene05Implementation: [
      'Farmer PWA defaults to a seeded simulation mode so workflows run cleanly without exposing personal farm data; Firebase Emulator / live Firebase mode supports real role-checked operations.',
      'ESP32 firmware samples pH, DS18B20 temperature, and TDS every 60 seconds and posts telemetry to Firebase Cloud Functions.',
      'Python FastAPI analytics service evaluates incoming reports against per-farm baselines and runs ST-DBSCAN across Haversine spatial distances and time windows.',
      'Officers inspect priority clusters on a Leaflet map, assign field visits, log lab outcomes, and dispatch Telugu advisories to farms within 5 km.',
    ],
    scene06Stack: [
      { group: 'Hardware Layer', items: ['ESP32', 'pH Sensor', 'DS18B20 Temp', 'TDS', 'Optional Turbidity / DO'] },
      { group: 'Analytics', items: ['Python', 'FastAPI', 'ST-DBSCAN', 'Scikit-learn', 'GeoPandas', 'Pandas'] },
      { group: 'Frontend & Cloud', items: ['React PWA', 'Leaflet', 'IndexedDB', 'Firebase Auth', 'Firestore', 'Cloud Functions'] },
    ],
    scene07Outcomes: [
      'Repository documents full 5-layer architecture, role-checked Firebase boundary, offline queue, and ST-DBSCAN synthetic evaluation (98% synthetic held-out detection with 0% false alarms in repo test suite).',
      'Deployed live web application and documented Docker Compose + Firebase Emulator test workflows.',
    ],
    scene07Limitations: [
      'Simulated-data default mode: the live PWA defaults to seeded simulation data rather than live connected pond hardware.',
      'Real-world aquaculture field validation and production outbreak prediction accuracy are not claimed beyond the repository’s synthetic evaluation suite.',
    ],
    repo: 'https://github.com/Jegapriyan07/AQUA-sentry-app',
    liveUrl: 'https://aqua-sentry-app.vercel.app/',
  },
  {
    id: 'rag',
    letter: 'B',
    number: '02',
    category: 'AI & SOFTWARE SYSTEMS',
    domainLabel: 'LLM Systems · Semantic Search · NLP',
    title: 'MULTILINGUAL RAG CHATBOT',
    subtitle: 'Multilingual Retrieval-Augmented Generation Chatbot',
    status: 'Completed',
    hardwareOrNode: 'LLMs · Vector Database · Semantic Retrieval · Multilingual NLP',
    tags: ['RAG', 'LLMs', 'Semantic Search', 'Vector DB', 'Multilingual'],
    summary:
      'Developed a multilingual retrieval-augmented generation system for document-based question answering using large language models and semantic search.',
    scene01Subtitle:
      'Delivering context-aware, retrieval-grounded answers across languages by pairing document chunking and vector search with LLM synthesis.',
    scene02Problem:
      'Standalone language models hallucinate domain facts and struggle when users query technical or regional documents across multiple languages.',
    scene02Limitations:
      'Keyword-only search misses semantic intent across phrasing and language boundaries, while ungrounded generation cannot cite source passages.',
    scene03Objective:
      'Build a document-grounded question-answering pipeline combining preprocessing, embedding generation, vector retrieval, and multilingual response generation.',
    scene04Pipeline: [
      'DOCUMENT INGESTION',
      'TEXT PREPROCESSING',
      'CHUNKING',
      'EMBEDDING GENERATION',
      'VECTOR DATABASE',
      'SEMANTIC RETRIEVAL',
      'CONTEXT ASSEMBLY',
      'LLM RESPONSE GENERATION',
    ],
    scene05Implementation: [
      'Ingests source documents and normalizes raw text through structured preprocessing before splitting into semantically coherent chunks.',
      'Generates dense vector embeddings for document chunks and stores them in a vector database for similarity lookup.',
      'Matches incoming user queries via semantic retrieval, assembles top relevant context passages, and prompts an LLM to generate multilingual, grounded responses.',
    ],
    scene06Stack: [
      { group: 'Retrieval Pipeline', items: ['Document Preprocessing', 'Text Chunking', 'Dense Embeddings', 'Vector Database'] },
      { group: 'Generation & Language', items: ['Large Language Models (LLMs)', 'Semantic Search', 'Multilingual Response Generation', 'Python'] },
    ],
    scene07Outcomes: [
      'Implemented end-to-end retrieval-grounded document Q&A supporting multilingual queries and context-aware answers.',
    ],
    scene07Limitations: [
      'Specific benchmark accuracy scores, dataset sizes, and production deployment scale are not claimed as they were not formally benchmarked.',
    ],
  },
  {
    id: 'snn',
    letter: 'C',
    number: '03',
    category: 'EMBEDDED & EDGE AI',
    domainLabel: 'Neuromorphic Computing · FPGA Edge AI',
    title: 'SNN-BASED OBJECT DETECTION',
    subtitle: 'Hardware-Oriented Spiking Neural Network Execution on PolarFire SoC',
    status: 'Ongoing Evaluation',
    hardwareOrNode: 'Microchip PolarFire SoC FPGA Icicle Kit',
    tags: ['PolarFire SoC', 'Spiking Neural Networks', 'FPGA', 'Edge Inference'],
    summary:
      'Developing and evaluating the deployment of a Spiking Neural Network-based object detection model on the Microchip PolarFire SoC FPGA Icicle Kit for resource-constrained edge inference.',
    scene01Subtitle:
      'Bringing event-driven spiking neural computation to low-power FPGA fabric for deterministic, resource-constrained edge object detection.',
    scene02Problem:
      'Conventional frame-based deep neural networks demand dense multiply-accumulate operations and high memory bandwidth that strain embedded power budgets.',
    scene02Limitations:
      'Deploying neural workloads on edge FPGAs requires balancing arithmetic precision, on-chip memory limits, and deterministic latency.',
    scene03Objective:
      'Evaluate and adapt SNN-based object detection workloads for hardware-oriented execution on the Microchip PolarFire SoC FPGA Icicle Kit.',
    scene04Pipeline: [
      'EDGE INPUT',
      'SPIKE ENCODING',
      'EVENT-DRIVEN SNN',
      'POLARFIRE FPGA FABRIC',
      'DETECTION OUTPUT',
    ],
    scene05Implementation: [
      'SNN Fundamentals & Event-Driven Computation: unlike dense continuous-activation CNNs, spiking neurons communicate through sparse binary events over time, cutting redundant switching.',
      'Edge Inference Constraints: evaluates model size, fixed-point representation, and memory footprint against PolarFire SoC fabric budgets.',
      'FPGA Integration Considerations: studies how spiking layers map cleanly to on-chip FPGA memory and RISC-V / FPGA subsystems on the Icicle Kit.',
    ],
    scene06Stack: [
      { group: 'Target Hardware', items: ['Microchip PolarFire SoC Icicle Kit', 'FPGA Fabric'] },
      { group: 'Models & HDL', items: ['Spiking Neural Networks', 'Python', 'Verilog', 'Edge Inference'] },
    ],
    scene07Outcomes: [
      'Active hardware-oriented deployment and evaluation pipeline targeting the Microchip PolarFire SoC Icicle Kit.',
    ],
    scene07Limitations: [
      'Ongoing work: full end-to-end silicon deployment benchmarks on physical board are under evaluation and clearly distinguished from completed stages.',
    ],
    repo: 'https://github.com/ilambharathim/AO-SNN-Traffic-Violation-Monitor',
  },
  {
    id: 'riva',
    letter: 'D',
    number: '04',
    category: 'RTL & VERIFICATION',
    domainLabel: 'RTL Verification · AI-Assisted Debugging',
    title: 'RIVA',
    subtitle: 'RTL Intelligent Verification Assistant',
    status: 'In Development',
    hardwareOrNode: 'SystemVerilog · Linting · Simulation · Waveform Analysis',
    tags: ['SystemVerilog', 'RTL Validation', 'Waveforms', 'Linting'],
    summary:
      'Developing a SystemVerilog verification framework integrating RTL validation, simulation, waveform analysis and linting to correlate RTL behaviour with specifications and assist with debugging.',
    scene01Subtitle:
      'Unifying SystemVerilog static linting, simulation regression, and waveform correlation to shorten hardware debugging loops.',
    scene02Problem:
      'Verifying complex RTL designs requires manually cross-referencing lint warnings, simulation logs, and VCD waveform transitions against written design specifications.',
    scene02Limitations:
      'Disconnected EDA outputs slow down root-cause isolation when subtle protocol, FSM, or bit-width bugs appear.',
    scene03Objective:
      'Build an integrated SystemVerilog verification workflow that correlates RTL behaviour with specifications and assists engineers during debugging.',
    scene04Pipeline: [
      'RTL DESIGN',
      'SPECIFICATION INPUT',
      'RTL VALIDATION',
      'SIMULATION',
      'WAVEFORM ANALYSIS',
      'LINTING',
      'VERIFICATION REPORT',
    ],
    scene05Implementation: [
      'Ingests SystemVerilog RTL sources alongside design specification context.',
      'Runs deterministic RTL validation, linting, and simulation stages to surface structural and functional anomalies.',
      'Builds automated analysis workflows to link waveform evidence and lint findings back to specification intent.',
    ],
    scene06Stack: [
      { group: 'Verification Core', items: ['SystemVerilog', 'RTL Validation', 'Simulation', 'Waveform Analysis', 'Linting'] },
      { group: 'Workflow Automation', items: ['Python', 'Automated Analysis Workflows'] },
    ],
    scene07Outcomes: [
      'Framework architecture and core verification integration actively under development; presented related work at DVCon 2026.',
    ],
    scene07Limitations: [
      'In Development: automated specification-correlation workflows are still being built; unimplemented automation is not claimed as operational.',
    ],
    repo: 'https://github.com/ilambharathim/AI_RTL_ASSISTANT',
  },
  {
    id: 'sram',
    letter: 'E',
    number: '05',
    category: 'VLSI & SEMICONDUCTOR',
    domainLabel: 'Memory Circuits · 22 nm FinFET Layout',
    title: '22 nm 6T FINFET SRAM CELL',
    subtitle: 'Area Scaling & Layout Analysis',
    status: 'Completed',
    hardwareOrNode: '22 nm FinFET · Synopsys Custom Compiler · KLayout · SEMulator3D',
    tags: ['22 nm FinFET', '6T SRAM', 'SEMulator3D', 'KLayout', 'Area Scaling'],
    summary:
      'Designed and analysed a 6T FinFET SRAM cell using semiconductor and VLSI EDA tools to study area scaling and evaluate the impact of design choices on cell dimensions.',
    scene01Subtitle:
      'Investigating how device-level and physical layout decisions shape bitcell area in a 22 nm 6T FinFET SRAM architecture.',
    scene02Problem:
      'Static RAM arrays occupy a substantial share of modern SoC die area, making bitcell footprint a critical driver of chip density and cost.',
    scene02Limitations:
      'Shrinking SRAM cell area involves tight trade-offs across fin pitch, gate spacing, access transistor sizing, and lithographic manufacturability.',
    scene03Objective:
      'Design a 22 nm 6T FinFET SRAM cell and systematically study how layout and device-level parameters affect overall cell dimensions.',
    scene04Pipeline: [
      '6T BITCELL TOPOLOGY',
      'FIN & GATE SIZING',
      'PHYSICAL LAYOUT',
      'DIMENSIONAL ANALYSIS',
      'PROCESS STUDY (SEMulator3D)',
    ],
    scene05Implementation: [
      'Six-Transistor SRAM Structure: two cross-coupled CMOS inverters store the complementary bit state, while two NMOS access transistors connect the storage nodes to the bitlines under wordline control.',
      'Layout Parameters & Cell-Area Considerations: examined how lateral geometry, gate/fin placement, and contact spacing govern X/Y cell dimensions.',
      'Design Trade-offs: evaluated area compaction against structural rules and process-integration feasibility using KLayout and SEMulator3D.',
    ],
    scene06Stack: [
      { group: 'EDA & TCAD Tools', items: ['Synopsys Custom Compiler', 'KLayout', 'Coventor SEMulator3D'] },
      { group: 'Technology & Circuit', items: ['22 nm FinFET', '6T SRAM Bitcell', 'Area Scaling Analysis'] },
    ],
    scene07Outcomes: [
      'Completed layout and area-scaling study analyzing how device-level and physical design parameters govern 6T FinFET bitcell dimensions.',
    ],
    scene07Limitations: [
      'Focused on physical layout scaling and process-integration study; silicon tape-out is outside project scope.',
    ],
    repo: 'https://github.com/ilambharathim/6t-sram-finfet-area-scaling',
  },
  {
    id: 'gesture',
    letter: 'F',
    number: '06',
    category: 'EMBEDDED & EDGE AI',
    domainLabel: 'FPGA · Digital RTL · Assistive Hardware',
    title: 'GESTURE-TO-SPEECH SYSTEM',
    subtitle: 'Offline FPGA Gesture Recognition & Speech Output',
    status: 'Prototype Built',
    hardwareOrNode: 'FPGA · Flex Sensors · Verilog · Finite State Machines',
    tags: ['FPGA', 'Flex Sensors', 'Verilog', 'FSM', 'Offline'],
    summary:
      'Built an FPGA-based offline gesture-to-speech system using flex sensors with real-time signal processing and FSM-based gesture mapping.',
    scene01Subtitle:
      'Translating physical hand gestures directly into spoken output on deterministic FPGA hardware — with zero cloud or network dependency.',
    scene02Problem:
      'Assistive communication tools that depend on smartphones or cloud APIs fail when connectivity is unavailable and introduce network latency.',
    scene02Limitations:
      'Real-time gesture decoding requires reliable debouncing/conditioning of analog flex-sensor signals and deterministic state transitions.',
    scene03Objective:
      'Build a self-contained, offline FPGA hardware system that reads flex sensors, classifies gestures in real time, and drives speech output.',
    scene04Pipeline: [
      'FLEX SENSOR INPUT',
      'SIGNAL PROCESSING',
      'GESTURE CLASSIFICATION',
      'FSM-BASED MAPPING',
      'SPEECH OUTPUT',
    ],
    scene05Implementation: [
      'Captures finger-bend resistance variations from wearable flex sensors as continuous electrical signals.',
      'Performs real-time signal conditioning and threshold-based classification in digital hardware.',
      'Maps recognized gesture states cleanly through a Verilog Finite State Machine (FSM) to trigger offline speech playback.',
    ],
    scene06Stack: [
      { group: 'Hardware & Sensing', items: ['FPGA Board', 'Wearable Flex Sensors', 'Speech Output Module'] },
      { group: 'Digital RTL', items: ['Verilog HDL', 'Finite State Machines (FSM)', 'Real-Time Signal Processing'] },
    ],
    scene07Outcomes: [
      'Built and demonstrated a working offline FPGA-based gesture-to-speech hardware prototype.',
    ],
    scene07Limitations: [
      'Hardware prototype without a public GitHub repository; vocabulary size is bounded by pre-mapped FSM gesture states.',
    ],
  },
];

export interface ExperienceEpisode {
  episode: string;
  org: string;
  unit?: string;
  role: string;
  timeline: string;
  location: string;
  focus: string;
  summary: string;
  contributions: string[];
  relatedSkills: string[];
  relatedProjects: string[];
}

export const experiences: ExperienceEpisode[] = [
  {
    episode: 'EPISODE 01',
    org: 'IIITDM KANCHEEPURAM',
    role: 'Research Intern',
    timeline: 'May 2026 – June 2026',
    location: 'Kancheepuram',
    focus: 'AI Accelerator Architectures for Edge Devices',
    summary:
      'Worked on AI accelerator architectures for edge devices, studying hardware-efficient approaches for deploying machine-learning workloads on resource-constrained platforms.',
    contributions: [
      'Studied hardware-efficient approaches for deploying machine-learning workloads on resource-constrained platforms.',
      'Explored architectural considerations for efficient machine-learning inference at the edge.',
    ],
    relatedSkills: ['Python', 'Spiking Neural Networks', 'Edge Inference', 'Hardware Architecture'],
    relatedProjects: ['SNN-Based Object Detection (PolarFire SoC)'],
  },
  {
    episode: 'EPISODE 02',
    org: 'CHENNAI INSTITUTE OF TECHNOLOGY',
    unit: 'Synopsys Centre of Excellence',
    role: 'Project Intern',
    timeline: 'October 2025 – November 2025',
    location: 'Chennai',
    focus: '180 nm CMOS Capacitance-to-Digital Converter',
    summary:
      'Designed and simulated a 180 nm CMOS Capacitance-to-Digital Converter using Cadence Virtuoso and Spectre.',
    contributions: [
      'Performed transistor-level transient and AC simulations to evaluate analog front-end behaviour.',
      'Investigated device sizing and parasitic effects, achieving a measured 6% reduction in noise under the evaluated configuration.',
    ],
    relatedSkills: ['Cadence Virtuoso', 'Spectre', 'CMOS Design', 'Analog Simulation'],
    relatedProjects: ['Switched-Capacitor Time-Encoded CDC Research'],
  },
  {
    episode: 'EPISODE 03',
    org: 'PHOENIX SOFT TECH',
    role: 'Embedded Systems & MERN Intern',
    timeline: 'May 2025 – June 2025',
    location: 'Madurai',
    focus: 'Microcontroller Interfacing & Full-Stack Workflows',
    summary:
      'Worked on microcontroller-based modules and peripheral interfacing, gaining practical exposure to embedded systems fundamentals.',
    contributions: [
      'Built and tested microcontroller-based modules with peripheral interfacing.',
      'Explored MERN stack concepts and built practice components to understand full-stack workflows.',
    ],
    relatedSkills: ['Arduino', 'ESP32', 'C', 'Embedded Interfacing'],
    relatedProjects: ['AquaSentry (ESP32 Node)', 'Gesture-to-Speech System'],
  },
];

export const researchDirection = {
  status: 'MANUSCRIPT IN PREPARATION (NOT YET PUBLISHED)',
  journal: 'Measurement (Elsevier)',
  title:
    'Provenance-Aware Evidence Reconstruction and Parameter Identifiability in a Switched-Capacitor Time-Encoded CDC',
  summary:
    'Ongoing research combining archived Cadence simulation evidence, analytical charge-balance modelling, and parameter identifiability analysis for switched-capacitor time-encoded capacitance-to-digital converters.',
  concepts: [
    {
      code: '01',
      title: 'Switched-Capacitor CDC Modelling',
      detail:
        'Formulating how sensing capacitance modulates oscillation frequency inside a closed-loop switched-capacitor ring oscillator architecture.',
    },
    {
      code: '02',
      title: 'Charge-Balance Analysis',
      detail:
        'Analytical charge-transfer equations linking bias current, integration capacitance, and periodic switched-capacitor charge packets.',
    },
    {
      code: '03',
      title: 'Archived Cadence Simulation Evidence',
      detail:
        'Reconstructing verifiable circuit behaviour directly from archived Cadence Virtuoso and Spectre transient/noise simulation outputs.',
    },
    {
      code: '04',
      title: 'Parameter Identifiability',
      detail:
        'Determining which physical circuit and parasitic parameters can be uniquely inferred from observable time-encoded outputs.',
    },
    {
      code: '05',
      title: 'Evidence Reconstruction',
      detail:
        'Establishing provenance-aware traceability between simulation artifacts, analytical equations, and extracted circuit parameters.',
    },
  ],
};

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
  usedIn: string[];
}

export const skillArsenal: SkillGroup[] = [
  {
    id: 'programming',
    title: 'PROGRAMMING LANGUAGES',
    subtitle: 'Systems, scripting & hardware description languages',
    items: ['C', 'C++', 'Python', 'Verilog', 'SystemVerilog', 'VHDL'],
    usedIn: ['RIVA (SystemVerilog, Python)', 'AquaSentry (Python)', 'Gesture-to-Speech (Verilog)', 'Problem Solving (C/C++)'],
  },
  {
    id: 'vlsi-eda',
    title: 'VLSI AND EDA',
    subtitle: 'Cadence & Synopsys full-custom, simulation, extraction & verification suites',
    items: [
      'Cadence Virtuoso',
      'Spectre',
      'Assura',
      'Quantus',
      'Xcelium',
      'Synopsys Custom Compiler',
      'HSPICE',
      'ICC/ICC2',
      'StarRC',
      'VCS',
      'Verdi',
    ],
    usedIn: ['180 nm CMOS CDC (Virtuoso, Spectre)', '22 nm 6T FinFET SRAM (Custom Compiler)'],
  },
  {
    id: 'embedded-fpga',
    title: 'EMBEDDED AND FPGA',
    subtitle: 'Microcontroller hardware & programmable logic toolchains',
    items: ['Arduino', 'ESP32', 'Xilinx Vivado Design Suite'],
    usedIn: ['AquaSentry (ESP32 Node)', 'Phoenix Soft Tech Internship', 'FPGA Prototyping'],
  },
  {
    id: 'digital-design',
    title: 'DIGITAL DESIGN',
    subtitle: 'Core RTL architecture, verification & CMOS methodology',
    items: ['RTL Design', 'Functional Verification', 'CMOS Design', 'FSM'],
    usedIn: ['RIVA Verification Assistant', 'Gesture-to-Speech FSM', '180 nm CMOS CDC'],
  },
];

export const codingPlatforms = [
  { platform: 'SKILLRACK', value: '620', label: 'Problems solved' },
  { platform: 'LEETCODE', value: '210', label: 'Problems solved' },
  { platform: 'LEETCODE RATING', value: '1,449', label: 'Contest rating' },
];

export const verifiedAchievements = [
  {
    code: 'MILESTONE 01',
    title: 'DVCon 2026',
    subtitle: 'Design & Verification Conference',
    detail:
      'Contributing to a project involving AI-assisted hardware verification and intelligent design analysis.',
  },
  {
    code: 'MILESTONE 02',
    title: 'Central India Hackathon',
    subtitle: 'Top 7 among 100+ teams',
    detail:
      'Developed an SDG-3-aligned solution focused on air-quality monitoring and automated response mechanisms.',
  },
];

export const educationRecord = {
  institution: 'Chennai Institute of Technology',
  degree: 'B.E. Electronics and Communication Engineering',
  duration: '2024–2028',
  cgpa: '8.34',
  location: 'Chennai, India',
};

export const verifiedCertifications = [
  { title: 'VLSI for Beginners', issuer: 'VLSI Coursework' },
  { title: 'VLSI Design', issuer: 'Internshala' },
  { title: 'System Design through Verilog', issuer: 'NPTEL, IIT Guwahati', score: '73%' },
  { title: 'Verilog HDL', issuer: 'Udemy' },
  { title: 'Introduction to IoT', issuer: 'Cisco' },
  { title: 'Industrial IoT', issuer: 'Cisco', score: '74%' },
  { title: 'Sensors and Actuators', issuer: 'NPTEL', score: '64%' },
];
