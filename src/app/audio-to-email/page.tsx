// src/app/audio-to-email/page.tsx
'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Mic, MicOff, Loader2, Sparkles, AlertCircle, Mail, Copy } from 'lucide-react';
import { audioToEmail } from '@/core/pipelines/audioToEmailPipeline';
import { handleAIError } from '@/utils/errorHandler';
import { useToast } from '@/hooks/use-toast';
import { templates } from '@/core/templates/templates';

// Déclare les propriétés `ai` sur l'objet `navigator` et `window` pour TypeScript.
declare global {
  interface Navigator {
    ai?: {
      speechToText: (options?: any) => Promise<string>;
    };
  }
  interface Window {
    webkitSpeechRecognition?: any;
  }
}

export default function AudioToEmailPage() {
  const [isRecording, setIsRecording] = useState(false);
  const [transcribedText, setTranscribedText] = useState('');
  const [generatedEmail, setGeneratedEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const { toast } = useToast();

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  // Fallback pour la reconnaissance vocale si navigator.ai.speechToText n'est pas disponible
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    // Initialise le fallback une seule fois
    if (typeof window !== 'undefined' && !navigator.ai?.speechToText && window.webkitSpeechRecognition && !recognitionRef.current) {
        const SpeechRecognition = window.webkitSpeechRecognition;
        recognitionRef.current = new SpeechRecognition();
        recognitionRef.current.continuous = true;
        recognitionRef.current.interimResults = true;
        recognitionRef.current.lang = 'fr-FR';

        recognitionRef.current.onresult = (event: any) => {
            let interim_transcript = '';
            let final_transcript = '';
            for (let i = event.resultIndex; i < event.results.length; ++i) {
                if (event.results[i].isFinal) {
                    final_transcript += event.results[i][0].transcript;
                } else {
                    interim_transcript += event.results[i][0].transcript;
                }
            }
             setTranscribedText(prev => prev + final_transcript + interim_transcript.slice(prev.length));
        };
        
        recognitionRef.current.onerror = (event: any) => {
            setError(handleAIError(event.error));
        };
    }
  }, []);


  const startRecording = async () => {
    setError('');
    setTranscribedText('');
    setGeneratedEmail('');
    
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setError("L'API MediaDevices n'est pas supportée sur ce navigateur.");
        return;
    }

    try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        setIsRecording(true);

        // Si l'API native est dispo, on l'utilise pour la transcription en direct
        if (navigator.ai && navigator.ai.speechToText) {
            // TODO: Remplacer ce stub par un appel continu si l'API le permet.
            // Pour l'instant, on enregistre l'audio pour une transcription ultérieure.
        }

        // On enregistre l'audio dans tous les cas pour le pipeline
        mediaRecorderRef.current = new MediaRecorder(stream);
        audioChunksRef.current = [];
        mediaRecorderRef.current.ondataavailable = (event) => {
            audioChunksRef.current.push(event.data);
        };
        mediaRecorderRef.current.start();

        // Démarrer le fallback si nécessaire
        if (recognitionRef.current) {
            recognitionRef.current.start();
        }

    } catch (err) {
      setError("Permission pour le micro refusée. Veuillez autoriser l'accès dans les paramètres de votre navigateur.");
    }
  };

  const stopRecording = () => {
    setIsRecording(false);
    if (mediaRecorderRef.current) {
        mediaRecorderRef.current.stop();
        mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
    }
    if (recognitionRef.current) {
        recognitionRef.current.stop();
    }
  };

  const handleGenerateEmail = async () => {
    if (!transcribedText && audioChunksRef.current.length === 0) {
      setError("Veuillez d'abord enregistrer un message ou avoir une transcription.");
      return;
    }
    
    setIsLoading(true);
    setError('');
    setGeneratedEmail('');

    let textToProcess = transcribedText;

    try {
      // Si on n'a pas de transcription (ex: API native non-dispo ou n'a pas retourné de texte en direct)
      // on essaie de transcrire l'audio enregistré.
      if (!textToProcess && navigator.ai?.speechToText) {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        // Étape 1 : Transcription de l'audio Blob via l'API Chrome AI (si nécessaire)
        // Note : l'API actuelle ne semble pas prendre de Blob, ceci est un exemple prospectif.
        // Pour l'instant, on se base sur le texte déjà transcrit par le fallback.
        // textToProcess = await navigator.ai.speechToText({audio: audioBlob});
        // setTranscribedText(textToProcess);
        setError("La transcription différée n'est pas encore supportée par l'API. L'e-mail est généré depuis la transcription en direct.");
      } else if (!textToProcess) {
          setError("Aucun texte n'a été transcrit. Impossible de générer l'e-mail.");
          setIsLoading(false);
          return;
      }

      // Étape 2 : Transformer la transcription en email
      // Utilisation d'une instruction générique pour la transformation en email.
      const instruction = "Transform this into a professional email format. Include a relevant subject line, a proper salutation, structure the body, and a closing.";
      const result = await audioToEmail(textToProcess, instruction);
      
      if (result.startsWith('Chrome AI API not available') || result.startsWith('Processing failed') || result.startsWith('An unknown error')) {
          setError(result);
      } else {
          setGeneratedEmail(result);
      }
    } catch (err) {
        setError(handleAIError(err));
    } finally {
        setIsLoading(false);
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: 'Copié dans le presse-papiers !' });
  };

  return (
    <div>
      <div className="mb-8 text-center">
        <h1 className="font-headline text-3xl md:text-4xl font-bold">
          Audio vers E-mail
        </h1>
        <p className="mt-2 text-muted-foreground max-w-xl mx-auto">
          Enregistrez votre voix, obtenez une transcription et transformez-la en e-mail professionnel.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-start">
        {/* Colonne de gauche : Enregistrement et Transcription */}
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Enregistrement</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-center gap-4">
              <Button onClick={startRecording} disabled={isRecording} size="lg">
                <Mic className="mr-2" /> Démarrer
              </Button>
              <Button onClick={stopRecording} disabled={!isRecording} variant="destructive" size="lg">
                <MicOff className="mr-2" /> Arrêter
              </Button>
            </div>
             {isRecording && (
                <div className="flex items-center justify-center text-muted-foreground animate-pulse">
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Enregistrement en cours...
                </div>
            )}
            <div>
              <label htmlFor="transcribed-text" className="font-medium">Texte Transcrit Brut</label>
              <Textarea
                id="transcribed-text"
                value={transcribedText}
                readOnly
                placeholder="La transcription de votre enregistrement apparaîtra ici..."
                className="mt-2 h-48 bg-background"
              />
            </div>
            <Button onClick={handleGenerateEmail} disabled={isLoading || !transcribedText} className="w-full">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Génération en cours...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Générer l'E-mail
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Colonne de droite : Résultat */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="font-headline">E-mail Généré</CardTitle>
             {generatedEmail && (
                <Button variant="ghost" size="icon" onClick={() => handleCopy(generatedEmail)}>
                    <Copy className="size-4" />
                </Button>
             )}
          </CardHeader>
          <CardContent className="h-full">
            {isLoading && (
              <div className="flex flex-col items-center justify-center h-full min-h-[200px] text-muted-foreground">
                <Loader2 className="size-8 animate-spin" />
                <p className="mt-4">L'IA rédige l'e-mail...</p>
              </div>
            )}
            {error && (
               <div className="flex flex-col items-center justify-center h-full min-h-[200px] text-destructive">
                <AlertCircle className="size-8" />
                <p className="mt-4 text-center">{error}</p>
              </div>
            )}
            {!isLoading && !error && !generatedEmail && (
              <div className="flex flex-col items-center justify-center h-full min-h-[200px] text-muted-foreground border-dashed border-2 rounded-lg">
                <Mail className="size-8" />
                <p className="mt-4 text-center">L'e-mail formaté apparaîtra ici.</p>
              </div>
            )}
            {!isLoading && !error && generatedEmail && (
              <Textarea
                readOnly
                value={generatedEmail}
                className="h-full min-h-[350px] bg-background"
                aria-label="E-mail généré"
              />
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
