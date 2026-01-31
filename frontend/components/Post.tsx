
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

interface PostProps {
  thread: Thread;
}

export function Post({ thread }: PostProps) {
  const [isLiked, setIsLiked] = useState(thread.hasLiked);
  const [likesCount, setLikesCount] = useState(thread.likesCount);

  const toggleLike = () => {
    setIsLiked(!isLiked);
    setLikesCount(prev => isLiked ? prev - 1 : prev + 1);
  };

  return (
    <div className="bg-card border rounded-lg p-4 sm:p-5 text-card-foreground shadow-sm">
      {/* Post Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <Link href={`/profile/${thread.author.username}`}>
            <Avatar className="w-11 h-11 border">
              <AvatarImage src={thread.author.avatarUrl} alt={thread.author.displayName} />
              <AvatarFallback>{thread.author.displayName[0]}</AvatarFallback>
            </Avatar>
          </Link>
          <div>
            <Link href={`/profile/${thread.author.username}`} className="font-semibold text-base hover:underline">
              {thread.author.username}
            </Link>
            <p className="text-muted-foreground text-sm">
              {formatDistanceToNow(new Date(thread.createdAt), { addSuffix: true }).replace('about ', '')}
            </p>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground">
          <MoreHorizontal className="w-5 h-5" />
        </Button>
      </div>

      {/* Post Body */}
      <p className="text-[15px] leading-relaxed whitespace-pre-wrap mb-4">
        {thread.content}
      </p>

      {/* Post Media */}
      {thread.imageUrl && (
        <div className="relative aspect-video w-full overflow-hidden rounded-lg border my-4">
          <Image 
            src={thread.imageUrl} 
            alt="Post attachment" 
            fill 
            className="object-cover"
          />
        </div>
      )}

      {/* Post Footer */}
      <div className="flex items-center gap-6 pt-2 border-t border-border">
        <button 
          onClick={toggleLike}
          className={cn(
            "flex items-center gap-x-1.5 text-sm font-medium transition-colors group px-1 py-1 rounded-md hover:bg-muted/50 focus:outline-none",
            isLiked ? "text-primary" : "text-muted-foreground hover:text-primary"
          )}
        >
          <ThumbsUp className={cn("w-5 h-5 group-active:scale-125 transition-transform", isLiked && "fill-current")} />
          {likesCount > 0 && (
            <span className="tabular-nums leading-none flex items-center h-5">
              {likesCount}
            </span>
          )}
        </button>

        <Link 
          href={`/thread/${thread.id}`}
          className="flex items-center gap-x-1.5 text-sm font-medium text-muted-foreground hover:text-primary transition-colors px-1 py-1 rounded-md hover:bg-muted/50"
        >
          <MessageCircle className="w-5 h-5" />
          {thread.repliesCount > 0 && (
            <span className="tabular-nums leading-none flex items-center h-5">
              {thread.repliesCount}
            </span>
          )}
        </Link>
      </div>
    </div>
  );
}
