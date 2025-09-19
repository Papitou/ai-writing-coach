import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ArrowRight, ImageIcon, Mail, FileTextIcon, Home } from 'lucide-react';
import Link from 'next/link';

const features = [
    {
        href: '/text-improve',
        icon: <FileTextIcon className="size-6 text-primary" />,
        title: 'Improve Text',
        description: 'Refine and enhance your writing. Correct grammar, improve style, and get vocabulary suggestions.'
    },
    {
        href: '/image-to-post',
        icon: <ImageIcon className="size-6 text-primary" />,
        title: 'Image to Post',
        description: 'Generate social media posts from images using AI to understand context and suggest captions.'
    },
    {
        href: '/audio-to-email',
        icon: <Mail className="size-6 text-primary" />,
        title: 'Audio to Email',
        description: 'Transcribe audio recordings into email drafts, summarizing content and suggesting subject lines.'
    }
];

export default function HomePage() {
  return (
    <div className="container mx-auto">
      <section className="text-center py-16 md:py-24">
        <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tight">
          AI Writing Coach
        </h1>
        <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          Improve your texts, transform your ideas into posts, and your words into emails thanks to Chrome's built-in AI.
        </p>
         <div className="mt-8 flex justify-center gap-4">
          <Button asChild size="lg">
            <Link href="/text-improve">
              Get Started <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-6 lg:gap-8">
        {features.map((feature) => (
            <Link href={feature.href} key={feature.href} className="block hover:no-underline">
                <Card className="h-full hover:shadow-lg transition-shadow">
                    <CardHeader>
                        <div className="flex items-center gap-4">
                        <div className="p-3 bg-primary/10 rounded-lg">
                            {feature.icon}
                        </div>
                        <CardTitle className="font-headline">{feature.title}</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <CardDescription>
                            {feature.description}
                        </CardDescription>
                    </CardContent>
                </Card>
            </Link>
        ))}
      </section>
    </div>
  );
}
