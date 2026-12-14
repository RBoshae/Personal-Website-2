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
        company: "Magnite",
        role: "Software Development Engineer II",
        startDate: "February 2022",

        description:
            "Develop and maintain high-performance backend software supporting digital advertising systems, with an emphasis on performance, reliability, maintainability, and continuous improvement.",

        highlights: [
            "Achieved a 5% overall system performance improvement within the first year of employment.",

            "Contributed to engineering initiatives delivering system performance improvements of up to 10%.",

            "Develop and enhance C++ backend applications supporting digital advertising platforms.",

            "Identify performance bottlenecks and implement software optimizations.",

            "Utilize SQL and data analysis to support engineering investigations and system improvements.",

            "Contribute to software design, testing, debugging, maintenance, and modernization.",
        ],

        technologies: [
            "C++",
            "Linux",
            "SQL",
            "JSON",
            "Protocol Buffers",
            "libcurl",
            "CMake",
            "GDB",
            "Kafka",
            "Snowflake",
            "Jenkins",
            "Puppet",
            "Python",
            "Perl",
        ],
    },

    {
        company: "L3Harris Ocean Systems",
        role: "Software Engineer → Senior Software Engineer",
        startDate: "November 2018",
        endDate: "November 2021",

        description:
            "Developed and maintained C++ software supporting sonar systems, collaborating with multidisciplinary engineering teams to deliver integrated hardware and software solutions.",

        highlights: [
            "Earned promotion from Software Engineer to Senior Software Engineer.",

            "Implemented, tested, and maintained C++ software supporting sonar systems.",

            "Developed graphical user interfaces and engineering applications using the Qt framework.",

            "Collaborated with mechanical and electrical engineers to integrate software with custom PCBs and hardware systems.",

            "Supported manufacturing operations through hardware troubleshooting, software diagnostics, and improvements to testing efficiency.",

            "Independently acquired technical knowledge and solved engineering problems in complex technical environments.",

            "Translated engineering requirements into functional and maintainable software implementations.",
        ],

        technologies: [
            "C++",
            "Qt",
            "GUI Development",
            "Hardware-Software Integration",
            "Software Testing",
            "Hardware Diagnostics",
        ],
    },

    {
        company: "University of California, Riverside",
        role: "Undergraduate Research Assistant",
        startDate: "June 2016",
        endDate: "May 2017",

        description:
            "Conducted undergraduate research in digital microfluidics at the Embedded Systems Lab under the guidance of Dr. Philip Brisk, exploring programming language design for scientific experimentation.",

        highlights: [
            "Explored the design of a domain-specific programming language to enable chemists and scientists to program digital microfluidic experiments.",

            "Investigated software abstractions for manipulating fluid droplets on custom electrode-based hardware.",

            "Conducted independent research into digital microfluidics, embedded systems, and programming language design.",

            "Presented research findings and technical concepts to academic peers.",

            "Received the Summer Bridge to Research Grant in 2016.",
        ],

        technologies: [
            "Digital Microfluidics",
            "Domain-Specific Languages",
            "Programming Language Design",
            "Embedded Systems",
            "Electrowetting",
        ],
    },
];