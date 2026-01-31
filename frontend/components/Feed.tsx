"use client"

import * as React from "react"
import { Shell } from '@/components/layout/Shell';
import { ThreadCard } from '@/components/threads/ThreadCard';
import { MOCK_THREADS } from '@/lib/mock-data';

export default function Feed() {
  const scrollRef = React.useRef<HTMLDivElement>(null);

  const handleKeyDown = React.useCallback((e: React.KeyboardEvent<HTMLDivElement>) => {
    const scrollEl = e.currentTarget;
    let scrollAmount = 0;

    if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp'].includes(e.key)) {
      e.preventDefault();

      if (e.key === 'ArrowDown') {
        scrollAmount = 120;
      } else if (e.key === 'ArrowUp') {
        scrollAmount = -120;
      } else if (e.key === 'PageDown') {
        scrollAmount = scrollEl.clientHeight * 0.9;
      } else if (e.key === 'PageUp') {
        scrollAmount = -scrollEl.clientHeight * 0.9;
      }

      scrollEl.scrollBy({
        top: scrollAmount,
      });
    }
  }, []);

  React.useEffect(() => {
    scrollRef.current?.focus();
  }, []);

  return (
    <>
      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
      <Shell>
        <div 
            ref={scrollRef}
            tabIndex={-1}
            onKeyDown={handleKeyDown}
            className="h-screen w-full overflow-y-auto no-scrollbar scroll-smooth focus:outline-none"
        >
            <div className="flex flex-col py-24 px-4 sm:px-6 gap-6 max-w-2xl mx-auto">
              {MOCK_THREADS.map((thread) => (
                  <ThreadCard key={thread.id} thread={thread} />
              ))}
            </div>
        </div>
      </Shell>
    </>
  );
}
