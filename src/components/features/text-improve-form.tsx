'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { textImproveAction } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useEffect, useRef } from 'react';
import {
  Copy,
  FileTextIcon,
  Loader2,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const initialState = {
  message: '',
  data: null as { improvedText: string } | null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      disabled={pending}
      size="lg"
      className="w-full md:w-auto"
    >
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Amélioration en cours...
        </>
      ) : (
        <>
          Améliorer le texte
          <Sparkles className="ml-2 h-4 w-4" />
        </>
      )}
    </Button>
  );
}

/**
 * @deprecated This component is no longer used in the /text-improve page.
 * It is kept for potential future use or reference.
 * The new implementation is directly in /src/app/text-improve/page.tsx
 */
export function TextImproveForm() {
  const [state, formAction] = useFormState(textImproveAction, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message && state.message !== 'Success') {
      toast({
        variant: 'destructive',
        title: 'Erreur',
        description: state.message,
      });
    }
  }, [state, toast]);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: 'Copié dans le presse-papiers !' });
  };

  return (
    <form ref={formRef} action={formAction}>
      <div className="grid md:grid-cols-2 gap-6 items-start">
        <Card>
          <CardContent className="p-6">
            <Label htmlFor="text" className="font-headline text-lg">
              Votre Texte
            </Label>
            <Textarea
              id="text"
              name="text"
              placeholder="Collez votre texte ici..."
              className="mt-2 h-64"
              required
              aria-label="Votre Texte"
            />
          </CardContent>
        </Card>

        <div className="relative">
          <div className="hidden md:flex absolute top-1/2 -left-3 -translate-y-1/2 -translate-x-full items-center justify-center">
            <ArrowRight className="size-8 text-muted-foreground" />
          </div>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <Label
                  htmlFor="improved-text"
                  className="font-headline text-lg"
                >
                  Texte Amélioré
                </Label>
                {state.data?.improvedText && (
                  <Button
                    variant="ghost"
                    size="icon"
                    type="button"
                    onClick={() => handleCopy(state.data!.improvedText)}
                    aria-label="Copier le texte amélioré"
                  >
                    <Copy className="size-4" />
                  </Button>
                )}
              </div>
              {state.data?.improvedText ? (
                <Textarea
                  id="improved-text"
                  readOnly
                  value={state.data.improvedText}
                  className="h-64 bg-background"
                  aria-label="Texte Amélioré"
                />
              ) : (
                <div className="flex flex-col items-center justify-center h-64 border-dashed border rounded-md">
                  <FileTextIcon className="size-12 text-muted-foreground" />
                  <p className="mt-4 text-muted-foreground text-center px-4">
                    Votre texte amélioré apparaîtra ici.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
      <div className="mt-6 flex justify-center">
        <SubmitButton />
      </div>
    </form>
  );
}
