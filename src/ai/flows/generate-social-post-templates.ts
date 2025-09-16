// src/ai/flows/generate-social-post-templates.ts
'use server';
/**
 * @fileOverview Generates social media post templates based on user prompts.
 *
 * - generateSocialPostTemplates - A function that generates social media post templates.
 * - GenerateSocialPostTemplatesInput - The input type for the generateSocialPostTemplates function.
 * - GenerateSocialPostTemplatesOutput - The return type for the generateSocialPostTemplates function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSocialPostTemplatesInputSchema = z.object({
  prompt: z.string().describe('A prompt describing the desired social media post template.'),
  platform: z.enum(['instagram', 'linkedin', 'twitter', 'tiktok']).describe('The social media platform for the template.'),
});
export type GenerateSocialPostTemplatesInput = z.infer<typeof GenerateSocialPostTemplatesInputSchema>;

const GenerateSocialPostTemplatesOutputSchema = z.object({
  imageUrl: z.string().describe('The URL of the generated social media post template image.'),
  suggestedCaption: z.string().describe('A suggested caption for the social media post.'),
  suggestedHashtags: z.string().describe('Suggested hashtags for the social media post.'),
  suggestedCallToAction: z.string().describe('A suggested call to action for the social media post.'),
});
export type GenerateSocialPostTemplatesOutput = z.infer<typeof GenerateSocialPostTemplatesOutputSchema>;

export async function generateSocialPostTemplates(input: GenerateSocialPostTemplatesInput): Promise<GenerateSocialPostTemplatesOutput> {
  return generateSocialPostTemplatesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSocialPostTemplatesPrompt',
  input: {schema: GenerateSocialPostTemplatesInputSchema},
  output: {schema: GenerateSocialPostTemplatesOutputSchema},
  prompt: `You are a social media expert. Generate a social media post template for {{platform}} based on the following prompt: {{prompt}}.

Image: {{media}}

Also, provide a suggested caption, some relevant hashtags, and a call to action.

Output in JSON format.`, //TODO: The image part is not yet implemented
});

const generateSocialPostTemplatesFlow = ai.defineFlow(
  {
    name: 'generateSocialPostTemplatesFlow',
    inputSchema: GenerateSocialPostTemplatesInputSchema,
    outputSchema: GenerateSocialPostTemplatesOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: input.prompt + ` for ${input.platform}`,
    });
    const result = await prompt({
      ...input,
      media,
    });
    return {
      ...result.output,
      imageUrl: media.url,
    };
  }
);
