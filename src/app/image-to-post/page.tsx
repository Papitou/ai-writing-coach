import { ImageToPostForm } from '@/components/features/image-to-post-form';

export default function ImageToPostPage() {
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
      <ImageToPostForm />
    </div>
  );
}
