export interface Education {
    institution: string;
    degree: string;
    startDate?: string;
    endDate: string;
    honors?: string;
    gpa?: number;
}

export const education: Education[] = [
    {
        institution: "University of California, Riverside",
        degree: "Bachelor of Science in Computer Science",
        startDate: "2016",
        endDate: "2018",
        honors: "High Honors",
        gpa: 3.77,
    },
];