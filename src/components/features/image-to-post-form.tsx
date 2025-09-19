'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { imageToPostAction } from '@/app/actions';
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
import Image from 'next/image';
import { Copy, ImageIcon, Loader2, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '../ui/badge';
import { Textarea } from '../ui/textarea';

const initialState = {
  message: '',
  data: null as { post: string; hashtags: string } | null,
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
          Generate Post
        </>
      )}
    </Button>
  );
}

/**
 * @deprecated This component is no longer used in the /image-to-post page.
 * It is kept for potential future use or reference.
 * The new implementation is directly in /src/app/image-to-post/page.tsx
 */
export function ImageToPostForm() {
  const [state, formAction] = useFormState(imageToPostAction, initialState);
  const [preview, setPreview] = useState<string | null>(null);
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
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setPreview(null);
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: 'Copied to clipboard!' });
  };

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Upload Image</CardTitle>
          <CardDescription>
            Select an image to generate a social media post.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form ref={formRef} action={formAction}>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="image">Image File</Label>
                <Input
                  id="image"
                  name="image"
                  type="file"
                  accept="image/*"
                  required
                  onChange={handleFileChange}
                />
              </div>
              {preview && (
                <div className="relative aspect-video w-full overflow-hidden rounded-lg border">
                  <Image
                    src={preview}
                    alt="Image preview"
                    fill
                    style={{ objectFit: 'cover' }}
                  />
                </div>
              )}
            </div>
            <SubmitButton />
          </form>
        </CardContent>
      </Card>

      <div className="space-y-6">
        <h2 className="font-headline text-2xl font-semibold">Generated Post</h2>
        {state.data ? (
          <Card className="bg-card">
            <CardHeader>
              <CardTitle className="font-headline flex items-center justify-between">
                Post Caption
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleCopy(state.data!.post)}
                >
                  <Copy className="size-4" />
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                readOnly
                value={state.data.post}
                className="h-48 bg-background"
              />
            </CardContent>
            <CardHeader>
              <CardTitle className="font-headline flex items-center justify-between">
                Hashtags
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleCopy(state.data!.hashtags)}
                >
                  <Copy className="size-4" />
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {state.data.hashtags.split(' ').map((tag: string) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card className="flex flex-col items-center justify-center h-full min-h-[300px] border-dashed">
            <ImageIcon className="size-12 text-muted-foreground" />
            <p className="mt-4 text-muted-foreground">
              Your generated post will appear here.
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}
