import { useEffect, useState } from 'react';
import { fetchYouTubeVideoMetadata, YouTubeVideoMetadata } from '../services/youtubeService';
import { fetchInstagramCuratedMetadata, InstagramReelMetadata } from '../services/instagramService';

export const useCuratedVideos = () => {
    const [youtubeVideos, setYoutubeVideos] = useState<YouTubeVideoMetadata[]>([]);
    const [instagramReels, setInstagramReels] = useState<InstagramReelMetadata[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;

        const loadVideos = async () => {
            try {
                const ytIds = ['9M5-sXlVD9g', 'gklcnWma9rY', 'xRz7R52_1xM'];
                const igCodes = ['CwnHWqlJwy_', 'DVJHI7LE33X', 'DTc0XdIE7xf', 'DRFSbqdky86'];

                // In a real app we might fetch this from our own API route to hide API keys securely
                // but for now we fallback directly or hit Google API on client if permissible
                // Better: hit our next.js api route.
                const ytRes = await fetch('/api/youtube');
                let ytData: YouTubeVideoMetadata[] = [];
                if (ytRes.ok) {
                    const body = await ytRes.json();
                    ytData = body.data || [];
                } else {
                    ytData = await fetchYouTubeVideoMetadata(ytIds);
                }

                const igData = await fetchInstagramCuratedMetadata(igCodes);

                if (isMounted) {
                    setYoutubeVideos(ytData);
                    setInstagramReels(igData);
                    setLoading(false);
                }
            } catch (err) {
                console.error("Failed to load videos:", err);
                if (isMounted) setLoading(false);
            }
        };

        loadVideos();

        return () => {
            isMounted = false;
        };
    }, []);

    return { youtubeVideos, instagramReels, loading };
};
