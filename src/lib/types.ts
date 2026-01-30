
export interface User {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  bio?: string;
  followersCount: number;
  followingCount: number;
  isFollowing?: boolean;
}

export interface Thread {
  id: string;
  userId: string;
  author: User;
  content: string;
  imageUrl?: string;
  likesCount: number;
  repliesCount: number;
  createdAt: string;
  hasLiked?: boolean;
}

export interface Comment {
  id: string;
  threadId: string;
  userId: string;
  author: User;
  content: string;
  createdAt: string;
}

export interface Notification {
  id: string;
  type: 'like' | 'comment' | 'follow';
  userId: string;
  sender: User;
  threadId?: string;
  content?: string;
  createdAt: string;
  isRead: boolean;
}
