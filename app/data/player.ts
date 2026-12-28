export interface StatRow {
    season: string;
    team: string;
    league: string;
    type: "Regular" | "Playoffs" | "Tournament";
    gp: number;
    g: number;
    a: number;
    pts: number;
    ppg: string;
    pim: number;
    gwg: number;
    sourceHref: string;
    sourceLabel: string;
}

export interface TimelineEntry {
    year: string;
    team: string;
    summary: string;
}

export interface VideoItem {
    title: string;
    subtitle: string;
    label: string;
    variant?: "default" | "alt" | "dark";
    href: string;
}

export interface CampEntry {
    name: string;
    organization: string;
    type: string;
    completed: string;
}

export const PLAYER = {
    name: "Landon Reis",
    number: "7",
    position: "Defense",
    birthYear: "2009",
    shoots: "Right",
    height: "160 cm (5′8″)",
    weight: "65 kg (160 lb)",
    currentTeam: "Blaine High School Varsity Hockey Team",
    league: "Minnesota State High School League",
    graduationYear: "2027",
    recruitingStatus: "Open to college opportunities",
} as const;

export const SNAPSHOT_STATS = [
    { label: "Games played", value: "24" },
    { label: "Goals", value: "14" },
    { label: "Assists", value: "21" },
    { label: "Points", value: "35" },
    { label: "Points per game", value: "1.46" },
    { label: "Game-winning goals", value: "3" },
] as const;

export const SEASON_HISTORY: StatRow[] = [
    {
        season: "2026–27",
        team: "Blaine High School Varsity Hockey Team",
        league: "Minnesota State High School League",
        type: "Varsity",
        gp: 24,
        g: 14,
        a: 21,
        pts: 35,
        ppg: "1.46",
        pim: 12,
        gwg: 3,
        sourceHref: "#",
        sourceLabel: "Official stats",
    },
    {
        season: "2025–26",
        team: "Blaine High School Varsity Hockey Team",
        league: "Minnesota State High School League",
        type: "Regular",
        gp: 30,
        g: 11,
        a: 17,
        pts: 28,
        ppg: "0.93",
        pim: 16,
        gwg: 2,
        sourceHref: "#",
        sourceLabel: "Official stats",
    },
    {
        season: "2024–25",
        team: "Blaine High School Varsity Hockey Team",
        league: "Minnesota State High School League",
        type: "Varsity",
        gp: 5,
        g: 4,
        a: 3,
        pts: 7,
        ppg: "1.40",
        pim: 2,
        gwg: 1,
        sourceHref: "#",
        sourceLabel: "Tournament page",
    },
];

export const TEAMS_TIMELINE: TimelineEntry[] = [
    {
        year: "2026–27",
        team: "Blaine Varsity",
        summary: "Blaine High School Hockey",
    },
    {
        year: "2025–26",
        team: "Blaine JV",
        summary: "Blaine High School Hockey",
    },
    {
        year: "2024–25",
        team: "Blaine JV",
        summary: "Blaine High School Hockey",
    },
];

export const CAMPS: CampEntry[] = [
    {
        name: "2026 Captains Practice",
        organization: "Blaine High School Hockey",
        type: "Camp, Clinic",
        completed: "September 2, 2026",
    },
    {
        name: "2026 Bengal STP Tournament",
        organization: "Blaine Bengal STP",
        type: "Camp",
        completed: "July 21, 2026",
    },
    {
        name: "2026 Forest Lake Tournament",
        organization: "Blaine Bengal STP",
        type: "Camp",
        completed: "June 16, 2026",
    },
    {
        name: "2026 Bengal STP Player Registration",
        organization: "Blaine Bengal STP",
        type: "Camp",
        completed: "May 22, 2026",
    },
    {
        name: "2026 Fargo Force Top Prospect Camp",
        organization: "Cullen Force Academy",
        type: "Camp",
        completed: "May 15, 2026",
    },
    {
        name: "2025 Captains Practice",
        organization: "Blaine High School Hockey",
        type: "Camp, Clinic",
        completed: "August 25, 2025",
    },
    {
        name: "2025 Bengal STP Tournament",
        organization: "Blaine Bengal STP",
        type: "Camp",
        completed: "July 21, 2025",
    },
    {
        name: "2025 Forest Lake Tournament",
        organization: "Blaine Bengal STP",
        type: "Camp",
        completed: "June 18, 2025",
    },
    {
        name: "2025 Fargo Force Top Prospect Camp",
        organization: "Cullen Force Academy",
        type: "Camp",
        completed: "May 26, 2025",
    },
    {
        name: "2025 Bengal STP Player Registration",
        organization: "Blaine Bengal STP",
        type: "Camp",
        completed: "May 25, 2025",
    },
    {
        name: "2024 Captains Practice",
        organization: "Blaine High School Hockey",
        type: "Camp, Clinic",
        completed: "August 19, 2024",
    },
    {
        name: "2024 Bengal Elite Player Registration",
        organization: "Blaine Bengal STP",
        type: "Camp",
        completed: "March 8, 2024",
    },
    {
        name: "January 2024 Play for Patrick Participant Registration",
        organization: "Play for Patrick",
        type: "Clinic",
        completed: "January 2, 2024",
    },
    {
        name: "2022 Pre-Tryout Camp",
        organization: "Blaine Youth Hockey Association",
        type: "Skills Training",
        completed: "July 29, 2022",
    },
    {
        name: "Bengal STP Registration 2021",
        organization: "Blaine Bengal STP",
        type: "Camp",
        completed: "March 25, 2021",
    },
];

export const EXTRA_VIDEOS: VideoItem[] = [
    {
        title: "Full game, vs. Placeholder Rivals",
        subtitle: "Regular season · 2026–27",
        label: "Full game · 60:00",
        variant: "dark",
        href: "#",
    },
    {
        title: "Offensive highlights",
        subtitle: "Shooting and passing",
        label: "Offence · 2:40",
        variant: "default",
        href: "#",
    },
    {
        title: "Defensive highlights",
        subtitle: "Stick checks and backchecks",
        label: "Defence · 2:05",
        variant: "alt",
        href: "#",
    },
];

export const GALLERY_FRAMES = [
    { label: "01", alt: "Placeholder: game photo, skating", ratio: "3 / 4", variant: "default" },
    { label: "02", alt: "Placeholder: game photo, faceoff", ratio: "4 / 3", variant: "alt" },
    { label: "03", alt: "Placeholder: game photo, celebration", ratio: "3 / 4", variant: "dark" },
    { label: "04", alt: "Placeholder: game photo, defensive play", ratio: "4 / 3", variant: "default" },
    { label: "05", alt: "Placeholder: portrait", ratio: "3 / 4", variant: "alt" },
] as const;

export const FAQ_ITEMS = [
    {
        question: "What position does Landon play?",
        answer: "Defense, with a strong ability to play the point and quarterback the power play.",
        defaultOpen: true,
    },
    {
        question: "Where can scouts watch full-game footage?",
        answer: "Full-game footage is linked in the Watch section. The official video source is the Blaine High School Varsity Hockey Team's website.",
        defaultOpen: false,
    },
    {
        question: "Is Landon open to college opportunities?",
        answer: "Yes. Use the contact form below to reach Landon, a parent or guardian, or a hockey advisor.",
        defaultOpen: false,
    },
] as const;
