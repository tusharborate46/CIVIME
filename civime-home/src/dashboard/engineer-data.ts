export type EngineerProject = {
  id: string;
  title: string;
  client: string;
  location: string;
  discipline: string;
  image: string;
  progress: number;
  due: string;
};

export type ProjectRequest = {
  id: string;
  title: string;
  client: string;
  location: string;
  discipline: string;
  budget: string;
  received: string;
  image: string;
};

// Dashboard sample content lives here so the cards can be changed without editing layout code.
export const engineerProjects: EngineerProject[] = [
  {
    id: "villa",
    title: "Cantilever Stone Villa",
    client: "Rohan Mehta",
    location: "Pune, Maharashtra",
    discipline: "Structural design",
    image: "/civime/dashboard/villa.webp",
    progress: 72,
    due: "30 Jun 2027",
  },
  {
    id: "atrium",
    title: "Botanical Atrium Office",
    client: "Vertex Corp",
    location: "Mumbai, Maharashtra",
    discipline: "Steel and glazing",
    image: "/civime/dashboard/office.webp",
    progress: 46,
    due: "15 Feb 2027",
  },
  {
    id: "courtyard",
    title: "Heritage Courtyard Bungalow",
    client: "Deshmukh Family",
    location: "Lonavala, Maharashtra",
    discipline: "Renovation assessment",
    image: "/civime/dashboard/contemporary.webp",
    progress: 28,
    due: "10 Sep 2027",
  },
];

export const projectRequests: ProjectRequest[] = [
  {
    id: "terrace",
    title: "Modern Terrace Villa",
    client: "Rohan Kulkarni",
    location: "Baner, Pune",
    discipline: "Structural design · 4,200 sq.ft",
    budget: "₹8–12 lakh",
    received: "Today",
    image: "/civime/dashboard/villa.webp",
  },
  {
    id: "cafe",
    title: "Boutique Café Facade",
    client: "Meera Joshi",
    location: "Koregaon Park, Pune",
    discipline: "Facade engineering · 1,800 sq.ft",
    budget: "₹3–5 lakh",
    received: "Yesterday",
    image: "/civime/dashboard/office.webp",
  },
];
