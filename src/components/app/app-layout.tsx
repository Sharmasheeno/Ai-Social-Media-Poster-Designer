'use client';

import { useState, useCallback, useEffect } from 'react';
import type { Design, DesignElement } from '@/lib/types';
import EditorCanvas from './editor-canvas';
import GeneratorForm from './generator-form';
import StyleToolbar from './style-toolbar';
import { Logo } from './logo';
import { useDesigns } from '@/hooks/use-designs';
import { useToast } from '@/hooks/use-toast';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LayoutTemplate, Images } from 'lucide-react';
import Gallery from './gallery';
import { Skeleton } from '../ui/skeleton';

const initialDesign: Design = {
  id: `design-initial-${Date.now()}`,
  prompt: 'A vibrant abstract design to inspire creativity.',
  platform: 'instagram',
  imageUrl: PlaceHolderImages[0]?.imageUrl || 'https://picsum.photos/seed/42/1080/1080',
  elements: [
    {
      id: 'text-initial-1',
      type: 'text',
      content: 'Welcome to Gemini Social Canvas',
      x: 50,
      y: 490,
      width: 400,
      fontSize: 48,
      color: '#FFFFFF',
      fontWeight: 700,
    },
    {
      id: 'text-initial-2',
      type: 'text',
      content: 'Start by describing your idea on the left!',
      x: 50,
      y: 600,
      width: 300,
      fontSize: 24,
      color: '#FFFFFF',
      fontWeight: 400,
    }
  ],
  createdAt: new Date().toISOString(),
};

export default function AppLayout() {
  const [currentDesign, setCurrentDesign] = useState<Design | null>(null);
  const [selectedElementId, setSelectedElementId] = useState<string | null>(null);
  const { saveDesign } = useDesigns();
  const { toast } = useToast();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    setCurrentDesign(initialDesign);
  }, []);

  const handleDesignGenerated = useCallback((design: Design) => {
    setCurrentDesign(design);
    setSelectedElementId(null);
  }, []);
  
  const handleLoadDesign = useCallback((design: Design) => {
    setCurrentDesign(design);
    setSelectedElementId(null);
    toast({ title: 'Design Loaded', description: 'You can now edit the loaded design.' });
  }, [toast]);

  const handleUpdateElement = useCallback((id: string, content: string) => {
    setCurrentDesign(prev => {
      if (!prev) return null;
      return {
        ...prev,
        elements: prev.elements.map(el => el.id === id ? { ...el, content } : el),
      };
    });
  }, []);

  const handleUpdateElementStyle = useCallback((id: string, properties: Partial<DesignElement>) => {
    setCurrentDesign(prev => {
        if (!prev) return null;
        return {
            ...prev,
            elements: prev.elements.map(el => el.id === id ? { ...el, ...properties } : el),
        };
    });
  }, []);

  const handleSaveDesign = useCallback(() => {
    if (currentDesign) {
      saveDesign(currentDesign);
      toast({
        title: 'Design Saved!',
        description: 'Your masterpiece is safe in the gallery.',
      });
    }
  }, [currentDesign, saveDesign, toast]);

  if (!isMounted) {
    return (
      <div className="flex h-screen w-screen items-center justify-center">
        <div className="flex items-center gap-4">
          <Skeleton className="h-12 w-12 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-[250px]" />
            <Skeleton className="h-4 w-[200px]" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-screen grid grid-cols-[380px_1fr] bg-muted/20">
      <aside className="flex flex-col bg-card border-r">
        <header className="p-4 border-b">
          <Logo />
        </header>
        <Tabs defaultValue="generator" className="flex flex-col flex-1">
          <TabsList className="grid w-full grid-cols-2 m-2">
            <TabsTrigger value="generator"><LayoutTemplate className="w-4 h-4 mr-2"/>Generator</TabsTrigger>
            <TabsTrigger value="gallery"><Images className="w-4 h-4 mr-2"/>Gallery</TabsTrigger>
          </TabsList>
          <TabsContent value="generator" className="flex-1">
            <GeneratorForm onDesignGenerated={handleDesignGenerated} />
          </TabsContent>
          <TabsContent value="gallery" className="flex-1 overflow-hidden">
            <Gallery onLoadDesign={handleLoadDesign} />
          </TabsContent>
        </Tabs>
      </aside>

      <main className="flex flex-col overflow-hidden">
        <div className="p-4">
          <StyleToolbar 
            selectedElement={currentDesign?.elements.find(el => el.id === selectedElementId)}
            onUpdateElement={handleUpdateElementStyle}
            onSave={handleSaveDesign}
            currentDesign={currentDesign}
          />
        </div>
        <Separator />
        {currentDesign ? (
          <EditorCanvas
            design={currentDesign}
            selectedElementId={selectedElementId}
            onSelectElement={setSelectedElementId}
            onUpdateElement={handleUpdateElement}
          />
        ) : (
          <div className="flex-1 flex items-center justify-center bg-muted/50">
            <p className="text-muted-foreground">Generate a design to get started</p>
          </div>
        )}
      </main>
    </div>
  );
}
