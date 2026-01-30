
import { Shell } from '@/components/layout/Shell';
import { Input } from '@/components/ui/input';
import { Search, TrendingUp } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { MOCK_USERS } from '@/lib/mock-data';

export default function SearchPage() {
  return (
    <Shell>
      <div className="flex flex-col p-4 space-y-6">
        <h1 className="text-2xl font-headline font-bold">Search</h1>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search" 
            className="pl-10 h-12 bg-muted/50 border-none rounded-2xl focus-visible:ring-primary"
          />
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            <h2 className="font-headline font-bold">Suggested for you</h2>
          </div>
          
          <div className="space-y-4">
            {MOCK_USERS.map((user) => (
              <div key={user.id} className="flex items-center justify-between p-2">
                <div className="flex gap-3">
                  <Avatar className="w-12 h-12 border">
                    <AvatarImage src={user.avatarUrl} />
                    <AvatarFallback>{user.displayName[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <span className="font-semibold text-sm">{user.username}</span>
                    <span className="text-muted-foreground text-sm">{user.displayName}</span>
                    <span className="text-sm mt-1">{user.followersCount.toLocaleString()} followers</span>
                  </div>
                </div>
                <Button variant={user.isFollowing ? "outline" : "default"} size="sm" className="rounded-lg h-8 px-5 font-semibold">
                  {user.isFollowing ? "Following" : "Follow"}
                </Button>
              </div>
            ))}
          </div>
        </div>
        
        <div className="space-y-4 pt-4">
          <h2 className="font-headline font-bold">Trending Topics</h2>
          <div className="flex flex-wrap gap-2">
            {['#NexusThreads', '#NextJS', '#Web3', '#Photography', '#AI', '#TypeScript'].map(tag => (
              <div key={tag} className="px-4 py-2 rounded-full border bg-muted/20 text-sm font-medium hover:bg-muted cursor-pointer transition-colors">
                {tag}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Shell>
  );
}
