export const BRAND = {
  name: 'CCUBEMSE LLP',
  shortMark: 'C³mse™',
  tagline: "Solutions for u'r vigilance needs",
  domain: 'www.c3mse.com',
  domainUrl: 'https://www.c3mse.com',
  heroHeadline: 'CCTV Was the Beginning. FTT-X Everywhere Is the Vision.',
  heroSubheadline:
    'Transforming conventional UTP/STP and coaxial cabling into converged optical fibre infrastructure — from proven FTTX CCTV deployments to the proposed FTT-X Everywhere & Faceplate architecture.',
  marathiVision: 'कॅमेऱ्यापासून सुरुवात… आता संपूर्ण Network चे Fibre मध्ये परिवर्तन!',
}

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Copper vs Fibre', href: '#comparison' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'Faceplate', href: '#faceplate' },
  { label: 'Industries', href: '#industries' },
  { label: 'Roadmap', href: '#roadmap' },
]

export const ECOSYSTEM_PILLARS = [
  {
    category: 'Hardware',
    status: 'Deployed & Proposed',
    badgeClass: 'bg-[#009D91]/10 text-[#009D91]',
    items: [
      { name: 'CCTV Cameras & FTTX Units', state: 'Existing' },
      { name: 'Optical Fibre Backbone', state: 'Existing' },
      { name: 'OLT & ONU / MDU', state: 'Existing' },
      { name: 'CCUBEMSE Faceplate', state: 'Proposed' },
    ],
  },
  {
    category: 'Software',
    status: 'Platform Layer',
    badgeClass: 'bg-[#080B30]/8 text-[#080B30]',
    items: [
      { name: 'Camera Registration', state: 'Existing' },
      { name: 'Network Management', state: 'Existing' },
      { name: 'VMS Integration', state: 'Existing' },
      { name: 'Customer Management', state: 'Existing' },
    ],
  },
  {
    category: 'Services',
    status: 'End-to-End Delivery',
    badgeClass: 'bg-[#E51B23]/10 text-[#E51B23]',
    items: [
      { name: 'Site Installation', state: 'Existing' },
      { name: '24/7 Monitoring Support', state: 'Existing' },
      { name: 'Preventive Maintenance', state: 'Existing' },
      { name: 'Camera-as-a-Service', state: 'Existing' },
    ],
  },
]

export const COMPARISON_ROWS = [
  {
    dimension: 'Transmission Medium',
    conventional: 'UTP / STP & Coaxial Copper',
    fttx: 'Optical Fibre',
    advantage: 'Eliminates electromagnetic interference and signal degradation.',
  },
  {
    dimension: 'Cabling Topology',
    conventional: 'Multiple parallel copper runs',
    fttx: 'Unified Optical Fibre backbone',
    advantage: 'Cleaner pathways, lighter conduits, and Copper Optimization.',
  },
  {
    dimension: 'Transmission Reach',
    conventional: 'Strict copper distance limitations',
    fttx: 'Long-distance optical capability',
    advantage: 'Connects expansive campuses, complexes, and industrial zones seamlessly.',
  },
  {
    dimension: 'Material Dependency',
    conventional: 'Higher copper dependency',
    fttx: 'Reduced copper dependency',
    advantage: 'Less Copper. More Fibre. Better Infrastructure.',
  },
  {
    dimension: 'Service Architecture',
    conventional: 'Separate silos per system',
    fttx: 'Converged multi-service infrastructure',
    advantage: 'Infrastructure once. Services many times.',
  },
]

export const ARCHITECTURE_NODES = [
  {
    id: 'isp',
    step: '01',
    title: 'ISP / Core Network',
    short: 'Core Uplink',
    status: 'Existing Backbone',
    summary: 'Primary high-capacity upstream connectivity entering the premises.',
    specs: ['Carrier-grade optical uplink', 'Centralized service handoff', 'Redundant core routing support'],
  },
  {
    id: 'olt',
    step: '02',
    title: 'OLT',
    short: 'Optical Line Terminal',
    status: 'Existing Core Hardware',
    summary: 'Aggregates core network traffic and transmits optical signals down the passive fibre distribution network.',
    specs: ['Central aggregation point', 'High-density optical ports', 'Unified network management'],
  },
  {
    id: 'fibre',
    step: '03',
    title: 'Optical Fibre',
    short: 'Fibre Backbone',
    status: 'Existing Deployment',
    summary: 'Replaces bulky UTP/STP and coaxial copper bundles with a high-bandwidth, long-distance optical spine.',
    specs: ['Copper Optimization USP', 'Long-distance reach', 'Immunity to electrical noise'],
  },
  {
    id: 'splitter',
    step: '04',
    title: 'Passive Splitter',
    short: 'Optical Distribution',
    status: 'Existing Architecture',
    summary: 'Splits a single optical fibre feed across floors, wings, or units without active mid-span power.',
    specs: ['Zero mid-span power required', 'Lower maintenance overhead', 'Scalable branch distribution'],
  },
  {
    id: 'onu',
    step: '05',
    title: 'ONU / MDU',
    short: 'Optical Network Unit',
    status: 'Existing & Expanding',
    summary: 'Terminates optical fibre at the building, floor, or suite edge and prepares multi-service endpoints.',
    specs: ['Optical-to-endpoint conversion', 'Floor & multi-dwelling support', 'Managed via software layer'],
  },
  {
    id: 'faceplate',
    step: '06',
    title: 'CCUBEMSE Faceplate',
    short: 'Unified Termination',
    status: 'Proposed Concept',
    summary: 'Proposed FTTX-compatible wall faceplate bringing clean, compact multi-service termination directly to rooms and workstations.',
    specs: ['Compact architectural finish', 'One Fibre Infrastructure – Multiple Services', 'Plug-ready service expansion'],
  },
  {
    id: 'devices',
    step: '07',
    title: 'End Devices',
    short: 'Every Application',
    status: 'Converged Output',
    summary: 'Simultaneous delivery of CCTV, Internet, Voice, Wi-Fi, Data, and Smart Building IoT over one unified fibre infrastructure.',
    specs: ['FTTX CCTV & VMS', 'High-speed Internet & Wi-Fi', 'Voice, Data & Future IoT'],
  },
]

export const FACEPLATE_SERVICES = [
  {
    id: 'cctv',
    name: 'CCTV & Surveillance',
    status: 'Existing Core',
    description: 'High-definition IP surveillance powered by FTTX optical transmission with VMS integration.',
  },
  {
    id: 'internet',
    name: 'High-Speed Internet',
    status: 'Proposed FTT-X',
    description: 'Direct optical-grade broadband delivered from the same building fibre backbone.',
  },
  {
    id: 'wifi',
    name: 'Enterprise & Home Wi-Fi',
    status: 'Proposed FTT-X',
    description: 'Clean wall-plate handoff for seamless wireless access points without extra cabling.',
  },
  {
    id: 'voice',
    name: 'Voice & Intercom',
    status: 'Proposed FTT-X',
    description: 'Clear digital telephony and building intercom unified into the optical network.',
  },
  {
    id: 'data',
    name: 'Structured Data',
    status: 'Proposed FTT-X',
    description: 'Low-latency workstation and office connectivity replacing traditional UTP/STP runs.',
  },
  {
    id: 'iot',
    name: 'Smart Building & IoT',
    status: 'Future Ready',
    description: 'Ready for sensors, access control, energy telemetry, and next-generation automation.',
  },
]

export const INDUSTRIES = [
  {
    id: 'residential',
    title: 'Residential Complexes',
    subtitle: 'Towers, Societies & Gated Townships',
    description: 'Unified perimeter CCTV, intercom, broadband, and smart home readiness per flat without messy copper risers.',
  },
  {
    id: 'commercial',
    title: 'Commercial Buildings',
    subtitle: 'Business Parks & Retail Hubs',
    description: 'Scalable multi-tenant optical backbone supporting surveillance, high-throughput data, and tenant services.',
  },
  {
    id: 'offices',
    title: 'Corporate Offices',
    subtitle: 'Workspaces & Enterprise Floors',
    description: 'Proposed FTTX Faceplate endpoints delivering clean workstation connectivity for data, voice, Wi-Fi, and security.',
  },
  {
    id: 'schools',
    title: 'Schools & Campuses',
    subtitle: 'Educational Institutions',
    description: 'Long-distance campus vigilance, smart classroom connectivity, and centralized administration over optical fibre.',
  },
  {
    id: 'industrial',
    title: 'Industrial Facilities',
    subtitle: 'Plants, Warehouses & Logistics',
    description: 'Interference-resistant long-span optical fibre linking wide-area factory floors, gates, and monitoring centres.',
  },
]

export const ADVANTAGES = [
  {
    title: 'High Bandwidth',
    description: 'Effortlessly carries multi-stream HD surveillance, enterprise data, and Wi-Fi simultaneously.',
  },
  {
    title: 'Long-Distance Connectivity',
    description: 'Overcomes conventional copper distance limits across sprawling campuses and multi-storey sites.',
  },
  {
    title: 'Reduced Copper Dependency',
    description: 'Copper Optimization USP: Less Copper. More Fibre. Better Infrastructure.',
  },
  {
    title: 'Scalable Infrastructure',
    description: 'Add new cameras, offices, or smart endpoints without tearing down or re-pulling backbone cables.',
  },
  {
    title: 'Future-Ready Network',
    description: 'Built once to support today’s CCTV and tomorrow’s IoT and Smart City integrations.',
  },
]

export const ROADMAP_STAGES = [
  {
    stage: 'Stage 01',
    title: 'FTTX-Based CCTV',
    status: 'Proven Foundation',
    active: true,
    description: 'Replacing conventional UTP/STP and coaxial CCTV networks with reliable optical fibre vigilance.',
  },
  {
    stage: 'Stage 02',
    title: 'FTTX + Faceplate',
    status: 'Proposed Next Step',
    active: false,
    description: 'Introducing the FTTX-compatible CCUBEMSE Faceplate for clean multi-service room termination.',
  },
  {
    stage: 'Stage 03',
    title: 'FTT-X Everywhere',
    status: 'Expansion Vision',
    active: false,
    description: 'Extending converged optical fibre across residential, commercial, office, school, and industrial sites.',
  },
  {
    stage: 'Stage 04',
    title: 'Smart Building Infrastructure',
    status: 'Integrated Ecosystem',
    active: false,
    description: 'Unifying CCTV, Internet, Voice, Wi-Fi, Data, and building automation on one optical spine.',
  },
  {
    stage: 'Stage 05',
    title: 'Smart City / Integrated Network',
    status: 'Long-Term Horizon',
    active: false,
    description: 'Interconnected urban vigilance and high-capacity optical infrastructure at city scale.',
  },
]
