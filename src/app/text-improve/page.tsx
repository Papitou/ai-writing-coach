// src/app/text-improve/page.tsx
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Loader2, Sparkles, FileTextIcon, AlertCircle } from 'lucide-react';
import { rewriteText } from '@/core/pipelines/rewriterPipeline';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { templates } from '@/core/templates/templates';

export default function TextImprovePage() {
  const [originalText, setOriginalText] = useState('');
  const [instruction, setInstruction] = useState('');
  const [rewrittenText, setRewrittenText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleTemplateChange = (templateKey: keyof typeof templates) => {
    if (templateKey) {
      setInstruction(templates[templateKey]);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setRewrittenText('');

    const result = await rewriteText(originalText, instruction);

    if (
      result.startsWith('Chrome AI API not available') ||
      result.startsWith('Processing failed') ||
      result.startsWith('An unknown error')
    ) {
      setError(result);
    } else {
      setRewrittenText(result);
    }

    setIsLoading(false);
  };

  return (
    <div>
      <div className="mb-8 text-center">
        <h1 className="font-headline text-3xl md:text-4xl font-bold">
          Améliorer le texte
        </h1>
        <p className="mt-2 text-muted-foreground max-w-xl mx-auto">
          Réécrivez et affinez votre texte en utilisant la puissance de l'IA locale de votre navigateur.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Éditeur</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="original-text">Texte original</Label>
                <Textarea
                  id="original-text"
                  value={originalText}
                  onChange={(e) => setOriginalText(e.target.value)}
                  placeholder="Saisissez votre texte ici..."
                  className="mt-2 h-48"
                  required
                />
              </div>

              <div>
                <Label htmlFor="template">Template (Optionnel)</Label>
                <Select onValueChange={(value) => handleTemplateChange(value as keyof typeof templates)}>
                  <SelectTrigger id="template">
                    <SelectValue placeholder="Choisir un template" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(templates).map(([key, value]) => (
                      <SelectItem key={key} value={key}>
                        {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="instruction">Instruction</Label>
                <Input
                  id="instruction"
                  value={instruction}
                  onChange={(e) => setInstruction(e.target.value)}
                  placeholder="Ex: Rendez-le plus formel"
                  className="mt-2"
                  required
                />
              </div>
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    En cours de traitement...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Améliorer
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Résultat</CardTitle>
          </CardHeader>
          <CardContent className="h-full">
            {isLoading && (
              <div className="flex flex-col items-center justify-center h-full min-h-[200px] text-muted-foreground">
                <Loader2 className="size-8 animate-spin" />
                <p className="mt-4">L'IA réfléchit...</p>
              </div>
            )}
            {error && (
               <div className="flex flex-col items-center justify-center h-full min-h-[200px] text-destructive">
                <AlertCircle className="size-8" />
                <p className="mt-4 text-center">{error}</p>
              </div>
            )}
            {!isLoading && !error && !rewrittenText && (
              <div className="flex flex-col items-center justify-center h-full min-h-[200px] text-muted-foreground border-dashed border-2 rounded-lg">
                <FileTextIcon className="size-8" />
                <p className="mt-4 text-center">Le texte amélioré apparaîtra ici.</p>
              </div>
            )}
            {!isLoading && !error && rewrittenText && (
              <Textarea
                readOnly
                value={rewrittenText}
                className="h-full min-h-[280px] bg-background"
                aria-label="Texte Amélioré"
              />
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
