'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Design, DesignElement } from '@/lib/types';
import { Baseline, Palette, Save, Download } from 'lucide-react';

interface StyleToolbarProps {
  selectedElement: DesignElement | undefined;
  onUpdateElement: (id: string, properties: Partial<DesignElement>) => void;
  onSave: () => void;
  currentDesign: Design | null;
}

const colors = ['#FFFFFF', '#000000', '#F472B6', '#A78BFA', '#34D399', '#FBBF24'];

export default function StyleToolbar({ selectedElement, onUpdateElement, onSave, currentDesign }: StyleToolbarProps) {
  const handleExport = () => {
    alert('Export functionality is not yet implemented.');
  };

  if (!currentDesign) return null;

  return (
    <div className="flex items-center justify-between gap-4 rounded-lg border bg-card p-2 shadow-sm">
      <div className="flex items-center gap-4">
        {selectedElement && (
          <>
            <div className="flex items-center gap-2">
              <Label htmlFor="font-size" className="sr-only">Font Size</Label>
              <Baseline className="h-5 w-5 text-muted-foreground" />
              <Input
                id="font-size"
                type="number"
                value={selectedElement.fontSize}
                onChange={(e) => onUpdateElement(selectedElement.id, { fontSize: parseInt(e.target.value, 10) })}
                className="w-20 h-8"
              />
            </div>

            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" size="sm" className="h-8">
                  <Palette className="mr-2 h-4 w-4" />
                  Color
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-2">
                <div className="grid grid-cols-6 gap-1">
                  {colors.map((color) => (
                    <button
                      key={color}
                      style={{ backgroundColor: color }}
                      className="h-6 w-6 rounded-full border-2"
                      onClick={() => onUpdateElement(selectedElement.id, { color })}
                    />
                  ))}
                </div>
              </PopoverContent>
            </Popover>
          </>
        )}
      </div>

      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" onClick={onSave}>
          <Save className="mr-2 h-4 w-4" />
          Save
        </Button>
        <Button size="sm" onClick={handleExport}>
          <Download className="mr-2 h-4 w-4" />
          Export
        </Button>
      </div>
    </div>
  );
}
