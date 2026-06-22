export interface Project {
  id: number;

  title: string;

  image: string;

  description: string;

  technologies: string[];

  github?: string;

  demo?: string;

  route: string;

  featured: boolean;
}

const projects: Project[] = [
  {
    id: 1,

    title: "WiAcademy",

    image: "/projects/wiacademy.png",

    description:
      "Educational platform developed with Angular 17 allowing users to browse categories, courses, YouTube playlists and external documentation.",

    technologies: [
      "Angular",
      "TypeScript",
      "Bootstrap",
      "JSON"
    ],

    github:
      "https://github.com/Wiame4",

    route: "/wiacademy",

    featured: true
  },

  {
    id: 2,

    title: "Smart Stock AI",

    image: "/projects/stock-ai.png",

    description:
      "Intelligent inventory management system using predictive analytics and cloud services.",

    technologies: [
      "Vue.js",
      "Flask",
      "AWS",
      "Python"
    ],

    github:
      "https://github.com/Wiame4",

    route: "/stock-ai",

    featured: true
  },

  {
    id: 3,

    title: "Amazon Listing Manager",

    image: "/projects/amazon-manager.png",

    description:
      "Application for searching, editing and managing multilingual Amazon Appstore listings.",

    technologies: [
      "Flask",
      "SQLite",
      "Amazon API"
    ],

    github:
      "https://github.com/Wiame4",

    route: "/amazon-manager",

    featured: true
  },

  {
    id: 4,

    title: "Keyword Analyzer",

    image:
      "/projects/keyword-analyzer.png",

    description:
      "Keyword analytics platform using Apptweak API and SQLite database.",

    technologies: [
      "Flask",
      "SQLite",
      "Apptweak API"
    ],

    github:
      "https://github.com/Wiame4",

    route: "/keyword-analyzer",

    featured: true
  }
];

export default projects;