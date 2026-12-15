export interface Award {
    title: string;
    organization: string;
    year: number;
    description: string;
}

export const awards: Award[] = [
    {
        title: "Second Place",
        organization: "Citrus Hack / Major League Hacking",
        year: 2018,
        description:
            "Earned second place in a collegiate hackathon.",
    },
    {
        title: "Best Game Hack",
        organization: "GIGABYTE / AORUS",
        year: 2018,
        description:
            "Recognized for a game development project at Citrus Hack.",
    },
    {
        title: "Equipvision's Choice Award",
        organization: "Citrus Hack",
        year: 2018,
        description:
            "Received sponsor recognition for a hackathon project.",
    },
    {
        title: "Summer Bridge to Research Grant",
        organization: "University of California, Riverside",
        year: 2016,
        description:
            "Awarded a research grant supporting undergraduate research in digital microfluidics.",
    },
];