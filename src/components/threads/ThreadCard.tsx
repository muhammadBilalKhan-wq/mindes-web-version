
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
    <div className="border-b py-4 px-4 hover:bg-muted/30 transition-colors">
      <div className="flex gap-3">
        {/* Author Avatar Column */}
        <div className="flex-shrink-0">
          <Link href={`/profile/${thread.author.username}`}>
            <Avatar className="w-10 h-10 border">
              <AvatarImage src={thread.author.avatarUrl} alt={thread.author.displayName} />
              <AvatarFallback>{thread.author.displayName[0]}</AvatarFallback>
            </Avatar>
          </Link>
        </div>

        {/* Content Column */}
        <div className="flex-1 min-w-0 space-y-1.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <Link href={`/profile/${thread.author.username}`} className="font-semibold text-[15px] hover:underline">
                {thread.author.username}
              </Link>
              <span className="text-muted-foreground text-sm opacity-60">•</span>
              <span className="text-muted-foreground text-sm">
                {formatDistanceToNow(new Date(thread.createdAt), { addSuffix: true }).replace('about ', '')}
              </span>
            </div>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:bg-transparent">
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </div>

          <p className="text-[15px] leading-relaxed whitespace-pre-wrap text-foreground/90">
            {thread.content}
          </p>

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

          {/* Engagement Bar - Strictly Left Aligned */}
          <div className="flex items-center gap-4 pt-1.5">
            <button 
              onClick={toggleLike}
              className={cn(
                "flex items-center gap-x-1 transition-colors group py-1 rounded-md focus:outline-none",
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
              className="flex items-center gap-x-1 transition-colors group py-1 rounded-md text-muted-foreground hover:text-primary"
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
      </div>
    </div>
  );
}
