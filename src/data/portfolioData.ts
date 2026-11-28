export type ProjectCategory = 'all' | 'iot' | 'automation' | 'pcb';

export interface NavSectionPreview {
  id: string;
  index: string;
  label: string;
  headline: string;
  summary: string;
  highlight: string;
}

export interface ExpertisePillar {
  index: string;
  title: string;
  description: string;
  tools: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  category: Exclude<ProjectCategory, 'all'>;
  disciplineLabel: string;
  year: string;
  title: string;
  subtitle: string;
  context: string;
  summary: string;
  architecture: string[];
  specs: { label: string; value: string }[];
  stack: string[];
  imageUrl?: string;
  imageAlt?: string;
  imageClassName?: string;
  schematicType: 'dispenser' | 'fsk' | 'conveyor' | 'cafe' | 'plc' | 'scada';
  featured?: boolean;
}

export interface TimelineEntry {
  period: string;
  title: string;
  organization: string;
  detail: string;
}

export interface BusinessSector {
  index: string;
  title: string;
  focus: string;
  description: string;
  featured?: boolean;
}

export interface CertificationItem {
  code: string;
  title: string;
  issuer: string;
  year: string;
  category: string;
  summary: string;
}

export interface SocialProfileItem {
  id: 'instagram' | 'youtube' | 'facebook' | 'whatsapp' | 'github' | 'linkedin';
  name: string;
  handle: string;
  href: string;
}

export const PORTFOLIO_ASSETS = {
  portrait: '/assets/aistudio/nirmal-portrait_562b4a7d.jpg',
  heroPortraitCutout: '/assets/aistudio/Untitled_design__11__9a9483f6.png',
  medicineShowcase: '/assets/aistudio/medicine-project-showcase_d8c92acb.png',
  plcConveyorProof: '/assets/aistudio/Untitled_Design__12__f38e6d26.png',
  fskModemProof: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_23.18.06_063e3470.jpeg',
  cvPdf: '/assets/aistudio/Nirmal-Rathnayaka-CV_6526f3ed.pdf',
};

export const PROFILE = {
  name: 'Nirmal Rathnayaka',
  fullName: 'Nirmal Priyanjana Rathnayaka',
  location: 'Homagama, Sri Lanka',
  availability: 'Seeking Industrial Automation & Engineering Internship',
  headline: 'Engineering ideas into real solutions.',
  lead:
    'Third-year BET (Hons) undergraduate in Instrumentation and Automation Technology at the University of Colombo, embedded systems builder, and Director at Nimata Holdings.',
  email: 'nirmalrathnayakaofficial@gmail.com',
  phone: '+94 76 167 2735',
  phoneHref: 'tel:+94761672735',
  whatsappHref:
    'https://wa.me/94761672735?text=Hi%20Nirmal%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect.',
  linkedin: 'https://www.linkedin.com/in/nirmal-rathnayaka-507817297/',
  github: 'https://github.com/Nirmal-RMNP',
  instagram: 'https://www.instagram.com/nirmal.rathnayaka_/?hl=en',
  facebook: 'https://www.facebook.com/nirmal.rathnayaka.110341',
  youtube: 'https://www.youtube.com/@NexusGamer4K',
  cafeMap: 'https://www.google.com/maps/search/?api=1&query=The%20Cafe%20Nuwara%20Eliya',
};

export const SOCIAL_PROFILES: SocialProfileItem[] = [
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@nirmal.rathnayaka_',
    href: PROFILE.instagram,
  },
  {
    id: 'youtube',
    name: 'YouTube',
    handle: '@NexusGamer4K',
    href: PROFILE.youtube,
  },
  {
    id: 'facebook',
    name: 'Facebook',
    handle: 'nirmal.rathnayaka',
    href: PROFILE.facebook,
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    handle: '+94 76 167 2735',
    href: PROFILE.whatsappHref,
  },
  {
    id: 'github',
    name: 'GitHub',
    handle: 'Nirmal-RMNP',
    href: PROFILE.github,
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: 'Nirmal Rathnayaka',
    href: PROFILE.linkedin,
  },
];

export interface KeyMetricItem {
  label: string;
  countTo: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  value: string;
  detail: string;
}

export const KEY_METRICS: KeyMetricItem[] = [
  {
    label: 'Degree Program',
    countTo: 3,
    suffix: 'rd Yr',
    value: 'BET (Hons) 2024–2028',
    detail: 'Instrumentation & Automation · UoC',
  },
  {
    label: 'Engineering Stack',
    countTo: 23,
    suffix: '+',
    value: 'PLC, Embedded & CAD',
    detail: 'Hardware, firmware & SLIR PLC certified',
  },
  {
    label: 'Venture Leadership',
    countTo: 4,
    suffix: ' Sectors',
    value: 'Director · Nimata Holdings',
    detail: 'Operations & multi-sector growth',
  },
  {
    label: 'Technical Builds',
    countTo: 6,
    suffix: '+',
    value: 'Automation, IoT & PCB',
    detail: 'Hardware-to-software integration',
  },
];

export const NAV_SECTIONS: NavSectionPreview[] = [
  {
    id: 'about',
    index: '01',
    label: 'About',
    headline: 'Curiosity drives me. Engineering gives it direction.',
    summary:
      'Undergraduate engineer bridging industrial control, microcontrollers, PCB design, and practical user interfaces.',
    highlight: 'University of Colombo · Sinhala & English',
  },
  {
    id: 'expertise',
    index: '02',
    label: 'Expertise',
    headline: 'A multidisciplinary toolkit across hardware and code.',
    summary:
      'From PLC ladder logic and SCADA concepts to ESP32 firmware, Verilog HDL, SolidWorks, and React Native.',
    highlight: '4 Core Engineering Pillars',
  },
  {
    id: 'projects',
    index: '03',
    label: 'Selected Work',
    headline: 'Connected hardware, PCB modems, and PLC control.',
    summary:
      'Six engineering projects spanning automated healthcare dispensing, NE555 FSK signal transmission, and industrial logic.',
    highlight: 'Interactive Technical Case Studies',
  },
  {
    id: 'journey',
    index: '04',
    label: 'Journey',
    headline: 'Academic rigor paired with hands-on leadership.',
    summary:
      'Degree training at Colombo, SLIR PLC certification, Director at Nimata Holdings, and university media leadership.',
    highlight: 'Education · Experience · Athletics',
  },
  {
    id: 'ventures',
    index: '05',
    label: 'Ventures',
    headline: 'Directing operations across diverse commercial sectors.',
    summary:
      'Leading daily strategy and customer experience across hospitality, hardware retail, construction, and printing.',
    highlight: 'Nimata Holdings (Pvt) Ltd.',
  },
  {
    id: 'contact',
    index: '06',
    label: 'Contact',
    headline: 'Open to engineering internships and collaborations.',
    summary:
      'Direct email, phone, WhatsApp inquiry dispatch, GitHub repositories, and downloadable CV PDF.',
    highlight: 'Homagama, Sri Lanka · Immediate Reply',
  },
];

export const EXPERTISE_PILLARS: ExpertisePillar[] = [
  {
    index: '01',
    title: 'Automation & Control',
    description:
      'Designing, wiring, and troubleshooting sequential industrial processes, actuators, and monitoring architectures.',
    tools: ['PLC Ladder Logic', 'SCADA / HMI', 'Instrumentation', 'Sensors & Actuators', 'Control Systems'],
  },
  {
    index: '02',
    title: 'Embedded & Hardware',
    description:
      'Building custom microcontroller nodes, digital transmission circuits, and routed multi-layer PCBs.',
    tools: ['ESP32', 'AVR', 'Arduino', 'PCB Design & Routing', 'NE555 / Analog Circuits', 'Verilog HDL (Quartus II)'],
  },
  {
    index: '03',
    title: 'Software & CAD',
    description:
      'Writing embedded firmware, desktop utilities, mobile companion apps, and 2D/3D mechanical enclosures.',
    tools: ['C / C++ / C#', 'Java', 'React Native', 'AutoCAD 2D', 'SolidWorks 3D', 'Octave', 'Figma'],
  },
  {
    index: '04',
    title: 'Engineering Practice',
    description:
      'Translating schematic concepts into testable prototypes through systematic debugging and cross-team leadership.',
    tools: ['System Integration', 'Hardware Prototyping', 'Simulation', 'Troubleshooting', 'Technical Documentation'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'smart-medicine-dispenser',
    index: '01',
    category: 'iot',
    disciplineLabel: 'Embedded & IoT',
    year: '2025',
    title: 'IoT Smart Medicine Reminder & Automated Dispensing System',
    subtitle: '30-compartment mechanical carousel with ESP32, RTC scheduling, Firebase sync, and mobile app.',
    context: 'University of Colombo · IA 2109 Design Project · Group 23',
    summary:
      'A connected healthcare device integrating embedded stepper control, a precision 30-compartment rotary dispenser, real-time cloud synchronization, and a cross-platform mobile companion app to enforce accurate medication schedules.',
    architecture: [
      'Engineered closed-schedule dispensing using an ESP32 microcontroller paired with a dedicated Real-Time Clock (RTC) module for reliable offline timekeeping.',
      'Drove high-torque rotary compartment indexing via an A4988 stepper motor driver with calibrated angular positioning.',
      'Integrated Firebase real-time database telemetry to synchronize dose schedules, missed-dose alerts, and refill levels with a React Native mobile application.',
      'Designed compartment gating and audible/visual reminders for morning, mid-day, and night intervals across a multi-day rotary drum.',
    ],
    specs: [
      { label: 'Controller', value: 'ESP32 Dual-Core MCU' },
      { label: 'Motion Drive', value: 'A4988 Stepper + Carousel' },
      { label: 'Capacity', value: '30 Compartments' },
      { label: 'Client App', value: 'React Native + Firebase' },
    ],
    stack: ['ESP32', 'RTC + A4988', 'Firebase', 'React Native', 'Sensor Modules', 'Embedded C++'],
    imageUrl: PORTFOLIO_ASSETS.medicineShowcase,
    imageAlt: 'IoT Smart Medicine Reminder and Automated Dispensing System physical hardware prototype',
    schematicType: 'dispenser',
    featured: true,
  },
  {
    id: 'fsk-modem-pcb',
    index: '02',
    category: 'pcb',
    disciplineLabel: 'PCB Design',
    year: '2025',
    title: 'Frequency Shift Keying (FSK) Modem for Digital Signal Transmission',
    subtitle: 'Custom-routed PCB implementing analog modulation and demodulation circuitry using NE555 timer ICs.',
    context: 'Academic Electronics & Signal Transmission Project',
    summary:
      'Designed and fabricated a dedicated Frequency Shift Keying modem PCB converting binary digital bitstreams into distinct carrier frequencies and recovering clean logic levels at the receiver stage.',
    architecture: [
      'Configured NE555 timer stages for stable dual-frequency carrier generation keyed directly by incoming digital data pulses.',
      'Built receiver-side frequency discrimination and comparator conditioning circuitry to reconstruct crisp binary output under noise.',
      'Laid out single/double-sided copper traces with clean ground planes, decoupling placement, and test headers for oscilloscope verification.',
    ],
    specs: [
      { label: 'Core IC', value: 'NE555 Precision Timer' },
      { label: 'Modulation', value: 'Binary FSK (Mark / Space)' },
      { label: 'Deliverable', value: 'Custom Routed PCB' },
      { label: 'Verification', value: 'Oscilloscope Signal Trace' },
    ],
    stack: ['NE555 Timer IC', 'FSK Modulation', 'Demodulation', 'PCB Routing', 'Circuit Design'],
    imageUrl: PORTFOLIO_ASSETS.fskModemProof,
    imageAlt: 'Custom-fabricated NE555 FSK Modem PCB bench-tested with digital multimeter',
    imageClassName: 'object-cover object-[center_58%]',
    schematicType: 'fsk',
  },
  {
    id: 'conveyor-elevator-plc',
    index: '03',
    category: 'automation',
    disciplineLabel: 'PLC & SCADA',
    year: '2026',
    title: 'Conveyor & Elevator Control System',
    subtitle: 'Sequential ladder logic automation utilizing industrial timers, counters, and interlock sensors.',
    context: 'Industrial Automation & Control Engineering',
    summary:
      'Programmed and simulated deterministic PLC control architectures for automated material-handling conveyors and multi-floor elevator dispatching with fail-safe sensor interlocks.',
    architecture: [
      'Authored structured Ladder Logic routines combining on-delay/off-delay timers, up/down counters, and latched state flags.',
      'Implemented optical/limit sensor feedback loops to prevent conveyor jams, enforce floor-stop accuracy, and manage emergency stop states.',
      'Validated edge-case fault scenarios and cycle timing through full PLC software simulation prior to deployment.',
    ],
    specs: [
      { label: 'Language', value: 'IEC Ladder Logic' },
      { label: 'Subsystems', value: 'Conveyor + Multi-Floor Lift' },
      { label: 'Logic Elements', value: 'Timers · Counters · Interlocks' },
      { label: 'Safety', value: 'Limit & E-Stop Handling' },
    ],
    stack: ['PLC Programming', 'Ladder Logic', 'Industrial Automation', 'Control Systems', 'Sensor Logic'],
    imageUrl: PORTFOLIO_ASSETS.plcConveyorProof,
    imageAlt: 'Industrial PLC conveyor control station with pneumatic valve manifold, sensors, and gantry actuator',
    imageClassName: 'object-cover object-center scale-[1.24]',
    schematicType: 'conveyor',
  },
  {
    id: 'smart-cafe-monitoring',
    index: '04',
    category: 'iot',
    disciplineLabel: 'Embedded & IoT',
    year: 'Ongoing',
    title: 'Smart Cafe Environment Monitoring System',
    subtitle: 'Real-time ESP32 telemetry network tracking ambient hospitality conditions at The Cafe.',
    context: 'Applied IoT Deployment · Hospitality Operations',
    summary:
      'Developing a wireless ESP32 sensor node network to continuously capture, transmit, and visualize temperature, humidity, and air-quality metrics for smart cafe environment management.',
    architecture: [
      'Deploying low-footprint ESP32 wireless nodes paired with calibrated environmental sensor modules across customer and kitchen zones.',
      'Streaming structured real-time readings over Wi-Fi for live trend visualization and threshold alerts.',
      'Bridging academic IoT engineering directly into real commercial hospitality operations.',
    ],
    specs: [
      { label: 'Node Hardware', value: 'ESP32 Wi-Fi MCU' },
      { label: 'Telemetry', value: 'Ambient Temp & Humidity' },
      { label: 'Transport', value: 'Wireless Real-Time Sync' },
      { label: 'Stage', value: 'Active Development' },
    ],
    stack: ['ESP32', 'IoT Telemetry', 'Sensor Modules', 'Wireless Communication', 'Real-Time Monitoring'],
    schematicType: 'cafe',
  },
  {
    id: 'plc-logic-series',
    index: '05',
    category: 'automation',
    disciplineLabel: 'PLC & SCADA',
    year: '2026',
    title: 'PLC Automated Process & Troubleshooting Labs',
    subtitle: 'Applied industrial automation exercises from SLIR certification and university coursework.',
    context: 'Sri Lanka Institute of Robotics (SLIR) & University Labs',
    summary:
      'Collection of hands-on PLC design, wiring, and fault-finding exercises covering pneumatic sequencing, motor star-delta starters, and automated sorting logic.',
    architecture: [
      'Designed I/O wiring tables mapping physical pushbuttons, proximity switches, and solenoid relays to PLC addresses.',
      'Troubleshot simulated hardware faults, contact bounce, and timing race conditions in live control panels.',
    ],
    specs: [
      { label: 'Institute', value: 'SLIR Pannipitiya' },
      { label: 'Focus', value: 'Design & Troubleshooting' },
      { label: 'Control Type', value: 'Discrete & Sequential' },
      { label: 'Status', value: 'Certified Practice' },
    ],
    stack: ['PLC Hardware', 'I/O Wiring', 'Troubleshooting', 'Sequential Control', 'Relay Logic'],
    schematicType: 'plc',
  },
  {
    id: 'scada-hmi-series',
    index: '06',
    category: 'automation',
    disciplineLabel: 'PLC & SCADA',
    year: '2026',
    title: 'SCADA & HMI Process Visualization Concepts',
    subtitle: 'Supervisory operator screens, alarm handling, and plant-floor data visualization workflows.',
    context: 'Instrumentation & Process Monitoring Coursework',
    summary:
      'Exploring industrial supervisory control and data acquisition architectures, designing clear operator HMI screens for real-time plant visibility, alarm acknowledgement, and setpoint control.',
    architecture: [
      'Structured high-contrast HMI layouts prioritizing abnormal condition visibility and rapid operator response.',
      'Mapped process variables, tank levels, valve states, and historical trend tags to simulated controller registers.',
    ],
    specs: [
      { label: 'Domain', value: 'Supervisory Control' },
      { label: 'Interface', value: 'HMI Operator Screens' },
      { label: 'Features', value: 'Alarms & Live Tag Mapping' },
      { label: 'Scope', value: 'Academic Exploration' },
    ],
    stack: ['SCADA', 'HMI Design', 'Process Visualization', 'Alarm Logic', 'Tag Architecture'],
    schematicType: 'scada',
  },
];

export const EDUCATION_TIMELINE: TimelineEntry[] = [
  {
    period: '2024 – 2028',
    title: 'BET (Hons) in Instrumentation and Automation Technology',
    organization: 'Faculty of Technology, University of Colombo',
    detail:
      'Third-year undergraduate focusing on industrial automation, embedded systems, electronic circuit development, and control engineering.',
  },
  {
    period: '2026',
    title: 'Certificate Course in PLC',
    organization: 'Sri Lanka Institute of Robotics (SLIR), Pannipitiya',
    detail:
      'Intensive training program covering designing, maintaining, and troubleshooting automated systems based on industrial PLCs.',
  },
  {
    period: '2024',
    title: 'Diploma in Advanced English',
    organization: 'Aquinas College, Colombo',
    detail:
      'Developed formal technical communication, writing, and professional presentation fluency.',
  },
  {
    period: '2022',
    title: 'GCE Advanced Level — Engineering Technology Stream',
    organization: 'Mayurapada Central College, Narammala',
    detail: 'Completed with a Z-score of 1.90.',
  },
];

export const EXPERIENCE_TIMELINE: TimelineEntry[] = [
  {
    period: '2025 – Present',
    title: 'Director',
    organization: 'Nimata Holdings (Pvt) Ltd.',
    detail:
      'Oversee business operations and strategic planning across hospitality (cafe and hotel property), hardware retail, construction, and printing services. Coordinate daily operations, business development, and customer service.',
  },
  {
    period: '2023 · 6 Months',
    title: 'Social Media Manager',
    organization: 'Future of Tourism',
    detail:
      'Managed Facebook presence, produced and edited promotional videos, graphics, and campaign copy to expand audience engagement.',
  },
  {
    period: '2026',
    title: 'Video Editor — Society of Instrumentation & Automation Technology',
    organization: 'Faculty of Technology, University of Colombo',
    detail:
      'Extra-curricular media lead producing society event coverage and technical showcase edits.',
  },
  {
    period: '2025',
    title: 'University Athletics — Weightlifting & Wrestling',
    organization: "University of Colombo Freshers' Meet",
    detail: 'Active varsity-level competitor in strength and combat sports.',
  },
];

export const BUSINESS_SECTORS: BusinessSector[] = [
  {
    index: '01',
    title: 'Hospitality · The Cafe & Hotel',
    focus: 'Nuwara Eliya · Food, Beverage & Accommodation',
    description:
      'Directing daily hospitality service, guest experience, and operational growth across The Cafe in Nuwara Eliya and the group hotel property.',
    featured: true,
  },
  {
    index: '02',
    title: 'Hardware Retail',
    focus: 'Tools & Building Supply',
    description: 'Managing inventory flow, supplier coordination, and trade customer support.',
  },
  {
    index: '03',
    title: 'Construction Services',
    focus: 'Site & Project Execution',
    description: 'Coordinating operational planning, material logistics, and project delivery.',
  },
  {
    index: '04',
    title: 'Printing & Bookshop',
    focus: 'Print Production & Stationery',
    description: 'Overseeing commercial print jobs, retail stationery, and customer turnaround.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    code: 'CERT · 01',
    title: 'Certificate Course in PLC',
    issuer: 'Sri Lanka Institute of Robotics (SLIR), Pannipitiya',
    year: '2026',
    category: 'Industrial Automation',
    summary:
      'Hands-on PLC ladder logic programming, I/O panel wiring, and automated fault-finding.',
  },
  {
    code: 'CERT · 02',
    title: 'Diploma in Advanced English',
    issuer: 'Aquinas College, Colombo',
    year: '2024',
    category: 'Technical Communication',
    summary:
      'Formal engineering documentation, executive presentations, and cross-team communication.',
  },
  {
    code: 'MERIT · 03',
    title: 'GCE A/L Engineering Technology (Z-Score 1.90)',
    issuer: 'Mayurapada Central College, Narammala',
    year: '2022',
    category: 'Academic Distinction',
    summary:
      'Qualified for the Faculty of Technology, University of Colombo honours degree program.',
  },
  {
    code: 'LEAD · 04',
    title: 'SIAT Video Editor & Varsity Athletics',
    issuer: 'University of Colombo',
    year: '2025 – 2026',
    category: 'Campus Leadership',
    summary:
      'Society media editor for Instrumentation & Automation plus Freshers’ Meet weightlifting and wrestling.',
  },
];
