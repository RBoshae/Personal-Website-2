export type ProjectStatus =
    | "active"
    | "completed"
    | "experimental"
    | "archived";

export type ProjectCategory =
    | "personal"
    | "academic"
    | "open-source";

export interface Project {
    id: string;
    title: string;
    description: string;
    highlights: string[];
    technologies: string[];
    status: ProjectStatus;
    category: ProjectCategory;
    featured: boolean;
    repository?: string;
    website?: string;
    image?: string;
    imageAlt?: string;
}

export const projects: Project[] = [
    // Personal Engineering Projects

    {
        id: "digital-media-organizer",
        title: "Digital Media Organizer",

        description:
            "A command-line application designed to automate the organization, classification, and management of digital media collections.",

        highlights: [
            "Designed around a modular media processing architecture.",
            "Designed to support movies, television, music, and photo collections.",
            "Emphasizes predictable file operations and maintainable software design.",
            "Designed to support extensible media processing workflows.",
        ],

        technologies: [
            "Python",
            "CLI",
            "Software Architecture",
            "File Systems",
            "Automation",
        ],

        status: "active",
        category: "personal",
        featured: true,

        repository:
            "https://github.com/RBoshae/digital-media-organizer",
    },

    {
        id: "self-hosted-development-environment",
        title: "Self-Hosted Development Environment",

        description:
            "A centralized, containerized development environment designed to provide a consistent engineering workspace across multiple operating systems and devices.",

        highlights: [
            "Built a persistent development environment hosted on a self-managed Unraid server.",
            "Configured remote development through SSH and Visual Studio Code.",
            "Established persistent storage for source code, development tools, and user configurations.",
            "Supports cross-platform development from Windows and macOS.",
            "Provides an isolated environment for software development and experimentation.",
        ],

        technologies: [
            "Linux",
            "Ubuntu",
            "Docker",
            "Docker Compose",
            "SSH",
            "Unraid",
            "Visual Studio Code",
        ],

        status: "active",
        category: "personal",
        featured: true,
    },

    {
        id: "professional-portfolio",
        title: "Professional Portfolio",

        description:
            "A modern, performance-oriented professional portfolio designed to showcase engineering experience, technical expertise, and personal software projects.",

        highlights: [
            "Migrated a legacy Gatsby website to Astro and TypeScript.",
            "Implemented a reusable component architecture and centralized content models.",
            "Established a consistent, responsive design system.",
            "Incorporated accessibility and search engine optimization considerations.",
            "Configured automated validation and deployment through GitHub Actions.",
        ],

        technologies: [
            "Astro",
            "TypeScript",
            "HTML",
            "CSS",
            "GitHub Actions",
            "GitHub Pages",
        ],

        status: "active",
        category: "personal",
        featured: true,

        repository:
            "https://github.com/RBoshae/Personal-Website-2",

        website:
            "https://rboshae.github.io",
    },

    // Academic Engineering Projects

    {
        id: "airline-database-management-system",
        title: "Airline Database Management System",

        description:
            "An academic database engineering project focused on modeling and managing airline-related information using a relational database.",

        highlights: [
            "Explored relational database design and data modeling.",
            "Utilized PostgreSQL for structured data management.",
            "Applied SQL to retrieve and manipulate relational data.",
        ],

        technologies: [
            "PostgreSQL",
            "SQL",
            "Relational Databases",
            "Database Design",
        ],

        status: "completed",
        category: "academic",
        featured: false,
        image: "/images/projects/airline-database.jpg",
        imageAlt: "Airline Database Management System",
        repository:"https://github.com/RBoshae/Airline-Database-Management-System"
    },

    {
        id: "breakout",
        title: "Breakout",

        description:
            "An academic embedded systems project implementing a version of the classic Breakout arcade game.",

        highlights: [
            "Applied embedded systems programming concepts.",
            "Explored hardware and software integration through game development.",
            "Implemented interactive game behavior within a hardware-oriented environment.",
        ],

        technologies: [
            "Embedded Systems",
            "Game Development",
            "Hardware-Software Integration",
        ],

        status: "completed",
        category: "academic",
        featured: false,
        image: "/images/projects/breakout.png",
        imageAlt: "Breakout Game",
        repository:"https://github.com/Rboshae/Breakout"
    },

    {
        id: "feature-selection-optimizer",
        title: "Feature Selection Optimizer",

        description:
            "An academic machine learning project exploring feature selection techniques to identify relevant subsets of input data.",

        highlights: [
            "Explored algorithmic approaches to feature selection.",
            "Applied machine learning and search algorithm concepts.",
            "Investigated the relationship between feature selection and classification performance.",
        ],

        technologies: [
            "Machine Learning",
            "Feature Selection",
            "Search Algorithms",
            "Algorithm Design",
        ],

        status: "completed",
        category: "academic",
        featured: false,
        image: "/images/projects/feature-selection.jpg",
        imageAlt: "Feature Selection Optimizer",
        repository:"https://github.com/RBoshae/Feature-Selection-Optimizer"
    },

    {
        id: "huddle",
        title: "Huddle",

        description:
            "An academic web application project focused on applying software engineering principles to web-based application development.",

        highlights: [
            "Applied web application development concepts.",
            "Explored application design and implementation.",
            "Gained practical experience developing a web-based software project.",
        ],

        technologies: [
            "Web Development",
            "Application Development",
            "Software Engineering",
        ],

        status: "completed",
        category: "academic",
        featured: false,
        image: "/images/projects/huddle.png",
        imageAlt: "Huddle Web Application",
        repository:"https://github.com/RBoshae/Huddle"
    },
];

export const featuredProjects: Project[] = projects.filter(
    (project) => project.featured
);