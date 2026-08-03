import { useState, useEffect } from 'react';
import { fetchYouTubeVideos } from '../utils/youtube';

// Default channel & fallback key
const DEFAULT_CHANNEL_ID = 'UCcw12FyihnsK7TEHFBVHApw';
const DEFAULT_API_KEY = '';

// Fallback videos - used if API fails or quota is exhausted
const FALLBACK_VIDEOS = [
    {
        id: 'plT8P3DkNyc',
        title: 'Pokemon XY Theme Song - Electric Guitar Cover by Kuber Bassi',
        thumbnail: 'https://i.ytimg.com/vi/plT8P3DkNyc/hqdefault.jpg',
        date: 'Recent',
        views: '1.2K views',
        viewCount: '1200'
    },
    {
        id: 'F5JOOSvoLh0',
        title: 'Faint - Electric Guitar Cover by Kuber Bassi',
        thumbnail: 'https://i.ytimg.com/vi/F5JOOSvoLh0/hqdefault.jpg',
        date: 'Recent',
        views: '2.5K views',
        viewCount: '2500'
    },
    {
        id: '17LAGGz-4YM',
        title: 'Golden - Electric Guitar Cover by Kuber Bassi',
        thumbnail: 'https://i.ytimg.com/vi/17LAGGz-4YM/hqdefault.jpg',
        date: 'Recent',
        views: '1.8K views',
        viewCount: '1800'
    },
    {
        id: 'Pq6ASEsHICI',
        title: 'Garden Of Eden - Electric Guitar Cover by Kuber Bassi',
        thumbnail: 'https://i.ytimg.com/vi/Pq6ASEsHICI/hqdefault.jpg',
        date: 'Recent',
        views: '3.1K views',
        viewCount: '3100'
    },
    {
        id: 'N6CJ62pahHU',
        title: 'Gabriela - Electric Guitar Cover by Kuber Bassi',
        thumbnail: 'https://i.ytimg.com/vi/N6CJ62pahHU/hqdefault.jpg',
        date: 'Recent',
        views: '1.5K views',
        viewCount: '1500'
    },
    {
        id: 'Sz5BMzDyrZI',
        title: 'Pokémon XY Theme - Electric Guitar Cover by Kuber Bassi',
        thumbnail: 'https://i.ytimg.com/vi/Sz5BMzDyrZI/hqdefault.jpg',
        date: 'Recent',
        views: '4.2K views',
        viewCount: '4200'
    }
];

const useYouTubeVideos = (maxResults = 6) => {
    const [videos, setVideos] = useState(FALLBACK_VIDEOS);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadVideos = async () => {
            const apiKey = import.meta.env.VITE_YOUTUBE_API_KEY || DEFAULT_API_KEY;
            const channelId = import.meta.env.VITE_YOUTUBE_CHANNEL_ID || DEFAULT_CHANNEL_ID;

            setLoading(true);
            setError(null);

            try {
                const fetchedVideos = await fetchYouTubeVideos(channelId, apiKey, maxResults);

                if (fetchedVideos && fetchedVideos.length > 0) {
                    setVideos(fetchedVideos);
                } else {
                    setVideos(FALLBACK_VIDEOS);
                }
            } catch (err) {
                console.error('Error loading YouTube videos:', err);
                setError(err.message);
                setVideos(FALLBACK_VIDEOS);
            } finally {
                setLoading(false);
            }
        };

        loadVideos();
    }, [maxResults]);

    return { videos, loading, error };
};

export default useYouTubeVideos;
