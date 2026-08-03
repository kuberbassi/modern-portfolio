// YouTube API utility with caching, RSS fallback, and error handling
const CACHE_KEY = 'youtube_videos_cache_v2';
const CACHE_DURATION = 60 * 60 * 1000; // 1 hour in milliseconds

export const fetchYouTubeVideos = async (channelId, apiKey, maxResults = 6) => {
    try {
        // Check cache first
        const cached = getFromCache();
        if (cached && cached.length > 0) {
            return cached;
        }

        if (apiKey) {
            try {
                // Step 1: Get recent uploads (fetch extra to account for filtering)
                const searchResponse = await fetch(
                    `https://www.googleapis.com/youtube/v3/search?key=${apiKey}&channelId=${channelId}&part=snippet,id&order=date&maxResults=${maxResults * 3}&type=video`
                );

                if (searchResponse.ok) {
                    const searchData = await searchResponse.json();
                    if (searchData.items && searchData.items.length > 0) {
                        const videoIds = searchData.items.map(item => item.id.videoId).filter(Boolean).join(',');

                        if (videoIds) {
                            // Step 2: Get detailed video info including statistics
                            const detailsResponse = await fetch(
                                `https://www.googleapis.com/youtube/v3/videos?key=${apiKey}&id=${videoIds}&part=snippet,contentDetails,statistics`
                            );

                            if (detailsResponse.ok) {
                                const detailsData = await detailsResponse.json();
                                const regularVideos = detailsData.items.filter(item => {
                                    const title = item.snippet.title.toLowerCase();
                                    const isPromotionalShort = title.includes('stream ') &&
                                        title.includes('on all major streaming platforms');
                                    return !isPromotionalShort;
                                });

                                const limitedVideos = regularVideos.slice(0, maxResults);
                                const videos = limitedVideos.map(item => ({
                                    id: item.id,
                                    title: item.snippet.title,
                                    thumbnail: item.snippet.thumbnails.maxresdefault?.url ||
                                        item.snippet.thumbnails.high?.url ||
                                        item.snippet.thumbnails.medium?.url ||
                                        `https://i.ytimg.com/vi/${item.id}/hqdefault.jpg`,
                                    date: formatDate(item.snippet.publishedAt),
                                    views: formatViews(item.statistics?.viewCount || 0),
                                    viewCount: item.statistics?.viewCount || '0'
                                }));

                                if (videos.length > 0) {
                                    saveToCache(videos);
                                    return videos;
                                }
                            }
                        }
                    }
                }
            } catch (apiErr) {
                console.warn('YouTube Data API fetch failed, trying RSS feed fallback:', apiErr);
            }
        }

        // Secondary fallback: YouTube RSS feed via rss2json
        try {
            const rssResponse = await fetch(
                `https://api.rss2json.com/v1/api.json?rss_url=https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`
            );
            if (rssResponse.ok) {
                const rssData = await rssResponse.json();
                if (rssData.status === 'ok' && rssData.items) {
                    const videos = rssData.items.slice(0, maxResults).map(item => {
                        // Extract video ID from link URL: .../watch?v=VIDEO_ID or .../shorts/VIDEO_ID
                        let id = '';
                        if (item.link.includes('v=')) {
                            id = item.link.split('v=')[1]?.split('&')[0];
                        } else if (item.link.includes('/shorts/')) {
                            id = item.link.split('/shorts/')[1]?.split('?')[0];
                        }

                        return {
                            id: id || item.guid || Math.random().toString(),
                            title: item.title,
                            thumbnail: item.thumbnail || `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
                            date: formatDate(item.pubDate),
                            views: 'Video',
                            viewCount: '1000'
                        };
                    });

                    if (videos.length > 0) {
                        saveToCache(videos);
                        return videos;
                    }
                }
            }
        } catch (rssErr) {
            console.warn('RSS feed fallback failed:', rssErr);
        }

        return null;
    } catch (error) {
        console.error('Error fetching YouTube videos:', error);
        return null;
    }
};

// Cache helpers
const getFromCache = () => {
    try {
        const cached = localStorage.getItem(CACHE_KEY);
        if (!cached) return null;

        const { data, timestamp } = JSON.parse(cached);
        const age = Date.now() - timestamp;

        if (age < CACHE_DURATION) {
            return data;
        }

        localStorage.removeItem(CACHE_KEY);
        return null;
    } catch (error) {
        console.error('Cache read error:', error);
        return null;
    }
};

const saveToCache = (data) => {
    try {
        localStorage.setItem(CACHE_KEY, JSON.stringify({
            data,
            timestamp: Date.now()
        }));
    } catch (error) {
        console.error('Cache write error:', error);
    }
};

// Format helpers
const formatDate = (dateString) => {
    if (!dateString) return 'Recent';
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (isNaN(days)) return 'Recent';
    if (days <= 0) return 'Today';
    if (days === 1) return 'Yesterday';
    if (days < 30) return `${days} days ago`;
    if (days < 365) return `${Math.floor(days / 30)} months ago`;
    return `${Math.floor(days / 365)} years ago`;
};

const formatViews = (count) => {
    const num = parseInt(count);
    if (isNaN(num)) return 'Views';
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M views`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K views`;
    return `${num} views`;
};

export const clearYouTubeCache = () => {
    localStorage.removeItem(CACHE_KEY);
};
