'use server';

import { generateSocialPostTemplates } from '@/ai/flows/generate-social-post-templates';
import type { Design, DesignElement, Platform } from './types';
import { z } from 'zod';

const formSchema = z.object({
  prompt: z.string().min(10, 'Prompt must be at least 10 characters long.'),
  platform: z.enum(['instagram', 'linkedin', 'twitter', 'tiktok']),
});

export async function generatePostAction(
  prevState: any,
  formData: FormData
): Promise<{ design: Design | null; error: string | null }> {
  try {
    const validatedFields = formSchema.safeParse({
      prompt: formData.get('prompt'),
      platform: formData.get('platform'),
    });

    if (!validatedFields.success) {
      return {
        design: null,
        error: validatedFields.error.flatten().fieldErrors.prompt?.[0] || 'Invalid input.',
      };
    }
    
    const { prompt, platform } = validatedFields.data;

    const result = await generateSocialPostTemplates({ prompt, platform });

    if (!result || !result.imageUrl) {
      return { design: null, error: 'AI failed to generate an image. Please try again.' };
    }

    const elements: DesignElement[] = [
        {
          id: `text-${Date.now()}-1`,
          type: 'text',
          content: result.suggestedCaption,
          x: 40,
          y: 60,
          width: 300,
          fontSize: 24,
          color: '#FFFFFF',
          fontWeight: 600,
        },
        {
          id: `text-${Date.now()}-2`,
          type: 'text',
          content: result.suggestedHashtags,
          x: 40,
          y: 200,
          width: 250,
          fontSize: 16,
          color: '#FFFFFF',
          fontWeight: 400,
        },
         {
          id: `text-${Date.now()}-3`,
          type: 'text',
          content: result.suggestedCallToAction,
          x: 40,
          y: 300,
          width: 200,
          fontSize: 18,
          color: '#000000',
          fontWeight: 700,
        },
      ];

    const design: Design = {
      id: `design-${Date.now()}`,
      prompt,
      platform: platform as Platform,
      imageUrl: result.imageUrl,
      elements,
      createdAt: new Date().toISOString(),
    };

    return { design, error: null };
  } catch (error) {
    console.error('[GENERATE_POST_ACTION_ERROR]', error);
    return { design: null, error: 'An unexpected error occurred. Please try again later.' };
  }
}
