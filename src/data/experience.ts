export interface Experience {
    company: string;
    role: string;
    startDate: string;
    endDate?: string;
    description: string;
    highlights: string[];
    technologies: string[];
}

export const experience: Experience[] = [
    {
        company: "Company Name",
        role: "Software Engineer",
        startDate: "YYYY",
        description:
            "Developing and maintaining backend software within the advertising technology industry.",
        highlights: [
            "Develop and maintain C++ applications in Linux environments.",
            "Investigate complex software defects and production issues.",
            "Work with networked services and data processing systems.",
            "Improve software reliability, maintainability, and development workflows.",
            "Collaborate with engineering teams on software design, testing, and delivery.",
        ],
        technologies: [
            "C++",
            "Linux",
            "CMake",
            "GDB",
            "Protocol Buffers",
            "Kafka",
            "SQL",
            "Jenkins",
        ],
    },
];