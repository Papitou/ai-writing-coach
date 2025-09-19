import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ArrowRight, ImageIcon, Mail, FileTextIcon } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="container mx-auto">
      <section className="text-center py-16 md:py-24">
        <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tight">
          AI Writing Studio
        </h1>
        <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          Your multimodal AI writing coach. Generate social media posts from
          images, draft emails from audio, and improve your text with a single
          click.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button asChild size="lg">
            <Link href="/image-to-post">
              Get Started <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-6 lg:gap-8">
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <ImageIcon className="size-6 text-primary" />
              </div>
              <CardTitle className="font-headline">Image to Post</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Generate social media posts from uploaded images using AI to
              understand context and suggest relevant captions and hashtags.
            </CardDescription>
          </CardContent>
        </Card>
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Mail className="size-6 text-primary" />
              </div>
              <CardTitle className="font-headline">Audio to Email</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Transcribe audio recordings into email drafts, summarizing the
              content and suggesting subject lines using AI summarization.
            </CardDescription>
          </CardContent>
        </Card>
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <FileTextIcon className="size-6 text-primary" />
              </div>
              <CardTitle className="font-headline">Text Improve</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Refine and enhance your writing. Correct grammar, improve style,
              and get vocabulary suggestions from a large language model.
            </CardDescription>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
