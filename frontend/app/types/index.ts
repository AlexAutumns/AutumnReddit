// frontend/app/types/index.ts
export interface RedditVideo {
    fallback_url: string;
    height: number;
    width: number;
    duration: number;
    is_gif: boolean;
}

export interface Post {
    id: string;
    title: string;
    author: string;
    subreddit: string;
    url: string;
    permalink: string;
    is_video: boolean;
    media?: { reddit_video: RedditVideo } | null;
    thumbnail?: string;
    preview?: any;
    num_comments: number;
    ups: number;
    post_hint?: string;
    comments?: Comment[];
}

export interface Comment {
    id: string;
    author: string;
    body: string;
    replies?: Comment[];
}
