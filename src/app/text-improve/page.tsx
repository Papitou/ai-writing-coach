import { TextImproveForm } from '@/components/features/text-improve-form';

export default function TextImprovePage() {
  return (
    <div>
      <div className="mb-8 text-center">
        <h1 className="font-headline text-3xl md:text-4xl font-bold">
          Améliorer le texte
        </h1>
        <p className="mt-2 text-muted-foreground max-w-xl mx-auto">
          Affinez votre écriture en corrigeant la grammaire, en améliorant le style et en obtenant des suggestions de vocabulaire.
        </p>
      </div>
      <TextImproveForm />
    </div>
  );
}
