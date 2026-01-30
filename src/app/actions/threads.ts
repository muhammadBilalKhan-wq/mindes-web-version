
'use server';

import { filterUnwantedWords } from '@/ai/flows/filter-unwanted-comments';
import { revalidatePath } from 'next/cache';

export async function createThread(formData: FormData) {
  const content = formData.get('content') as string;
  if (!content) return { error: 'Content is required' };

  // In a real app, save to DB here
  console.log('Thread created:', content);
  
  revalidatePath('/');
  return { success: true };
}

export async function postComment(threadId: string, content: string) {
  if (!content) return { error: 'Comment cannot be empty' };

  // Use GenAI to filter unwanted words
  const moderation = await filterUnwantedWords({ comment: content });
  
  const finalContent = moderation.filteredComment;
  const isClean = moderation.isClean;

  // In a real app, save to DB here
  console.log(`Comment posted to thread ${threadId}:`, finalContent, 'Clean:', isClean);
  
  revalidatePath(`/thread/${threadId}`);
  
  return { 
    success: true, 
    content: finalContent,
    wasModerated: !isClean 
  };
}
