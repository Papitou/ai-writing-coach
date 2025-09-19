import { AudioToEmailForm } from '@/components/features/audio-to-email-form';

export default function AudioToEmailPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="font-headline text-3xl md:text-4xl font-bold">
          Audio to Email
        </h1>
        <p className="mt-2 text-muted-foreground">
          Transcribe your audio notes or meetings into clear email drafts.
        </p>
      </div>
      <AudioToEmailForm />
    </div>
  );
}
