
import { User, Thread, Notification } from './types';

export const MOCK_CURRENT_USER: User = {
  id: 'me',
  username: 'johndoe',
  displayName: 'John Doe',
  avatarUrl: 'https://picsum.photos/seed/me/150/150',
  bio: 'Full-stack architect building Nexus Threads 🚀',
  followersCount: 1250,
  followingCount: 450,
};

export const MOCK_USERS: User[] = [
  {
    id: 'user1',
    username: 'tech_guru',
    displayName: 'Tech Guru',
    avatarUrl: 'https://picsum.photos/seed/user1/150/150',
    bio: 'Exploring the future of web tech.',
    followersCount: 15400,
    followingCount: 120,
    isFollowing: true,
  },
  {
    id: 'user2',
    username: 'nature_lover',
    displayName: 'Sarah Green',
    avatarUrl: 'https://picsum.photos/seed/user2/150/150',
    bio: 'Photographer & Traveler 🏔️',
    followersCount: 3200,
    followingCount: 890,
  },
];

export const MOCK_THREADS: Thread[] = [
  {
    id: 't1',
    userId: 'user1',
    author: MOCK_USERS[0],
    content: 'Nexus Threads is finally live! The performance of Next.js 15 is incredible. Who else is building with App Router?',
    likesCount: 245,
    repliesCount: 12,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    hasLiked: false,
  },
  {
    id: 't2',
    userId: 'user2',
    author: MOCK_USERS[1],
    content: 'Just reached the summit of Mt. Rainier. The view is absolutely breathtaking!',
    imageUrl: 'https://picsum.photos/seed/nature1/800/600',
    likesCount: 1204,
    repliesCount: 45,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    hasLiked: true,
  }
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: 'n1',
    type: 'like',
    userId: 'me',
    sender: MOCK_USERS[0],
    threadId: 't1',
    createdAt: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    isRead: false,
  },
  {
    id: 'n2',
    type: 'follow',
    userId: 'me',
    sender: MOCK_USERS[1],
    createdAt: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    isRead: true,
  }
];
