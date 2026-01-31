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
    <div className="bg-card border rounded-xl p-4 sm:p-5 text-card-foreground shadow-sm w-full">
      <div className="flex gap-3">
        {/* Left: Avatar Column */}
        <div className="flex flex-col items-center flex-shrink-0">
          <Link href={`/profile/${thread.author.username}`}>
            <Avatar className="w-10 h-10 border">
              <AvatarImage src={thread.author.avatarUrl} alt={thread.author.displayName} />
              <AvatarFallback>{thread.author.displayName[0]}</AvatarFallback>
            </Avatar>
          </Link>
          {/* Below avatar: Clean space */}
        </div>

        {/* Right: Content Column */}
        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex items-start justify-between mb-1">
            <div className="flex items-center gap-2">
              <Link href={`/profile/${thread.author.username}`} className="font-semibold text-[15px] hover:underline leading-tight">
                {thread.author.username}
              </Link>
              <span className="text-muted-foreground text-xs leading-tight">
                {formatDistanceToNow(new Date(thread.createdAt), { addSuffix: true }).replace('about ', '')}
              </span>
            </div>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:bg-muted/50 rounded-full -mt-1 -mr-2">
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </div>

          {/* Body */}
          <div className="space-y-3">
            <p className="text-[15px] leading-relaxed whitespace-pre-wrap text-foreground/90">
              {thread.content}
            </p>

            {/* Media */}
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

          {/* Engagement Bar */}
          <div className="flex items-center gap-6 pt-3 mt-1">
            <button 
              onClick={toggleLike}
              className={cn(
                "flex items-center gap-x-1.5 transition-colors group focus:outline-none",
                isLiked ? "text-primary" : "text-muted-foreground hover:text-primary"
              )}
            >
              <ThumbsUp className={cn("w-[18px] h-[18px] group-active:scale-125 transition-transform", isLiked && "fill-current")} />
              <span className="text-[13px] font-medium tabular-nums leading-none">
                {likesCount}
              </span>
            </button>

            <Link 
              href={`/thread/${thread.id}`}
              className="flex items-center gap-x-1.5 transition-colors group text-muted-foreground hover:text-primary"
            >
              <MessageCircle className="w-[18px] h-[18px]" />
              <span className="text-[13px] font-medium tabular-nums leading-none">
                {thread.repliesCount}
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
