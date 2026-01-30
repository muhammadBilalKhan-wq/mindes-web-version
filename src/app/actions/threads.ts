
'use server';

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

  // Moderation logic removed as GenAI is no longer used
  console.log(`Comment posted to thread ${threadId}:`, content);
  
  revalidatePath(`/thread/${threadId}`);
  
  return { 
    success: true, 
    content: content,
    wasModerated: false 
  };
}
