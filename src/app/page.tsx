
import { Shell } from '@/components/layout/Shell';
import { ThreadComposer } from '@/components/threads/ThreadComposer';
import { ThreadCard } from '@/components/threads/ThreadCard';
import { MOCK_THREADS } from '@/lib/mock-data';

export default function Home() {
  return (
    <Shell>
      <div className="flex flex-col">
        <div className="px-4 py-6 border-b">
          <h1 className="text-2xl font-headline font-bold">Home</h1>
        </div>
        
        <ThreadComposer />
        
        <div className="flex flex-col">
          {MOCK_THREADS.map((thread) => (
            <ThreadCard key={thread.id} thread={thread} />
          ))}
        </div>
      </div>
    </Shell>
  );
}
