import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Lightbulb, Users, Chrome } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="container mx-auto max-w-4xl py-8">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">
          About AI Writing Studio
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Empowering everyone to write with confidence, directly in the browser.
        </p>
      </div>

      <div className="grid gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <Lightbulb className="size-6 text-primary" />
              <span>Core Features</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>
              <strong>Text Improve:</strong> Refine and enhance your writing. Correct grammar, improve style, and get vocabulary suggestions from a large language model, running locally on your device.
            </p>
            <p>
              <strong>Image to Post:</strong> Generate social media posts from uploaded images. Our client-side AI understands context to suggest relevant captions and hashtags, without your data ever leaving your computer.
            </p>
            <p>
              <strong>Audio to Email:</strong> Transcribe your voice notes into polished email drafts. The AI summarizes the content and suggests a professional subject line, turning your spoken thoughts into ready-to-send communication.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <Users className="size-6 text-primary" />
              <span>Accessibility and Social Impact</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>
              We believe technology should be accessible to everyone. This application includes client-side accessibility features to enhance user experience, such as a Dyslexia-friendly mode, a high-contrast theme, and enhanced keyboard navigation. By running AI models directly on the user's device, we ensure privacy and reduce reliance on cloud infrastructure, making powerful tools available even with limited internet access.
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <Chrome className="size-6 text-primary" />
              <span>Built for the Chrome Built-in AI Challenge</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground">
            <p>
              This project was developed as an entry for the Chrome Built-in AI Challenge. It exclusively uses the local, on-device AI APIs provided by Google Chrome, such as the Rewriter and Speech-to-Text APIs (Gemini Nano). No server or cloud-based AI is used, ensuring complete user privacy and demonstrating the power of client-side AI.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
