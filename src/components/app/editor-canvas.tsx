'use client';

import Image from 'next/image';
import type { Design, DesignElement, Platform } from '@/lib/types';
import { platformOptions } from '@/lib/types';
import EditableText from './editable-text';
import { cn } from '@/lib/utils';

interface EditorCanvasProps {
  design: Design;
  selectedElementId: string | null;
  onSelectElement: (id: string | null) => void;
  onUpdateElement: (id: string, content: string) => void;
}

export default function EditorCanvas({ design, selectedElementId, onSelectElement, onUpdateElement }: EditorCanvasProps) {
  const platform = platformOptions.find(p => p.value === design.platform) || platformOptions[0];

  return (
    <div 
      className="flex-1 flex items-center justify-center bg-muted/50 p-4 overflow-auto"
      onClick={() => onSelectElement(null)}
    >
      <div
        className={cn(
          'relative bg-card shadow-2xl overflow-hidden',
        )}
        style={{
            aspectRatio: `${platform.width} / ${platform.height}`,
            width: '100%',
            maxWidth: `${platform.width / 2}px`, // Display at a smaller size for editing
        }}
      >
        <Image
          src={design.imageUrl}
          alt={design.prompt}
          fill
          priority
          className="object-cover pointer-events-none"
          data-ai-hint="social media background"
        />
        {design.elements.map((element) => (
          <EditableText
            key={element.id}
            element={element}
            onUpdate={onUpdateElement}
            onClick={onSelectElement}
            isSelected={selectedElementId === element.id}
          />
        ))}
      </div>
    </div>
  );
}
