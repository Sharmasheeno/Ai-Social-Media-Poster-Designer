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
import { platformOptions } from '@/lib/types';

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

const textGenerationPrompt = ai.definePrompt({
  name: 'socialMediaTextPrompt',
  input: {
    schema: z.object({
      platform: GenerateSocialPostTemplatesInputSchema.shape.platform,
      prompt: GenerateSocialPostTemplatesInputSchema.shape.prompt,
    }),
  },
  output: {
    schema: z.object({
      suggestedCaption: z.string().describe('A suggested caption for the social media post.'),
      suggestedHashtags: z.string().describe('Suggested hashtags for the social media post.'),
      suggestedCallToAction: z.string().describe('A suggested call to action for the social media post.'),
    }),
  },
  prompt: `You are a social media expert. Generate a suggested caption, some relevant hashtags, and a call to action for a social media post for the {{{platform}}} platform based on the following prompt: '{{{prompt}}}'.`
});

const generateSocialPostTemplatesFlow = ai.defineFlow(
  {
    name: 'generateSocialPostTemplatesFlow',
    inputSchema: GenerateSocialPostTemplatesInputSchema,
    outputSchema: GenerateSocialPostTemplatesOutputSchema,
  },
  async (input) => {
    // Using placeholder image instead of Imagen API
    const platformConfig = platformOptions.find(p => p.value === input.platform) || platformOptions[0];
    const seed = Math.floor(Math.random() * 1000);
    const imageUrl = `https://picsum.photos/seed/${seed}/${platformConfig.width}/${platformConfig.height}`;

    const {output} = await textGenerationPrompt(input);
    
    if (!output) {
      throw new Error('Text generation failed');
    }

    return {
      ...output,
      imageUrl,
    };
  }
);
