// src/services/youtubeService.ts

export interface YouTubeVideoMetadata {
    id: string;
    title: string;
    thumbnailUrl: string;
    viewCount: string;
}

const YOUTUBE_API_KEY = process.env.YOUTUBE_API_KEY;
const YOUTUBE_API_URL = "https://www.googleapis.com/youtube/v3/videos";

export const formatViewCount = (views: string): string => {
    const num = parseInt(views, 10);
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1).replace(/\.0$/, "") + "M Views";
    }
    if (num >= 1000) {
        return (num / 1000).toFixed(1).replace(/\.0$/, "") + "K Views";
    }
    return num.toString() + " Views";
};

export async function fetchYouTubeVideoMetadata(videoIds: string[]): Promise<YouTubeVideoMetadata[]> {
    if (!YOUTUBE_API_KEY) {
        console.warn("YouTube API key not configured. Using fallback data for videoIds:", videoIds);
        // Fallback data for the specific curated videos to ensure UI always works
        const fallbacks: Record<string, YouTubeVideoMetadata> = {
            "9M5-sXlVD9g": { id: "9M5-sXlVD9g", title: "Premium Dance Routine", thumbnailUrl: `https://i.ytimg.com/vi/9M5-sXlVD9g/maxresdefault.jpg`, viewCount: "1.3M Views" },
            "gklcnWma9rY": { id: "gklcnWma9rY", title: "Classical Masterpiece Performance", thumbnailUrl: `https://i.ytimg.com/vi/gklcnWma9rY/maxresdefault.jpg`, viewCount: "19M Views" },
            "xRz7R52_1xM": { id: "xRz7R52_1xM", title: "Guinness Record Medley", thumbnailUrl: `https://i.ytimg.com/vi/xRz7R52_1xM/maxresdefault.jpg`, viewCount: "8.7M Views" },
        };
        return videoIds.map(id => fallbacks[id] || { id, title: "Video", thumbnailUrl: "", viewCount: "100K Views" });
    }

    try {
        const idsString = videoIds.join(",");
        const res = await fetch(`${YOUTUBE_API_URL}?part=snippet,statistics&id=${idsString}&key=${YOUTUBE_API_KEY}`);

        if (!res.ok) {
            throw new Error(`YouTube API failed with status: ${res.status}`);
        }

        const data = await res.json();
        return data.items.map((item: any) => ({
            id: item.id,
            title: item.snippet.title,
            // Use maxres if available, else standard, else high
            thumbnailUrl: item.snippet.thumbnails?.maxres?.url || item.snippet.thumbnails?.standard?.url || item.snippet.thumbnails?.high?.url,
            viewCount: formatViewCount(item.statistics.viewCount)
        }));
    } catch (error) {
        console.error("Error fetching YouTube metadata:", error);
        return [];
    }
}
