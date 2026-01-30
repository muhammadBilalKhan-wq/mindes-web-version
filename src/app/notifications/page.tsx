
import { Shell } from '@/components/layout/Shell';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Heart, UserPlus, MessageCircle } from 'lucide-react';
import { MOCK_NOTIFICATIONS } from '@/lib/mock-data';
import { formatDistanceToNow } from 'date-fns';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function NotificationsPage() {
  return (
    <Shell>
      <div className="flex flex-col">
        <div className="px-4 py-6">
          <h1 className="text-2xl font-headline font-bold">Activity</h1>
        </div>

        <Tabs defaultValue="all" className="w-full">
          <TabsList className="w-full justify-start h-12 rounded-none border-b bg-transparent px-4 gap-4 overflow-x-auto no-scrollbar">
            <TabsTrigger value="all" className="rounded-full data-[state=active]:bg-foreground data-[state=active]:text-background">All</TabsTrigger>
            <TabsTrigger value="follows" className="rounded-full data-[state=active]:bg-foreground data-[state=active]:text-background">Follows</TabsTrigger>
            <TabsTrigger value="likes" className="rounded-full data-[state=active]:bg-foreground data-[state=active]:text-background">Likes</TabsTrigger>
            <TabsTrigger value="replies" className="rounded-full data-[state=active]:bg-foreground data-[state=active]:text-background">Replies</TabsTrigger>
          </TabsList>
          
          <TabsContent value="all" className="mt-0">
            {MOCK_NOTIFICATIONS.map((notif) => (
              <div key={notif.id} className="flex gap-4 p-4 border-b hover:bg-muted/30 transition-colors">
                <div className="relative">
                  <Avatar className="w-10 h-10 border">
                    <AvatarImage src={notif.sender.avatarUrl} />
                    <AvatarFallback>{notif.sender.displayName[0]}</AvatarFallback>
                  </Avatar>
                  <div className="absolute -bottom-1 -right-1 p-1 rounded-full bg-background border">
                    {notif.type === 'like' && <Heart className="w-3 h-3 text-accent fill-current" />}
                    {notif.type === 'follow' && <UserPlus className="w-3 h-3 text-blue-500" />}
                    {notif.type === 'comment' && <MessageCircle className="w-3 h-3 text-primary" />}
                  </div>
                </div>
                
                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <span className="font-semibold">{notif.sender.username}</span>
                    <span className="text-muted-foreground">
                      {notif.type === 'like' && 'liked your thread'}
                      {notif.type === 'follow' && 'followed you'}
                      {notif.type === 'comment' && 'replied to your thread'}
                    </span>
                    <span className="text-muted-foreground text-xs">• {formatDistanceToNow(new Date(notif.createdAt))} ago</span>
                  </div>
                  {notif.content && (
                    <p className="text-sm text-muted-foreground line-clamp-2 italic">"{notif.content}"</p>
                  )}
                </div>
              </div>
            ))}
          </TabsContent>
          <TabsContent value="follows" className="p-8 text-center text-muted-foreground">
            No new follows yet.
          </TabsContent>
          <TabsContent value="likes" className="p-8 text-center text-muted-foreground">
            No new likes yet.
          </TabsContent>
          <TabsContent value="replies" className="p-8 text-center text-muted-foreground">
             No new replies yet.
          </TabsContent>
        </Tabs>
      </div>
    </Shell>
  );
}
