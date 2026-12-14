export type ProjectStatus =
    | "active"
    | "completed"
    | "experimental"
    | "archived";

export interface Project {
    id: string;
    title: string;
    description: string;
    highlights: string[];
    technologies: string[];
    status: ProjectStatus;
    featured: boolean;
    repository?: string;
    website?: string;
}

export const projects: Project[] = [
    {
        id: "digital-media-organizer",
        title: "Digital Media Organizer",
        description:
            "A command-line application designed to organize digital media libraries through automated classification and standardized file naming.",
        highlights: [
            "Command-line interface",
            "Modular media processing pipeline",
            "Standardized media organization",
            "Extensible software architecture",
        ],
        technologies: ["Python", "CLI", "Git"],
        status: "active",
        featured: true,
        repository:
            "https://github.com/RBoshae/digital-media-organizer",
    },
    {
        id: "self-hosted-development",
        title: "Self-Hosted Development Environment",
        description:
            "A centralized, containerized development environment supporting remote software development across multiple operating systems.",
        highlights: [
            "Containerized Linux development environment",
            "Persistent workspace storage",
            "Remote development through SSH",
            "Cross-platform development workflow",
        ],
        technologies: [
            "Docker",
            "Linux",
            "SSH",
            "Unraid",
            "VS Code",
        ],
        status: "active",
        featured: true,
    },
    {
        id: "professional-portfolio",
        title: "Professional Portfolio",
        description:
            "A lightweight, statically generated portfolio emphasizing maintainability, accessibility, and minimal client-side JavaScript.",
        highlights: [
            "Migration from Gatsby to Astro",
            "Reusable component architecture",
            "Typed content models",
            "Static site generation",
        ],
        technologies: ["Astro", "TypeScript", "CSS", "Git"],
        status: "active",
        featured: true,
    },
];

export const featuredProjects = projects.filter(
    (project) => project.featured
);