"use client"

import * as React from "react"
import { Shell } from '@/components/layout/Shell';
import { ThreadCard } from '@/components/threads/ThreadCard';
import { MOCK_THREADS } from '@/lib/mock-data';

export default function Feed() {
  const scrollRef = React.useRef<HTMLDivElement>(null);

  // This function is now attached directly to the scrollable div.
  // It only triggers on keyboard events when the feed is focused.
  const handleKeyDown = React.useCallback((e: React.KeyboardEvent<HTMLDivElement>) => {
    const scrollEl = e.currentTarget;
    let scrollAmount = 0;

    // Check for keys that should trigger a scroll
    if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp'].includes(e.key)) {
      // Prevent the default "jump" scroll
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

      // Use scrollBy to trigger a scroll. The 'scroll-smooth' class will animate it.
      scrollEl.scrollBy({
        top: scrollAmount,
      });
    }
  }, []);

  // On component mount, focus the scrollable div so it can receive keyboard events.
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
            tabIndex={-1} // Makes the div focusable programmatically
            onKeyDown={handleKeyDown} // Attach the keyboard handler
            className="h-screen w-full overflow-y-auto no-scrollbar scroll-smooth focus:outline-none"
        >
            <div className="flex flex-col items-center py-24">
            {MOCK_THREADS.map((thread) => (
                <div key={thread.id} className="my-8">
                  <ThreadCard thread={thread} />
                </div>
            ))}
            </div>
        </div>
      </Shell>
    </>
  );
}
