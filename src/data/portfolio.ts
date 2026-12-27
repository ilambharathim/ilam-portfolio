export const me = {
  name: 'Ilam Bharathi M',
  shortName: 'ILAM BHARATHI',
  initials: 'IB',
  tagline: 'Engineering beyond silicon.',
  roleLine: 'Pre-final-year B.E. ECE Student · VLSI, Analog CMOS, RTL Verification & Embedded Systems',
  availability: 'Seeking internships in VLSI Design, RTL Verification, Analog/Mixed-Signal & Embedded Systems',
  location: 'Chennai, Tamil Nadu, India',
  email: 'ilambharathim.ece2024@citchennai.net',
  phone: '+919360239718',
  phoneDisplay: '+91 93602 39718',
  linkedin: 'https://www.linkedin.com/in/ilam-bharathi/',
  github: 'https://github.com/ilambharathim',
  resume: './assets/Ilambharathi_Resume.pdf',
  resumeFilename: 'Ilambharathi_Resume.pdf',
};

const g = `${me.github}/`;

export type ProjectCategory = 'VLSI & Analog' | 'RTL & Verification' | 'Edge AI & FPGA';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  name: string;
  category: ProjectCategory;
  domain: string;
  headlineMetric: string;
  stack: string;
  tags: string[];
  status?: string;
  repo?: string;
  repoNote?: string;
  summary: string;
  problem: string;
  goal: string;
  arch: string;
  archSteps: string[];
  method: string;
  result: string;
  metrics: ProjectMetric[];
}

export const quickStats = [
  { label: 'B.E. ECE CGPA', value: '8.34', sub: 'CIT Chennai · 2024–2028' },
  { label: 'Internships', value: '3', sub: 'IIITDM, Synopsys CoE, Phoenix' },
  { label: 'Hardware Projects', value: '6', sub: 'VLSI, Analog, RTL & FPGA' },
  { label: 'Coding Problems', value: '1,035+', sub: 'Skillrack 800+ · LeetCode 235+' },
];

export const projects: Project[] = [
  {
    id: 'snn-traffic-monitor',
    name: 'SNN Traffic Violation Monitoring',
    category: 'Edge AI & FPGA',
    domain: 'Edge AI · Neuromorphic Computing · FPGA',
    headlineMetric: '0 DSPs · 18.08 µs RTL latency',
    stack: 'Microchip PolarFire SoC (MPFS250T), Verilog HDL, PyTorch, YOLOv8n',
    tags: ['PolarFire SoC', 'Verilog HDL', 'Q4.4 SNN', 'TTFS Encoding'],
    repo: `${g}AO-SNN-Traffic-Violation-Monitor`,
    summary:
      'Hybrid YOLOv8n + quantized Q4.4 Leaky Integrate-and-Fire (LIF) spiking neural network accelerator in synthesizable Verilog targeting Microchip PolarFire SoC.',
    problem:
      'Running real-time traffic violation detection on HD frames at the edge incurs high memory bandwidth, heavy DSP usage, and non-deterministic latency on constrained platforms.',
    goal:
      'Design a deterministic, zero-DSP neuromorphic inference accelerator mapped to on-chip FPGA memory for resource-constrained edge deployment.',
    arch:
      'YOLOv8n candidate extraction → ROI preprocessing (CLAHE + DoG) → Time-To-First-Spike (TTFS) encoding → Verilog LIF SNN accelerator (Q4.4 weights, Q8.8 membrane accumulators) → violation GPIO alarm.',
    archSteps: ['YOLOv8n ROI', 'CLAHE + DoG', 'TTFS Encoding', 'Verilog LIF Core', 'GPIO Alarm'],
    method:
      'Replaced multiplications with event-driven spike additions and shift-add leak dynamics (α = 0.75 = (V >> 1) + (V >> 2)). Mapped synaptic weights entirely into on-chip LSRAM.',
    result:
      'Cycle-accurate RTL simulation achieves 1,808 cycles (18.08 µs @ 100 MHz), 0/784 DSP blocks, 173/252 LSRAM blocks (68.7%), 17/17 verification tests passing, and 8/8 bit-accurate PyTorch-vs-RTL agreement (per repository documentation).',
    metrics: [
      { label: 'RTL Latency', value: '1,808 cyc (18.08 µs)' },
      { label: 'DSP Blocks', value: '0 / 784 (0%)' },
      { label: 'LSRAM Usage', value: '173 / 252 (68.7%)' },
      { label: 'PyTorch vs RTL', value: '8 / 8 bit-accurate' },
    ],
  },
  {
    id: 'cmos-cdc',
    name: 'Capacitance-to-Digital Converter (CDC)',
    category: 'VLSI & Analog',
    domain: 'Analog & Mixed-Signal VLSI · 180 nm CMOS',
    headlineMetric: '1.7–2.9 aF RMS · ~50 dB SNDR',
    stack: '180 nm CMOS, Cadence Virtuoso, Spectre',
    tags: ['180 nm CMOS', 'Cadence Virtuoso', 'Spectre', 'Switched-Capacitor'],
    repo: `${g}cdc-mems-microphone-readout`,
    summary:
      'Closed-loop, time-encoded switched-capacitor CDC analog front-end in 180 nm CMOS for bias-free MEMS microphone and microfluidic IDE sensor readout.',
    problem:
      'Conventional MEMS microphone readouts rely on high-voltage charge pumps (10–20 V) and giga-ohm biasing nodes that degrade CMOS scalability and noise performance.',
    goal:
      'Eliminate high-voltage biasing by embedding the sensing capacitor inside a switched-capacitor feedback loop around a ring oscillator, while lowering readout noise.',
    arch:
      'Bandgap Reference → 39 µA current source → integration capacitor & OTA → ring oscillator → Schmitt trigger → SC feedback network with C_sensor (2.575 pF) → ÷2 divider → F2D digital code.',
    archSteps: ['BGR & I_BIAS', 'OTA + C_A', 'Ring Oscillator', 'SC Feedback', '÷2 & F2D'],
    method:
      'Transistor-level schematic capture, device sizing, transient and AC noise analysis (300 Hz–6.8 kHz), and parasitic optimization in Cadence Virtuoso and Spectre.',
    result:
      'Cadence Spectre simulation reports 6% noise reduction (from sizing/parasitic optimization during Synopsys CoE internship), 1.7–2.9 aF RMS capacitance noise, ~50 dB peak SNDR, 0.025 mm² active area, and 1,343 µW power at 16.6 MHz. Note: simulation results — not fabricated silicon.',
    metrics: [
      { label: 'Process / Area', value: '180 nm · 0.025 mm²' },
      { label: 'Cap. Noise (RMS)', value: '1.7 – 2.9 aF' },
      { label: 'Peak SNDR', value: '~50 dB (sim)' },
      { label: 'Power / I_BIAS', value: '1,343 µW · 39 µA' },
    ],
  },
  {
    id: 'cmos-pll',
    name: 'CMOS Integer-N PLL (~5 GHz)',
    category: 'VLSI & Analog',
    domain: 'Analog & Mixed-Signal IC · 90 nm CMOS',
    headlineMetric: '~4.81 GHz · ÷48 TSPC',
    stack: '90 nm CMOS (GPDK090), Cadence Virtuoso, Spectre',
    tags: ['90 nm CMOS', 'GPDK090', 'TSPC Divider', 'Ring VCO'],
    repo: `${g}pll-5ghz-cmos-integer-n`,
    summary:
      'Transistor-level integer-N phase-locked loop in 90 nm CMOS (GPDK090) targeting ~5 GHz output from a 100 MHz reference using a ÷48 TSPC feedback divider.',
    problem:
      'Co-designing a GHz-range integer-N PLL in nanometer CMOS requires minimizing PFD dead zone, keeping the ring VCO tuning linear, stabilizing loop dynamics, and dividing GHz clocks reliably.',
    goal:
      'Design and verify each PLL sub-block at the transistor level and demonstrate closed-loop transient locking in Cadence Spectre.',
    arch:
      'PFD (2× NOR DFF + AND reset) → charge pump (Icp = 100 µA) → 2nd-order passive RC loop filter (R = 57.45 kΩ, C1 = 164 pF, C2 = 116 fF) → 5-stage current-starved ring VCO (26 transistors) → ÷48 divider (6× TSPC DFF + AND chain).',
    archSteps: ['PFD (100 MHz)', 'Charge Pump', 'Passive LPF', '5-Stage Ring VCO', '÷48 TSPC Divider'],
    method:
      'Individual block characterization and closed-loop transient/parametric Spectre simulations across locking behaviour, phase noise, and stability.',
    result:
      'VCO tunes across ~4.795–4.849 GHz (~4.814 GHz output) against a 100 MHz reference via ÷48 feedback. Verified block-by-block and in closed-loop simulation.',
    metrics: [
      { label: 'Process Node', value: '90 nm (GPDK090)' },
      { label: 'VCO Range', value: '4.795 – 4.849 GHz' },
      { label: 'Ref / Feedback', value: '100 MHz · ÷48 TSPC' },
      { label: 'Charge Pump', value: 'Icp = 100 µA' },
    ],
  },
  {
    id: 'finfet-sram',
    name: '6T FinFET SRAM Cell Area Scaling',
    category: 'VLSI & Analog',
    domain: 'Memory Circuits · 22 nm FinFET Layout',
    headlineMetric: '−18.00% cell area',
    stack: 'Synopsys Custom Compiler, KLayout, Coventor SEMulator3D',
    tags: ['22 nm FinFET', '6T SRAM', 'KLayout', 'SEMulator3D'],
    repo: `${g}6t-sram-finfet-area-scaling`,
    summary:
      'Coordinated lateral geometric compaction of a 22 nm 6T FinFET SRAM bitcell reducing footprint by 18.00% while preserving structural counts and virtual fabrication feasibility.',
    problem:
      'SRAM arrays dominate die area in modern SoCs; shrinking bitcell footprint lowers cost only if 6T topology, structural element counts, and 22 nm lithographic rules remain intact.',
    goal:
      'Establish a baseline GDS layout, target 15–20% area reduction via lateral compaction, and verify geometry and process integration.',
    arch:
      '6T SRAM topology (2 pull-up PMOS, 2 pull-down NMOS, 2 access NMOS) across layers up to M2 with 22 nm lithography constraints.',
    archSteps: ['Baseline GDS', 'Lateral Compaction', 'KLayout Check', 'SEMulator3D Fab'],
    method:
      'Iterative GDS layout compaction followed by dimensional verification in KLayout and virtual fabrication feasibility checking in Coventor SEMulator3D.',
    result:
      'Reduced cell width from 1,368.0 nm to 1,121.76 nm (−18.00%) while preserving height at 584.0 nm — shrinking cell area from 798,912 nm² (0.799 µm²) to 655,107.84 nm² (0.655 µm²), keeping all 18 FIN, 36 GATE, and 36 ACTIVE shapes intact.',
    metrics: [
      { label: 'Area Change', value: '−18.00% (0.655 µm²)' },
      { label: 'Width (X)', value: '1368 → 1121.76 nm' },
      { label: 'Height (Y)', value: '584 nm (preserved)' },
      { label: 'Shapes Intact', value: '18 FIN · 36 GATE' },
    ],
  },
  {
    id: 'riva-rtl',
    name: 'RIVA — RTL Intelligent Verification Assistant',
    category: 'RTL & Verification',
    domain: 'AI-Assisted Hardware Verification · IEEE 1800 SV',
    headlineMetric: 'In development · SV AST + Sim',
    stack: 'SystemVerilog, Python, FastAPI, React 19, TypeScript, QuestaSim / Vivado / Icarus',
    tags: ['SystemVerilog', 'Python / FastAPI', 'VCD Analysis', 'Linting'],
    status: 'In development',
    repo: `${g}AI_RTL_ASSISTANT`,
    summary:
      'SystemVerilog verification cockpit combining deterministic AST static/semantic linting, waveform analysis, specification correlation, and simulation-in-the-loop repair.',
    problem:
      'RTL debugging and verification consume a large share of digital design cycles, often requiring manual VCD waveform inspection to trace defects back to specifications.',
    goal:
      'Build a grounded AI-assisted verification workflow where deterministic AST diagnostics constrain automated suggestions and simulators validate every iteration.',
    arch:
      'Verilog/SystemVerilog input → IEEE 1800 AST static/semantic analyzer → grounded AI repair engine (Kiwi Assistant) → simulation-in-the-loop regression (QuestaSim / Vivado / Icarus Verilog) → React 19 + Monaco + VCD waveform UI.',
    archSteps: ['SV Input', 'AST Linting', 'Grounded AI Fix', 'Sim Regression', 'VCD Cockpit'],
    method:
      'Combines deterministic linting (latch inference, width mismatch, incomplete FSMs, driver conflicts) with simulation logs and waveform context.',
    result:
      'Active development — no formal benchmark numbers claimed yet. Repository contains the full verification workflow architecture and interactive UI.',
    metrics: [
      { label: 'Standard', value: 'IEEE 1800 SV' },
      { label: 'Backend', value: 'Python · FastAPI' },
      { label: 'Simulators', value: 'Questa · Vivado · IVerilog' },
      { label: 'Status', value: 'In development' },
    ],
  },
  {
    id: 'gesture-to-speech',
    name: 'Offline Gesture-to-Speech System',
    category: 'Edge AI & FPGA',
    domain: 'FPGA · Embedded · Digital Design',
    headlineMetric: 'Offline FPGA + FSM prototype',
    stack: 'FPGA, Verilog HDL, FSM, Flex Sensors',
    tags: ['FPGA', 'Verilog HDL', 'FSM Design', 'Flex Sensors'],
    repoNote: 'Hardware prototype — no public repository linked',
    summary:
      'Standalone, network-independent assistive system that captures hand gestures via flex sensors and maps them to speech output using a Verilog FSM on an FPGA.',
    problem:
      'Assistive gesture-to-speech tools should operate reliably with low latency and zero dependence on cloud connectivity or external networks.',
    goal:
      'Implement deterministic, offline gesture recognition and speech output directly on FPGA hardware.',
    arch:
      'Flex sensor inputs → real-time signal conditioning → Verilog finite-state machine (FSM) gesture decoder → offline speech output stage.',
    archSteps: ['Flex Sensors', 'Signal Conditioning', 'Verilog FSM', 'Speech Output'],
    method:
      'Digital RTL design in Verilog structured around deterministic finite-state machines for real-time gesture mapping.',
    result:
      'Built and demonstrated offline FPGA-based prototype.',
    metrics: [
      { label: 'Execution', value: '100% Offline' },
      { label: 'Control Logic', value: 'Verilog FSM' },
      { label: 'Input Sensing', value: 'Flex Sensors' },
      { label: 'Platform', value: 'FPGA Hardware' },
    ],
  },
];

export interface ExperienceItem {
  role: string;
  org: string;
  period: string;
  focus: string;
  highlights: string[];
}

export const experience: ExperienceItem[] = [
  {
    role: 'Research Intern',
    org: 'IIITDM Kancheepuram',
    period: 'May – June 2026',
    focus: 'Edge AI Accelerators',
    highlights: [
      'Explored hardware-efficient AI accelerator architectures for resource-constrained edge devices.',
      'Evaluated efficient edge inference architectures for deploying machine-learning workloads under strict compute and memory budgets.',
    ],
  },
  {
    role: 'Project Intern',
    org: 'Synopsys Centre of Excellence, CIT',
    period: 'October – November 2025',
    focus: 'Analog / Mixed-Signal VLSI',
    highlights: [
      'Designed and simulated a 180 nm CMOS Capacitance-to-Digital Converter (CDC) using Cadence Virtuoso and Spectre.',
      'Performed transistor-level transient and AC simulations, optimizing device sizing and parasitic effects to achieve a 6% noise reduction (in simulation).',
    ],
  },
  {
    role: 'Embedded Systems & MERN Intern',
    org: 'Phoenix Soft Tech',
    period: 'May – June 2025',
    focus: 'Embedded & Full-Stack',
    highlights: [
      'Worked on microcontroller-based modules and peripheral interfacing, strengthening embedded systems fundamentals.',
      'Gained practical exposure to MERN stack development alongside hardware interfacing workflows.',
    ],
  },
];

export interface SkillGroup {
  category: string;
  items: string[];
  usedIn: string;
}

export const skills: SkillGroup[] = [
  {
    category: 'VLSI & EDA Tools',
    items: [
      'Cadence Virtuoso',
      'Spectre',
      'Assura',
      'Quantus',
      'Synopsys Custom Compiler',
      'HSPICE',
      'ICC / ICC2',
      'StarRC',
      'VCS',
      'Verdi',
      'Xcelium',
      'KLayout',
      'SEMulator3D',
    ],
    usedIn: 'CDC & PLL (Virtuoso, Spectre), 22 nm FinFET SRAM (Custom Compiler, KLayout, SEMulator3D)',
  },
  {
    category: 'HDL & Digital Design',
    items: [
      'Verilog',
      'SystemVerilog',
      'RTL Design',
      'Functional Verification',
      'CMOS Design',
      'Finite State Machines (FSM)',
    ],
    usedIn: 'RIVA (SystemVerilog), SNN LIF Core & Gesture-to-Speech (Verilog, FSM)',
  },
  {
    category: 'Embedded & FPGA',
    items: [
      'Microchip PolarFire SoC',
      'Xilinx Vivado',
      'Arduino',
      'ESP32',
      'Microcontroller Interfacing',
    ],
    usedIn: 'SNN Traffic Monitor (PolarFire SoC), Phoenix Soft Tech internship (interfacing)',
  },
  {
    category: 'Programming & AI',
    items: [
      'C',
      'C++',
      'Python',
      'PyTorch',
      'Machine Learning',
      'Spiking Neural Networks',
      'AI-Assisted Verification',
    ],
    usedIn: 'SNN Traffic Monitor (PyTorch, Q4.4 SNN), RIVA (Python, AST analysis)',
  },
];

export const problemSolving = [
  { platform: 'Skillrack', value: '800+', detail: 'Problems solved' },
  { platform: 'LeetCode', value: '235+', detail: 'Contest rating: 1,449' },
];

export const achievements = [
  { title: 'ZECKATHON 2026', badge: 'Top 10', detail: 'Secured a Top 10 position.' },
  {
    title: 'Central India Hackathon',
    badge: 'Top 7 / 100+ Teams',
    detail: 'Developed an SDG-3 aligned air-quality monitoring solution.',
  },
  { title: 'HackWithAditya', badge: 'Finalist', detail: 'Selected among competition finalists.' },
  { title: 'Atomberg 2026', badge: 'Finalist', detail: 'Selected among competition finalists.' },
  {
    title: 'DVCon 2026',
    badge: 'Contributor',
    detail: 'Contributed to AI-assisted hardware verification and intelligent design analysis.',
  },
];

export const education = [
  {
    institution: 'Chennai Institute of Technology, Chennai',
    degree: 'B.E. Electronics and Communication Engineering',
    period: '2024 – 2028',
    score: 'CGPA: 8.34',
  },
  {
    institution: 'Mahatma Montessori Higher Secondary School, Alagarkoil',
    degree: 'Higher Secondary (HSC) & Secondary (SSLC)',
    period: '2021 – 2023',
    score: 'HSC: 93% (2023) · SSLC: 95.5% (2021)',
  },
];

export interface Certification {
  title: string;
  issuer: string;
  score?: string;
}

export const certs: Certification[] = [
  { title: 'VLSI for Beginners', issuer: 'VLSI Program' },
  { title: 'VLSI Design', issuer: 'Internshala' },
  { title: 'System Design through Verilog', issuer: 'NPTEL', score: '73%' },
  { title: 'Verilog HDL', issuer: 'Udemy' },
  { title: 'Introduction to IoT', issuer: 'Cisco' },
  { title: 'Industrial IoT', issuer: 'Cisco', score: '74%' },
  { title: 'Sensors and Actuators', issuer: 'NPTEL', score: '64%' },
  { title: 'Generative AI for Computer Vision', issuer: 'Certification', score: '95%' },
];
