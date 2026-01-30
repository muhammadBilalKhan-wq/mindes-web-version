
import { User, Thread, Notification } from './types';

export const MOCK_CURRENT_USER: User = {
  id: 'me',
  username: 'johndoe',
  displayName: 'John Doe',
  avatarUrl: 'https://picsum.photos/seed/me/150/150',
  bio: 'Full-stack architect building Nexus Threads 🚀 | Next.js enthusiast',
  followersCount: 1250,
  followingCount: 450,
};

export const MOCK_USERS: User[] = [
  {
    id: 'user1',
    username: 'tech_guru',
    displayName: 'Tech Guru',
    avatarUrl: 'https://picsum.photos/seed/user1/150/150',
    bio: 'Exploring the future of web tech. React, TypeScript, and Rust.',
    followersCount: 15400,
    followingCount: 120,
    isFollowing: true,
  },
  {
    id: 'user2',
    username: 'nature_lover',
    displayName: 'Sarah Green',
    avatarUrl: 'https://picsum.photos/seed/user2/150/150',
    bio: 'Photographer & Traveler 🏔️ | National Geographic contributor',
    followersCount: 3200,
    followingCount: 890,
    isFollowing: false,
  },
  {
    id: 'user3',
    username: 'chef_mario',
    displayName: 'Mario Rossi',
    avatarUrl: 'https://picsum.photos/seed/user3/150/150',
    bio: 'Cooking is an art, but eating is a necessity. 🍝',
    followersCount: 5600,
    followingCount: 200,
    isFollowing: false,
  },
  {
    id: 'user4',
    username: 'fitness_freak',
    displayName: 'Alex Fit',
    avatarUrl: 'https://picsum.photos/seed/user4/150/150',
    bio: 'No pain, no gain. 🏋️‍♂️ Certified Trainer.',
    followersCount: 8900,
    followingCount: 150,
    isFollowing: true,
  },
  {
    id: 'user5',
    username: 'pixel_artist',
    displayName: 'Elena Pixel',
    avatarUrl: 'https://picsum.photos/seed/user5/150/150',
    bio: 'Creating worlds one pixel at a time. 🎨',
    followersCount: 12100,
    followingCount: 400,
    isFollowing: false,
  },
  {
    id: 'user6',
    username: 'code_ninja',
    displayName: 'Kenji Sato',
    avatarUrl: 'https://picsum.photos/seed/user6/150/150',
    bio: 'Open source contributor. Vim enthusiast. ⌨️',
    followersCount: 4300,
    followingCount: 300,
    isFollowing: false,
  },
  {
    id: 'user7',
    username: 'startup_guy',
    displayName: 'Dave Miller',
    avatarUrl: 'https://picsum.photos/seed/user7/150/150',
    bio: 'Always building. Coffee dependent. ☕',
    followersCount: 9800,
    followingCount: 1100,
    isFollowing: true,
  }
];

const generateMockThreads = (): Thread[] => {
  const threads: Thread[] = [
    {
      id: 't1',
      userId: 'user1',
      author: MOCK_USERS[0],
      content: 'Nexus Threads is finally live! The performance of Next.js 15 is incredible. Who else is building with App Router?',
      likesCount: 245,
      repliesCount: 12,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 1).toISOString(),
      hasLiked: false,
    },
    {
      id: 't2',
      userId: 'user2',
      author: MOCK_USERS[1],
      content: 'Just reached the summit of Mt. Rainier. The view is absolutely breathtaking! Can\'t wait to share the full gallery.',
      imageUrl: 'https://picsum.photos/seed/nature1/800/600',
      likesCount: 1204,
      repliesCount: 45,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
      hasLiked: true,
    },
    {
      id: 't3',
      userId: 'user3',
      author: MOCK_USERS[2],
      content: 'Secrets of the perfect Carbonara: Never use cream, only eggs and pecorino! 🍳🇮🇹',
      likesCount: 892,
      repliesCount: 34,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
      hasLiked: false,
    },
    {
      id: 't4',
      userId: 'user5',
      author: MOCK_USERS[4],
      content: 'Just finished this new piece. The lighting took forever to get right. What do you think?',
      imageUrl: 'https://picsum.photos/seed/pixelart/800/600',
      likesCount: 567,
      repliesCount: 21,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(),
      hasLiked: true,
    },
    {
      id: 't5',
      userId: 'user4',
      author: MOCK_USERS[3],
      content: 'Morning workout routine done. Consistency is key! 🏃‍♂️💨',
      likesCount: 120,
      repliesCount: 5,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
      hasLiked: false,
    },
    {
      id: 't6',
      userId: 'me',
      author: MOCK_CURRENT_USER,
      content: 'Working on a new feature for the Nexus platform today. The developer experience is getting smoother every day. Stay tuned! 🛠️',
      likesCount: 45,
      repliesCount: 3,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 18).toISOString(),
      hasLiked: false,
    },
    {
      id: 't7',
      userId: 'user6',
      author: MOCK_USERS[5],
      content: 'Configuring my new Neovim setup. There is something so satisfying about a clean config file.',
      likesCount: 312,
      repliesCount: 15,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
      hasLiked: false,
    },
    {
      id: 't8',
      userId: 'user7',
      author: MOCK_USERS[6],
      content: 'Funding rounds are tough, but building the product is the best part. Keep shipping!',
      likesCount: 540,
      repliesCount: 28,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 30).toISOString(),
      hasLiked: true,
    },
  ];

  const genericContent = [
    "Thinking about the future of AI in web development. Will we even write CSS in 5 years?",
    "Just finished a 10km run. Feeling energized and ready for the day! 🏃‍♀️",
    "Best tacos in town? Definitely the little truck on 5th street. 🌮",
    "Finally understood monads in Haskell. My brain is officially fried. 🤯",
    "Weekend getaway to the coast. The ocean breeze is exactly what I needed.",
    "Is it just me or is the new TypeScript release actually amazing?",
    "Coffee of the day: Ethiopian Yirgacheffe. Notes of jasmine and lemon. ☕✨",
    "Remember to hydrate and take breaks between long coding sessions!",
    "Nexus Threads is scaling nicely. Proud of the team and the community we're building.",
    "Anyone else obsessed with mechanical keyboards? Just got my first split board.",
    "The sunset today was unreal. Nature's way of saying 'Good job today'.",
    "New blog post: 'Why I moved from Redux to Zustand'. Check it out!",
    "Dark mode everything. My eyes thank me every single day.",
    "Just published my first package to NPM. A small step for man, a giant leap for my career.",
    "What's your favorite productivity hack? Mine is the Pomodoro technique.",
    "Reading 'Atomic Habits' again. Every time I find something new to implement.",
    "Decentralized social media is the future. Nexus is leading the way!",
    "Late night debugging sessions are when the real learning happens.",
    "Just hit 10k followers! Thank you all for the support and great conversations.",
    "Procrastination is just a fear of failure in disguise. Start today!",
    "The minimalist lifestyle is so liberating. Less stuff, more focus.",
    "Web3 isn't dead, it's just maturing. Builders are still building.",
  ];

  for (let i = 0; i < 22; i++) {
    const userId = MOCK_USERS[i % MOCK_USERS.length].id;
    const author = MOCK_USERS[i % MOCK_USERS.length];
    const hasImage = i % 4 === 0;
    
    threads.push({
      id: `t${i + 9}`,
      userId,
      author,
      content: genericContent[i],
      imageUrl: hasImage ? `https://picsum.photos/seed/thread${i+9}/800/600` : undefined,
      likesCount: Math.floor(Math.random() * 1000),
      repliesCount: Math.floor(Math.random() * 50),
      createdAt: new Date(Date.now() - (i + 4) * 1000 * 60 * 60 * 12).toISOString(),
      hasLiked: Math.random() > 0.5,
    });
  }

  return threads.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
};

export const MOCK_THREADS: Thread[] = generateMockThreads();

export const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: 'n1',
    type: 'like',
    userId: 'me',
    sender: MOCK_USERS[0],
    threadId: 't6',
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
  },
  {
    id: 'n3',
    type: 'comment',
    userId: 'me',
    sender: MOCK_USERS[2],
    threadId: 't6',
    content: 'Can\'t wait to see what\'s coming! Great job!',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(),
    isRead: false,
  },
  {
    id: 'n4',
    type: 'like',
    userId: 'me',
    sender: MOCK_USERS[3],
    threadId: 't6',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(),
    isRead: true,
  },
  {
    id: 'n5',
    type: 'follow',
    userId: 'me',
    sender: MOCK_USERS[4],
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    isRead: true,
  },
];
