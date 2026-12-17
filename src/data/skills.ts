export interface SkillCategory {
    title: string;
    description: string;
    technologies: string[];
}

export const skills: SkillCategory[] = [
    {
        title: "Programming Languages",
        description:
            "Languages used for systems programming, backend development, scripting, and data analysis.",
        technologies: [
            "C++",
            "Python",
            "Perl",
            "SQL",
        ],
    },
    {
        title: "Systems & Backend Engineering",
        description:
            "Development and optimization of reliable, performance-oriented software systems.",
        technologies: [
            "Linux",
            "Backend Development",
            "Performance Optimization",
            "Systems Programming",
            "Distributed Systems",
        ],
    },
    {
        title: "Networking & Communication",
        description:
            "Network communication, data serialization, and application integration.",
        technologies: [
            "TCP/IP",
            "HTTP",
            "JSON",
            "Protocol Buffers",
            "libcurl",
        ],
    },
    {
        title: "Build Systems & Debugging",
        description:
            "Tools for building, maintaining, debugging, and investigating software.",
        technologies: [
            "CMake",
            "GDB",
            "gdbserver",
            "Git",
        ],
    },
    {
        title: "Testing & Software Quality",
        description:
            "Automated testing, software validation, and technical diagnostics.",
        technologies: [
            "CxxTest",
            "pytest",
            "Automated Testing",
            "Software Diagnostics",
        ],
    },
    {
        title: "Data & Infrastructure",
        description:
            "Data processing, infrastructure management, and development automation.",
        technologies: [
            "Kafka",
            "Snowflake",
            "Docker",
            "Jenkins",
            "Puppet",
            "NGINX",
        ],
    },
    {
        title: "Application & Hardware Integration",
        description:
            "Graphical application development, embedded systems, and integration between software and hardware.",
        technologies: [
            "Qt",
            "GUI Development",
            "Embedded Systems",
            "Hardware-Software Integration",
            "Domain-Specific Languages",
        ],
    },
    {
        title: "AI-Assisted Software Engineering",
        description:
            "Integrating AI into engineering workflows to accelerate development, investigate technical problems, evaluate design decisions, and improve productivity while maintaining correctness and code quality.",
        technologies: [
            "Large Language Models (LLMs)",
            "AI Coding Agents",
            "Prompt Engineering",
            "Context Engineering",
            "AI-Assisted Debugging",
            "AI-Assisted Code Review",
        ],
    },
    {
        title: "Currently Exploring",
        description:
            "Expanding my knowledge of memory-safe systems programming, ownership, and concurrency.",
        technologies: [
            "Rust",
        ],
    },
];