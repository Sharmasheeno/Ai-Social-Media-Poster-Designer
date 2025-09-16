'use client';

import { DesignElement } from '@/lib/types';
import { cn } from '@/lib/utils';
import { useEffect, useRef } from 'react';

interface EditableTextProps {
  element: DesignElement;
  onUpdate: (id: string, content: string) => void;
  onClick: (id:string) => void;
  isSelected: boolean;
}

export default function EditableText({ element, onUpdate, onClick, isSelected }: EditableTextProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isSelected && ref.current) {
        ref.current.focus();
    }
  }, [isSelected]);
  
  return (
    <div
      ref={ref}
      onClick={(e) => {
        e.stopPropagation();
        onClick(element.id);
      }}
      onBlur={(e) => onUpdate(element.id, e.currentTarget.innerText)}
      contentEditable
      suppressContentEditableWarning
      style={{
        left: `${element.x}px`,
        top: `${element.y}px`,
        width: `${element.width}px`,
        fontSize: `${element.fontSize}px`,
        color: element.color,
        fontWeight: element.fontWeight,
      }}
      className={cn(
        'absolute cursor-pointer p-2 transition-all duration-200 ease-in-out',
        'focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-transparent rounded-md',
        isSelected && 'ring-2 ring-ring ring-offset-2 ring-offset-transparent'
      )}
    >
      {element.content}
    </div>
  );
}
