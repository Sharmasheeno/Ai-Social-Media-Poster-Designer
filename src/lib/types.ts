export type DesignElement = {
  id: string;
  type: 'text';
  content: string;
  x: number;
  y: number;
  width: number;
  fontSize: number;
  color: string;
  fontWeight: 400 | 500 | 600 | 700;
  isEditing?: boolean;
};

export type Design = {
  id: string;
  prompt: string;
  platform: 'instagram' | 'linkedin' | 'twitter' | 'tiktok';
  imageUrl: string;
  elements: DesignElement[];
  createdAt: string;
};

export type Platform = 'instagram' | 'linkedin' | 'twitter' | 'tiktok';

export const platformOptions: { value: Platform; label: string; width: number; height: number }[] = [
  { value: 'instagram', label: 'Instagram Post (1:1)', width: 1080, height: 1080 },
  { value: 'twitter', label: 'Twitter/X Post (16:9)', width: 1200, height: 675 },
  { value: 'linkedin', label: 'LinkedIn Post (1.91:1)', width: 1200, height: 628 },
  { value: 'tiktok', label: 'TikTok Cover (9:16)', width: 1080, height: 1920 },
];
