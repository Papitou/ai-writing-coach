'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { audioToEmailAction } from '@/app/actions';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useEffect, useRef, useState } from 'react';
import { Copy, Loader2, Mail, Mic, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Textarea } from '../ui/textarea';

const initialState = {
  message: '',
  data: null as { subject: string; body: string } | null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="mt-4 w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Generate Email
        </>
      )}
    </Button>
  );
}

export function AudioToEmailForm() {
  const [state, formAction] = useFormState(audioToEmailAction, initialState);
  const [fileName, setFileName] = useState<string | null>(null);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message && state.message !== 'Success') {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.message,
      });
    }
  }, [state, toast]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setFileName(file ? file.name : null);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: 'Copied to clipboard!' });
  };

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Upload Audio</CardTitle>
          <CardDescription>
            Select an audio file to generate an email draft.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form ref={formRef} action={formAction}>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="audio">Audio File</Label>
                <Input
                  id="audio"
                  name="audio"
                  type="file"
                  accept="audio/*"
                  required
                  onChange={handleFileChange}
                />
              </div>
              {fileName && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground p-2 border rounded-md">
                  <Mic className="size-4" />
                  <span>{fileName}</span>
                </div>
              )}
            </div>
            <SubmitButton />
          </form>
        </CardContent>
      </Card>

      <div className="space-y-6">
        <h2 className="font-headline text-2xl font-semibold">Generated Email</h2>
        {state.data ? (
          <Card className="bg-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="font-headline">Subject</CardTitle>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleCopy(state.data!.subject)}
                >
                  <Copy className="size-4" />
                </Button>
              </div>
              <p className="text-sm pt-2">{state.data.subject}</p>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between mb-2">
                <Label htmlFor="email-body" className="font-headline text-lg">
                  Body
                </Label>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleCopy(state.data!.body)}
                >
                  <Copy className="size-4" />
                </Button>
              </div>
              <Textarea
                id="email-body"
                readOnly
                value={state.data.body}
                className="h-64 bg-background"
              />
            </CardContent>
          </Card>
        ) : (
          <Card className="flex flex-col items-center justify-center h-full min-h-[300px] border-dashed">
            <Mail className="size-12 text-muted-foreground" />
            <p className="mt-4 text-muted-foreground">
              Your generated email will appear here.
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}
