import { TextImproveForm } from '@/components/features/text-improve-form';

export default function TextImprovePage() {
  return (
    <div>
      <div className="mb-8 text-center">
        <h1 className="font-headline text-3xl md:text-4xl font-bold">
          Text Improve
        </h1>
        <p className="mt-2 text-muted-foreground max-w-xl mx-auto">
          Refine your writing by correcting grammar, enhancing style, and
          getting vocabulary suggestions.
        </p>
      </div>
      <TextImproveForm />
    </div>
  );
}
