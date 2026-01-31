"use client";

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ThumbsUp, MessageCircle, MoreHorizontal } from 'lucide-react';
import { Thread } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { formatDistanceToNow } from 'date-fns';
import { cn } from '@/lib/utils';

interface ThreadCardProps {
  thread: Thread;
}

export function ThreadCard({ thread }: ThreadCardProps) {
  const [isLiked, setIsLiked] = useState(thread.hasLiked);
  const [likesCount, setLikesCount] = useState(thread.likesCount);

  const toggleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsLiked(!isLiked);
    setLikesCount(prev => isLiked ? prev - 1 : prev + 1);
  };

  return (
    <div className="bg-card border rounded-xl p-4 sm:p-5 text-card-foreground shadow-sm mb-4 last:mb-0 transition-shadow hover:shadow-md">
      {/* Header: Avatar, Username, and Timestamp */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <Link href={`/profile/${thread.author.username}`}>
            <Avatar className="w-10 h-10 border">
              <AvatarImage src={thread.author.avatarUrl} alt={thread.author.displayName} />
              <AvatarFallback>{thread.author.displayName[0]}</AvatarFallback>
            </Avatar>
          </Link>
          <div className="flex flex-col">
            <Link href={`/profile/${thread.author.username}`} className="font-semibold text-[15px] hover:underline leading-tight">
              {thread.author.username}
            </Link>
            <p className="text-muted-foreground text-xs leading-tight">
              {formatDistanceToNow(new Date(thread.createdAt), { addSuffix: true }).replace('about ', '')}
            </p>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:bg-muted/50 rounded-full">
          <MoreHorizontal className="w-4 h-4" />
        </Button>
      </div>

      {/* Body: Content Text */}
      <div className="space-y-3">
        <p className="text-[15px] leading-relaxed whitespace-pre-wrap text-foreground/90">
          {thread.content}
        </p>

        {/* Media: Image/Video */}
        {thread.imageUrl && (
          <div className="relative aspect-video w-full overflow-hidden rounded-xl border mt-2">
            <Image 
              src={thread.imageUrl} 
              alt="Post attachment" 
              fill 
              className="object-cover"
            />
          </div>
        )}
      </div>

      {/* Footer: Engagement Bar - Perfectly Centered Icons and Counts */}
      <div className="flex items-center gap-6 pt-3 mt-1 border-t border-border/50">
        <button 
          onClick={toggleLike}
          className={cn(
            "flex items-center gap-x-1.5 transition-colors group py-1 rounded-md focus:outline-none",
            isLiked ? "text-primary" : "text-muted-foreground hover:text-primary"
          )}
        >
          <ThumbsUp className={cn("w-5 h-5 group-active:scale-125 transition-transform", isLiked && "fill-current")} />
          {likesCount > 0 && (
            <span className="text-[13px] font-medium tabular-nums leading-none flex items-center h-5">
              {likesCount}
            </span>
          )}
        </button>

        <Link 
          href={`/thread/${thread.id}`}
          className="flex items-center gap-x-1.5 transition-colors group py-1 rounded-md text-muted-foreground hover:text-primary"
        >
          <MessageCircle className="w-5 h-5" />
          {thread.repliesCount > 0 && (
            <span className="text-[13px] font-medium tabular-nums leading-none flex items-center h-5">
              {thread.repliesCount}
            </span>
          )}
        </Link>
      </div>
    </div>
  );
}
