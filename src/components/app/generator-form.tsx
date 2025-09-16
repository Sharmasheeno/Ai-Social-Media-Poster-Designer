'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { generatePostAction } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { Design, Platform } from '@/lib/types';
import { platformOptions } from '@/lib/types';
import { useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Wand2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

interface GeneratorFormProps {
  onDesignGenerated: (design: Design) => void;
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? 'Generating...' : 'Generate Post'}
      <Wand2 className="ml-2 h-4 w-4" />
    </Button>
  );
}

export default function GeneratorForm({ onDesignGenerated }: GeneratorFormProps) {
  const [state, formAction] = useActionState(generatePostAction, { design: null, error: null });
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'Generation Failed',
        description: state.error,
      });
    }
    if (state.design) {
      onDesignGenerated(state.design);
      toast({
        title: 'Success!',
        description: 'Your new design is ready.',
      });
      formRef.current?.reset();
    }
  }, [state, onDesignGenerated, toast]);

  return (
    <form ref={formRef} action={formAction} className="p-4 space-y-6">
      <div className="space-y-2">
        <Label htmlFor="prompt">Your Idea</Label>
        <Textarea
          id="prompt"
          name="prompt"
          placeholder="e.g., A promotional post for a new coffee blend"
          rows={4}
          required
        />
        <p className="text-xs text-muted-foreground">Describe the post you want to create. Be specific!</p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="platform">Platform</Label>
        <Select name="platform" defaultValue="instagram" required>
          <SelectTrigger id="platform">
            <SelectValue placeholder="Select a platform" />
          </SelectTrigger>
          <SelectContent>
            {platformOptions.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <SubmitButton />

      {state?.error && (
        <Alert variant="destructive">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{state.error}</AlertDescription>
        </Alert>
      )}
    </form>
  );
}
