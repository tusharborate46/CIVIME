export interface ServiceItem {
  number: string;
  name: string;
  description: string;
  tag: string;
}

export interface StepItem {
  title: string;
  text: string;
}

export interface MarqueeTile {
  id: string;
  title: string;
  discipline: string;
  metric: string;
  accent: string;
  bg: string;
  motif: "bridge" | "grid" | "contour" | "tower" | "truss" | "road" | "soil" | "hydro";
}

export interface ProjectCardData {
  number: string;
  category: string;
  title: string;
  location: string;
  col1Top: {
    label: string;
    metric: string;
    motif: "truss" | "contour" | "hydro";
  };
  col1Bottom: {
    label: string;
    metric: string;
    motif: "soil" | "road" | "grid";
  };
  col2Tall: {
    label: string;
    metric: string;
    motif: "bridge" | "tower" | "dam";
  };
}

export const services: ServiceItem[] = [
  {
    number: "01",
    name: "Structural Design",
    description:
      "Buildings, bridges, and load-path analysis engineered for safety, seismic resilience, and code compliance.",
    tag: "FEA & Steel/RCC",
  },
  {
    number: "02",
    name: "Site Supervision",
    description:
      "Dedicated on-site quality inspections, contractor coordination, and transparent milestone progress reports.",
    tag: "QA/QC Audits",
  },
  {
    number: "03",
    name: "Surveying",
    description:
      "High-precision land, topographic, LiDAR, and boundary surveys to establish reliable construction baselines.",
    tag: "GIS & Total Station",
  },
  {
    number: "04",
    name: "Estimation & Costing",
    description:
      "Accurate quantity take-offs, detailed BOQs, material schedules, and realistic project budget forecasting.",
    tag: "BOQ & Scheduling",
  },
  {
    number: "05",
    name: "Geotechnical",
    description:
      "Subsurface soil testing, bearing capacity evaluation, slope stability, and tailored foundation recommendations.",
    tag: "Borehole & Core",
  },
  {
    number: "06",
    name: "Transportation",
    description:
      "Urban roadways, stormwater drainage networks, junction geometry, and sustainable traffic flow planning.",
    tag: "Corridor & Drainage",
  },
];

export const steps: StepItem[] = [
  { title: "Describe your project", text: "Tell us what you need built, checked or designed." },
  { title: "Compare engineers", text: "Browse profiles, portfolios and past projects." },
  { title: "Connect and agree", text: "Message the engineer and confirm the scope." },
  { title: "Track the work", text: "Follow progress and milestones in one place." },
];

export const marqueeRow1: MarqueeTile[] = [
  {
    id: "m1",
    title: "Cable-Stayed Span",
    discipline: "Structural",
    metric: "420m Clear Span",
    accent: "#c9df9a",
    bg: "#17261f",
    motif: "bridge",
  },
  {
    id: "m2",
    title: "LiDAR Terrain Mesh",
    discipline: "Surveying",
    metric: "±2mm Accuracy",
    accent: "#f26b21",
    bg: "#21362b",
    motif: "contour",
  },
  {
    id: "m3",
    title: "Seismic Core Tower",
    discipline: "High-Rise RCC",
    metric: "38 Floors Verified",
    accent: "#efeadf",
    bg: "#1d3a2e",
    motif: "tower",
  },
  {
    id: "m4",
    title: "Steel Space Truss",
    discipline: "Long-Span Roof",
    metric: "18.5 kN/m² Load",
    accent: "#c9df9a",
    bg: "#263b30",
    motif: "truss",
  },
  {
    id: "m5",
    title: "Borehole Stratigraphy",
    discipline: "Geotechnical",
    metric: "45m Rock Socket",
    accent: "#f26b21",
    bg: "#192d24",
    motif: "soil",
  },
  {
    id: "m6",
    title: "Stormwater Basin",
    discipline: "Hydrology",
    metric: "100-Yr Flood Spec",
    accent: "#efeadf",
    bg: "#1f3d30",
    motif: "hydro",
  },
];

export const marqueeRow2: MarqueeTile[] = [
  {
    id: "m7",
    title: "Grade-Separated Hub",
    discipline: "Transportation",
    metric: "6-Lane Interchange",
    accent: "#f26b21",
    bg: "#1e3228",
    motif: "road",
  },
  {
    id: "m8",
    title: "BIM Structural Grid",
    discipline: "Estimation & BOQ",
    metric: "99.2% Cost Match",
    accent: "#c9df9a",
    bg: "#162920",
    motif: "grid",
  },
  {
    id: "m9",
    title: "Arch Viaduct Deck",
    discipline: "Bridge Engineering",
    metric: "Post-Tensioned",
    accent: "#efeadf",
    bg: "#243f32",
    motif: "bridge",
  },
  {
    id: "m10",
    title: "Slope Anchoring",
    discipline: "Geotechnical",
    metric: "FS 1.65 Certified",
    accent: "#c9df9a",
    bg: "#1a2f25",
    motif: "soil",
  },
  {
    id: "m11",
    title: "Urban Drainage Grid",
    discipline: "Municipal Civil",
    metric: "Zero-Runoff Target",
    accent: "#f26b21",
    bg: "#1d3a2e",
    motif: "contour",
  },
  {
    id: "m12",
    title: "Cantilever Canopy",
    discipline: "Structural Steel",
    metric: "Wind-Tunnel Tested",
    accent: "#efeadf",
    bg: "#15251e",
    motif: "truss",
  },
];

export const featuredProjects: ProjectCardData[] = [
  {
    number: "01",
    category: "Structural & Geotech",
    title: "Riverfront Cable Bridge",
    location: "420m Twin-Pylon Crossing",
    col1Top: {
      label: "Tension Truss Matrix",
      metric: "48 Stay Cables",
      motif: "truss",
    },
    col1Bottom: {
      label: "Alluvial Pile Strata",
      metric: "38m Bedrock Socket",
      motif: "soil",
    },
    col2Tall: {
      label: "Full Elevation & Load Envelope",
      metric: "120-Yr Design Life",
      motif: "bridge",
    },
  },
  {
    number: "02",
    category: "Transportation & BIM",
    title: "Metro Transit Hub",
    location: "Multi-Modal Steel Canopy",
    col1Top: {
      label: "Topographic Site Alignment",
      metric: "0.8mm Tolerance",
      motif: "contour",
    },
    col1Bottom: {
      label: "Corridor Traffic Flow",
      metric: "42K Commuters / Hr",
      motif: "road",
    },
    col2Tall: {
      label: "Seismic Core & Concourse Frame",
      metric: "LEED Gold Certified",
      motif: "tower",
    },
  },
  {
    number: "03",
    category: "Hydrology & Surveying",
    title: "Smart Basin Reservoir",
    location: "Gravity Dam & Spillway",
    col1Top: {
      label: "Hydraulic Pressure Profile",
      metric: "14.2M m³ Capacity",
      motif: "hydro",
    },
    col1Bottom: {
      label: "Concrete Lift & BOQ Grid",
      metric: "18 Milestone Audits",
      motif: "grid",
    },
    col2Tall: {
      label: "Stepped Spillway & Embankment",
      metric: "Real-Time Telemetry",
      motif: "dam",
    },
  },
];

