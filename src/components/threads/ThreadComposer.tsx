
"use client";

import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Image as ImageIcon, Plus } from 'lucide-react';
import { MOCK_CURRENT_USER } from '@/lib/mock-data';

export function ThreadComposer() {
  const [content, setContent] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    // Handle submission logic here
    setContent('');
    setIsFocused(false);
  };

  return (
    <div className="border-b bg-card">
      <form onSubmit={handleSubmit} className="p-4 space-y-4">
        <div className="flex gap-4">
          <Avatar className="w-10 h-10 border">
            <AvatarImage src={MOCK_CURRENT_USER.avatarUrl} />
            <AvatarFallback>{MOCK_CURRENT_USER.displayName[0]}</AvatarFallback>
          </Avatar>
          
          <div className="flex-1 space-y-3">
            <Textarea
              placeholder="What's on your mind?"
              className="min-h-[40px] border-none focus-visible:ring-0 p-0 text-lg resize-none placeholder:text-muted-foreground bg-transparent"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              onFocus={() => setIsFocused(true)}
            />
            
            {isFocused && (
              <div className="flex items-center justify-between pt-2">
                <div className="flex gap-2">
                  <Button type="button" variant="ghost" size="icon" className="rounded-full text-muted-foreground">
                    <ImageIcon className="w-5 h-5" />
                  </Button>
                </div>
                <Button 
                  disabled={!content.trim()} 
                  className="rounded-full px-6 font-semibold"
                >
                  Post
                </Button>
              </div>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}
