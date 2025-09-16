'use client';

import Image from 'next/image';
import { useDesigns } from '@/hooks/use-designs';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Loader, Trash2 } from 'lucide-react';
import type { Design } from '@/lib/types';

interface GalleryProps {
    onLoadDesign: (design: Design) => void;
}

export default function Gallery({ onLoadDesign }: GalleryProps) {
  const { designs, deleteDesign } = useDesigns();

  return (
    <div className="flex flex-col h-full">
        <h2 className="text-lg font-semibold p-4">My Designs</h2>
        <ScrollArea className="flex-1">
            <div className="p-4 pt-0 grid gap-4">
                {designs.length === 0 ? (
                    <p className="text-sm text-muted-foreground text-center">No saved designs yet. Create one!</p>
                ) : (
                    designs.map((design) => (
                        <Card key={design.id} className="overflow-hidden">
                             <div className="relative aspect-video">
                                <Image src={design.imageUrl} alt={design.prompt} fill className="object-cover" />
                            </div>
                            <CardHeader className="p-4">
                                <CardTitle className="text-sm font-medium truncate">{design.prompt}</CardTitle>
                            </CardHeader>
                            <CardFooter className="p-4 pt-0 flex justify-between">
                                <Button size="sm" variant="ghost" onClick={() => onLoadDesign(design)}>
                                    <Loader className="mr-2 h-4 w-4" />
                                    Load
                                </Button>
                                <Button size="sm" variant="destructive" onClick={() => deleteDesign(design.id)}>
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </CardFooter>
                        </Card>
                    ))
                )}
            </div>
        </ScrollArea>
    </div>
  );
}
