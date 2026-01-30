'use server';

/**
 * @fileOverview A flow that filters unwanted words from comments using LLM-powered filtering.
 *
 * - filterUnwantedWords - A function that handles the filtering of unwanted words in comments.
 * - FilterUnwantedWordsInput - The input type for the filterUnwantedWords function.
 * - FilterUnwantedWordsOutput - The return type for the filterUnwantedWords function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FilterUnwantedWordsInputSchema = z.object({
  comment: z
    .string()
    .describe('The comment to be filtered for unwanted words.'),
});
export type FilterUnwantedWordsInput = z.infer<typeof FilterUnwantedWordsInputSchema>;

const FilterUnwantedWordsOutputSchema = z.object({
  filteredComment: z
    .string()
    .describe('The comment after filtering unwanted words.'),
  isClean: z.boolean().describe('Whether the comment is clean or not'),
});
export type FilterUnwantedWordsOutput = z.infer<typeof FilterUnwantedWordsOutputSchema>;

export async function filterUnwantedWords(input: FilterUnwantedWordsInput): Promise<FilterUnwantedWordsOutput> {
  return filterUnwantedWordsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'filterUnwantedWordsPrompt',
  input: {schema: FilterUnwantedWordsInputSchema},
  output: {schema: FilterUnwantedWordsOutputSchema},
  prompt: `You are a content moderation AI that filters out unwanted words from comments.

  Analyze the following comment and determine if it contains any offensive, inappropriate, or harmful language.
  If unwanted words are found, replace them with asterisks (*).
  Return the filtered comment and a boolean indicating whether the comment is clean or not.

  Comment: {{{comment}}}
  `,
});

const filterUnwantedWordsFlow = ai.defineFlow(
  {
    name: 'filterUnwantedWordsFlow',
    inputSchema: FilterUnwantedWordsInputSchema,
    outputSchema: FilterUnwantedWordsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
