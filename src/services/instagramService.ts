// src/services/instagramService.ts

export interface InstagramReelMetadata {
    id: string; // The shortcode (e.g. CwnHWqlJwy_)
    link: string;
    thumbnailUrl: string;
    viewCount: string;
    title: string;
}

// Curated JSON metadata model as requested since public API is unreliable
const curatedInstagramData: Record<string, InstagramReelMetadata> = {
    "CwnHWqlJwy_": {
        id: "CwnHWqlJwy_",
        link: "https://www.instagram.com/p/CwnHWqlJwy_/",
        thumbnailUrl: "/images/seetha.jpg",
        viewCount: "5.5M Views",
        title: "Classical Masterclass Reel"
    },
    "DVJHI7LE33X": {
        id: "DVJHI7LE33X",
        link: "https://www.instagram.com/reel/DVJHI7LE33X/",
        thumbnailUrl: "/images/seetha.jpg",
        viewCount: "New Reel",
        title: "Mesmerizing Choreography"
    },
    "DTc0XdIE7xf": {
        id: "DTc0XdIE7xf",
        link: "https://www.instagram.com/reel/DTc0XdIE7xf/",
        thumbnailUrl: "/images/seetha.jpg",
        viewCount: "New Reel",
        title: "Power in Tradition"
    },
    "DRFSbqdky86": {
        id: "DRFSbqdky86",
        link: "https://www.instagram.com/reel/DRFSbqdky86/",
        thumbnailUrl: "/images/seetha.jpg",
        viewCount: "TV Appearance",
        title: "National TV Appearance"
    }
};

export const fetchInstagramCuratedMetadata = async (shortcodes: string[]): Promise<InstagramReelMetadata[]> => {
    // In a real database/CMS backend, this would fetch from there.
    // For now, return the hardcoded curated mapped data.
    return shortcodes.map(code => curatedInstagramData[code]).filter(Boolean);
};

