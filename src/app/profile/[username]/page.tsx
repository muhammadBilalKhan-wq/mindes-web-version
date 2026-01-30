
import { Shell } from '@/components/layout/Shell';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ThreadCard } from '@/components/threads/ThreadCard';
import { MOCK_CURRENT_USER, MOCK_THREADS } from '@/lib/mock-data';
import { Share2, Link as LinkIcon, Instagram } from 'lucide-react';

export default function ProfilePage({ params }: { params: { username: string } }) {
  // In a real app, fetch user by params.username
  const user = MOCK_CURRENT_USER;

  return (
    <Shell>
      <div className="flex flex-col">
        <div className="p-6 space-y-6">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <h1 className="text-2xl font-headline font-bold">{user.displayName}</h1>
              <p className="font-medium">{user.username}</p>
            </div>
            <Avatar className="w-20 h-20 border-2">
              <AvatarImage src={user.avatarUrl} />
              <AvatarFallback>{user.displayName[0]}</AvatarFallback>
            </Avatar>
          </div>
          
          <div className="space-y-4">
            <p className="text-[15px] leading-relaxed whitespace-pre-wrap">
              {user.bio}
            </p>
            
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span>{user.followersCount.toLocaleString()} followers</span>
              <a href="#" className="hover:underline flex items-center gap-1">
                <LinkIcon className="w-3 h-3" />
                nexus-threads.io/johndoe
              </a>
            </div>
          </div>

          <div className="flex gap-2 w-full">
            <Button className="flex-1 rounded-xl font-bold" variant="outline">Edit Profile</Button>
            <Button className="flex-1 rounded-xl font-bold" variant="outline">Share Profile</Button>
          </div>
        </div>

        <Tabs defaultValue="threads" className="w-full">
          <TabsList className="w-full justify-around h-12 rounded-none border-b bg-transparent">
            <TabsTrigger value="threads" className="flex-1 rounded-none border-b-2 border-transparent data-[state=active]:border-foreground data-[state=active]:bg-transparent shadow-none">Threads</TabsTrigger>
            <TabsTrigger value="replies" className="flex-1 rounded-none border-b-2 border-transparent data-[state=active]:border-foreground data-[state=active]:bg-transparent shadow-none">Replies</TabsTrigger>
            <TabsTrigger value="reposts" className="flex-1 rounded-none border-b-2 border-transparent data-[state=active]:border-foreground data-[state=active]:bg-transparent shadow-none">Reposts</TabsTrigger>
          </TabsList>
          
          <TabsContent value="threads" className="mt-0">
            {MOCK_THREADS.filter(t => t.userId === 'user1' || t.userId === 'me').map((thread) => (
              <ThreadCard key={thread.id} thread={thread} />
            ))}
          </TabsContent>
          <TabsContent value="replies" className="p-12 text-center text-muted-foreground">
            No replies yet.
          </TabsContent>
          <TabsContent value="reposts" className="p-12 text-center text-muted-foreground">
            No reposts yet.
          </TabsContent>
        </Tabs>
      </div>
    </Shell>
  );
}
