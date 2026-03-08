import { fetchYouTubeVideoMetadata } from '@/services/youtubeService';
import { NextResponse } from 'next/server';

export async function GET() {
    const curatedIds = ['9M5-sXlVD9g', 'gklcnWma9rY', 'xRz7R52_1xM'];

    try {
        const videos = await fetchYouTubeVideoMetadata(curatedIds);
        return NextResponse.json({ success: true, data: videos });
    } catch (err: any) {
        return NextResponse.json(
            { success: false, error: err.message || 'Failed to fetch YouTube videos' },
            { status: 500 }
        );
    }
}
