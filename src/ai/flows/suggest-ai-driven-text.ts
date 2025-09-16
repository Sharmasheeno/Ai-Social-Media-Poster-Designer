'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting AI-driven text for captions, hashtags, and calls-to-action based on a prompt.
 *
 * It includes:
 * - `suggestAiDrivenText`: The main function to generate text suggestions.
 * - `SuggestAiDrivenTextInput`: The input type for the function.
 * - `SuggestAiDrivenTextOutput`: The output type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestAiDrivenTextInputSchema = z.object({
  prompt: z.string().describe('The prompt to generate text suggestions from.'),
});
export type SuggestAiDrivenTextInput = z.infer<typeof SuggestAiDrivenTextInputSchema>;

const SuggestAiDrivenTextOutputSchema = z.object({
  caption: z.string().describe('The generated caption.'),
  hashtags: z.string().describe('The generated hashtags.'),
  callToAction: z.string().describe('The generated call to action.'),
});
export type SuggestAiDrivenTextOutput = z.infer<typeof SuggestAiDrivenTextOutputSchema>;

export async function suggestAiDrivenText(
  input: SuggestAiDrivenTextInput
): Promise<SuggestAiDrivenTextOutput> {
  return suggestAiDrivenTextFlow(input);
}

const suggestAiDrivenTextPrompt = ai.definePrompt({
  name: 'suggestAiDrivenTextPrompt',
  input: {schema: SuggestAiDrivenTextInputSchema},
  output: {schema: SuggestAiDrivenTextOutputSchema},
  prompt: `You are an AI social media expert. Generate a caption, some hashtags, and a call to action, for social media posts based on the following prompt: {{{prompt}}}. Return the result in JSON format.`,
});

const suggestAiDrivenTextFlow = ai.defineFlow(
  {
    name: 'suggestAiDrivenTextFlow',
    inputSchema: SuggestAiDrivenTextInputSchema,
    outputSchema: SuggestAiDrivenTextOutputSchema,
  },
  async input => {
    const {output} = await suggestAiDrivenTextPrompt(input);
    return output!;
  }
);
