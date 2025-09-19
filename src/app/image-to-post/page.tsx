// src/app/image-to-post/page.tsx
'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Image from 'next/image';
import { ImageIcon, Loader2, Sparkles, AlertCircle } from 'lucide-react';
import { imageToPost } from '@/core/pipelines/imageToPostPipeline';
import { handleAIError } from '@/utils/errorHandler';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { getSuggestedToneAndLength } from '@/core/context/contextManager';

export default function ImageToPostPage() {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [generatedPosts, setGeneratedPosts] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [instruction, setInstruction] = useState(
    'Generate a LinkedIn post about this image'
  );
  const [context, setContext] = useState('linkedin');

  useEffect(() => {
    // Simulating URL detection for context
    const url =
      context === 'linkedin'
        ? 'https://www.linkedin.com'
        : 'https://twitter.com';
    const { tone, length } = getSuggestedToneAndLength(url);
    setInstruction(
      `Generate a ${length}, ${tone} post for ${
        context.charAt(0).toUpperCase() + context.slice(1)
      } based on this image`
    );
  }, [context]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      setGeneratedPosts([]);
      setError('');
    } else {
      setPreview(null);
      setImageFile(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!imageFile) {
      setError('Please upload an image first.');
      return;
    }

    setIsLoading(true);
    setError('');
    setGeneratedPosts([]);

    const result = await imageToPost(imageFile, instruction);

    if (typeof result === 'string') {
      setError(result);
    } else if (Array.isArray(result)) {
      setGeneratedPosts(result);
    } else {
      setError(
        handleAIError(
          new Error('The API returned an unexpected result.')
        )
      );
    }

    setIsLoading(false);
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-headline text-3xl md:text-4xl font-bold">
          Image to Post
        </h1>
        <p className="mt-2 text-muted-foreground">
          Turn your images into engaging social media posts instantly.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Upload Image</CardTitle>
            <CardDescription>
              Select an image and a style to generate social media posts.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit}>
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

                <div className="space-y-2">
                  <Label htmlFor="style">Style</Label>
                  <Select
                    value={context}
                    onValueChange={setContext}
                  >
                    <SelectTrigger id="style">
                      <SelectValue placeholder="Select a style" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="linkedin">LinkedIn Style</SelectItem>
                      <SelectItem value="twitter">Twitter Style</SelectItem>
                    </SelectContent>
                  </Select>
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
              <Button
                type="submit"
                disabled={isLoading || !imageFile}
                className="mt-4 w-full"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Generate Posts
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <h2 className="font-headline text-2xl font-semibold">
            Generated Posts
          </h2>
          {isLoading && (
            <div className="flex flex-col items-center justify-center h-full min-h-[300px] border-dashed rounded-lg text-muted-foreground">
              <Loader2 className="size-8 animate-spin" />
              <p className="mt-4">AI is analyzing the image...</p>
            </div>
          )}
          {error && (
            <div className="flex flex-col items-center justify-center h-full min-h-[300px] text-destructive">
              <AlertCircle className="size-8" />
              <p className="mt-4 text-center">{error}</p>
            </div>
          )}
          {!isLoading && !error && generatedPosts.length === 0 && (
            <Card className="flex flex-col items-center justify-center h-full min-h-[300px] border-dashed">
              <ImageIcon className="size-12 text-muted-foreground" />
              <p className="mt-4 text-muted-foreground">
                Your generated posts will appear here.
              </p>
            </Card>
          )}
          {!isLoading && !error && generatedPosts.length > 0 && (
            <div className="space-y-4">
              {generatedPosts.map((post, index) => (
                <Card key={index}>
                  <CardContent className="p-4">
                    <p>{post}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
