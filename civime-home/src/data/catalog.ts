export const categories = ["Residential", "Commercial", "Interior", "Renovation", "Infrastructure"];
export const specialties = [
  "Civil Engineer",
  "Structural Engineer",
  "Architect",
  "Interior Designer",
  "Site Supervisor",
  "Surveyor",
];
export const budgets = [
  "Under ₹25 lakh",
  "₹25–75 lakh",
  "₹75 lakh–₹2 crore",
  "Over ₹2 crore",
  "Not specified",
];
export const cities = ["Pune", "Mumbai", "Nashik", "Nagpur"];

export type Project = {
  id: string;
  title: string;
  image: string;
  category: string;
  location: string;
  type: string;
  meta: string;
  detail: string;
  requirements: string[];
  budget: number;
  order: number;
  gallery: string;
};

export const projects: Project[] = [
  {
    id: "courtyard-villa",
    title: "Modern Courtyard Villa",
    image: "market-villa",
    gallery: "villa",
    category: "Residential",
    location: "Pune",
    type: "New build",
    meta: "Single-family home · Concept design",
    detail:
      "A terraced family home organized around a sheltered courtyard. The example brief calls for shaded outdoor living, daylight throughout the home and a layout that follows the slope of the site.",
    requirements: [
      "Review the site survey and slope",
      "Develop an initial structural concept",
      "Coordinate drainage and retaining walls",
    ],
    budget: 2,
    order: 8,
  },
  {
    id: "harbour-workspace",
    title: "Harbour District Workspace",
    image: "market-office",
    gallery: "commercial",
    category: "Commercial",
    location: "Mumbai",
    type: "New build",
    meta: "Office building · Schematic design",
    detail:
      "A compact commercial building with adaptable floor plates and an active street frontage. The focus is on a structural grid that can accommodate different tenant layouts over time.",
    requirements: [
      "Compare structural grid options",
      "Coordinate service cores and vertical circulation",
      "Prepare a preliminary construction estimate",
    ],
    budget: 3,
    order: 7,
  },
  {
    id: "timber-stone-interior",
    title: "Timber & Stone Residence",
    image: "market-interior",
    gallery: "interior",
    category: "Interior",
    location: "Pune",
    type: "Fit-out",
    meta: "Residential interior · Design development",
    detail:
      "A quiet, tactile interior built around a sculptural stair, a restrained material palette and custom storage. The example scope covers the living area, entry and the transition between floors.",
    requirements: [
      "Produce a lighting and joinery plan",
      "Document finish specifications",
      "Coordinate with the stair fabricator",
    ],
    budget: 0,
    order: 5,
  },
  {
    id: "east-connector",
    title: "East Connector Viaduct",
    image: "market-viaduct",
    gallery: "construction",
    category: "Infrastructure",
    location: "Nagpur",
    type: "Site works",
    meta: "Transport infrastructure · Site planning",
    detail:
      "An illustrative elevated road segment where construction access and continuity of local traffic shape the programme. The scope concentrates on documentation and coordination rather than a live tender.",
    requirements: [
      "Review site access and staging constraints",
      "Coordinate survey and inspection records",
      "Outline a sequence for the proposed works",
    ],
    budget: 4,
    order: 6,
  },
  {
    id: "garden-home-renovation",
    title: "Garden Home Renovation",
    image: "villa",
    gallery: "market-villa",
    category: "Renovation",
    location: "Nashik",
    type: "Retrofit",
    meta: "Existing residence · Feasibility",
    detail:
      "An older home is being reconsidered for multigenerational living. The example starts with an assessment of the existing structure before changing openings or adding a covered garden room.",
    requirements: [
      "Document existing conditions",
      "Assess proposed wall openings",
      "Plan construction in occupied phases",
    ],
    budget: 1,
    order: 4,
  },
  {
    id: "neighbourhood-studios",
    title: "Neighbourhood Studios",
    image: "commercial",
    gallery: "market-office",
    category: "Commercial",
    location: "Pune",
    type: "Fit-out",
    meta: "Flexible workspace · Design development",
    detail:
      "A small workplace conversion with meeting rooms, independent studios and shared amenities. Acoustic separation and a flexible electrical layout are the priorities in this sample scope.",
    requirements: [
      "Prepare a measured layout",
      "Coordinate partitions and services",
      "Review acoustic separation at shared walls",
    ],
    budget: 1,
    order: 3,
  },
  {
    id: "compact-apartment",
    title: "Compact Apartment Refresh",
    image: "interior",
    gallery: "market-interior",
    category: "Interior",
    location: "Mumbai",
    type: "Retrofit",
    meta: "Apartment · Feasibility",
    detail:
      "A city apartment needs a clearer circulation route and storage that does not block daylight. This example illustrates how a small brief can distinguish essential work from optional finishes.",
    requirements: [
      "Survey the existing rooms",
      "Compare storage layouts",
      "Prepare a phased finish schedule",
    ],
    budget: 0,
    order: 2,
  },
];

export type Engineer = {
  id: string;
  name: string;
  image?: string;
  role: string;
  location: string;
  detail: string;
  skills: string[];
  portfolio: string;
};

export const engineers: Engineer[] = [
  {
    id: "structural-engineer",
    image: "engineer-a",
    name: "Sample Engineer A",
    role: "Structural Engineer",
    location: "Pune",
    detail:
      "This example shows how a structural specialist could explain the role they play in turning a residential concept into a coordinated set of drawings.",
    skills: ["Structural coordination", "Concrete detailing", "Drawing review"],
    portfolio: "market-villa",
  },
  {
    id: "architect",
    image: "engineer-b",
    name: "Sample Engineer B",
    role: "Architect",
    location: "Mumbai",
    detail:
      "An example profile focused on early design conversations, from planning a room sequence to explaining how a building meets the street.",
    skills: ["Site programming", "Architectural planning", "Concept development"],
    portfolio: "market-office",
  },
  {
    id: "civil-engineer",
    image: "engineer-c",
    name: "Sample Engineer C",
    role: "Civil Engineer",
    location: "Nashik",
    detail:
      "This example illustrates how a civil engineer could describe site preparation, quantities and the practical constraints that influence a project budget.",
    skills: ["Site planning", "Quantity estimation", "Drainage coordination"],
    portfolio: "construction",
  },
  {
    id: "site-supervisor",
    image: "engineer-d",
    name: "Sample Engineer D",
    role: "Site Supervisor",
    location: "Pune",
    detail:
      "A sample profile that emphasizes construction sequencing, communicating site observations and keeping inspection records organized.",
    skills: ["Site coordination", "Progress reporting", "Quality checks"],
    portfolio: "market-viaduct",
  },
  {
    id: "interior-designer",
    name: "Sample Designer E",
    role: "Interior Designer",
    location: "Mumbai",
    detail:
      "An example of a fit-out profile that makes the scope of design, materials and fabrication conversations easy to understand.",
    skills: ["Space planning", "Finish schedules", "Joinery coordination"],
    portfolio: "market-interior",
  },
  {
    id: "surveyor",
    name: "Sample Surveyor F",
    role: "Surveyor",
    location: "Nagpur",
    detail:
      "This example shows how survey work can be presented to a client before concept design or construction setting-out begins.",
    skills: ["Measured surveys", "Level records", "Setting-out coordination"],
    portfolio: "market-viaduct",
  },
];

export type CatalogResponse = {
  categories: string[];
  specialties: string[];
  budgets: string[];
  cities: string[];
  projects: Project[];
  engineers: Engineer[];
};

export function applyCatalogData(data: CatalogResponse) {
  if (data.categories?.length) {
    categories.splice(0, categories.length, ...data.categories);
  }
  if (data.specialties?.length) {
    specialties.splice(0, specialties.length, ...data.specialties);
  }
  if (data.budgets?.length) {
    budgets.splice(0, budgets.length, ...data.budgets);
  }
  if (data.cities?.length) {
    cities.splice(0, cities.length, ...data.cities);
  }
  if (data.projects?.length) {
    projects.splice(0, projects.length, ...data.projects);
  }
  if (data.engineers?.length) {
    engineers.splice(0, engineers.length, ...data.engineers);
  }
}

export async function fetchCatalog(): Promise<CatalogResponse> {
  const res = await fetch("http://localhost:5000/api/catalog");
  if (!res.ok) {
    throw new Error("Failed to fetch catalog");
  }
  const data: CatalogResponse = await res.json();
  applyCatalogData(data);
  return data;
}