export interface SkillCategory {
    title: string;
    description: string;
    technologies: string[];
}

export const skills: SkillCategory[] = [
    {
        title: "Systems & Backend Engineering",
        description:
            "Developing reliable and maintainable software for Linux environments.",
        technologies: [
            "C++",
            "Linux",
            "Networking",
            "Protocol Buffers",
            "libcurl",
        ],
    },
    {
        title: "Build & Developer Tooling",
        description:
            "Building efficient development workflows and debugging complex systems.",
        technologies: [
            "CMake",
            "GDB",
            "Git",
            "Docker",
            "Jenkins",
        ],
    },
    {
        title: "Data & Infrastructure",
        description:
            "Working with data pipelines, service infrastructure, and automation.",
        technologies: [
            "Kafka",
            "SQL",
            "Snowflake",
            "NGINX",
            "Puppet",
        ],
    },
];