'use server';

/**
 * @fileOverview This file defines a Genkit flow for transcribing audio recordings into email drafts.
 *
 * The flow takes an audio recording as input, transcribes it, summarizes the content,
 * and suggests a subject line for an email draft.
 *
 * @fileOverview A Genkit flow for transcribing audio to email.
 * @fileOverview
 * - transcribeAudioToEmailDraft - A function that handles the audio transcription and email draft generation process.
 * - TranscribeAudioToEmailDraftInput - The input type for the transcribeAudioToEmailDraft function.
 * - TranscribeAudioToEmailDraftOutput - The return type for the transcribeAudioToEmailDraft function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import wav from 'wav';

const TranscribeAudioToEmailDraftInputSchema = z.object({
  audioDataUri: z
    .string()
    .describe(
      "The audio recording as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type TranscribeAudioToEmailDraftInput = z.infer<typeof TranscribeAudioToEmailDraftInputSchema>;

const TranscribeAudioToEmailDraftOutputSchema = z.object({
  emailDraft: z.object({
    subject: z.string().describe('Suggested subject line for the email.'),
    body: z.string().describe('The transcribed and summarized content of the audio recording as an email body.'),
  }),
});
export type TranscribeAudioToEmailDraftOutput = z.infer<typeof TranscribeAudioToEmailDraftOutputSchema>;

export async function transcribeAudioToEmailDraft(
  input: TranscribeAudioToEmailDraftInput
): Promise<TranscribeAudioToEmailDraftOutput> {
  return transcribeAudioToEmailDraftFlow(input);
}

const transcriptionPrompt = ai.definePrompt({
  name: 'transcriptionPrompt',
  input: {schema: TranscribeAudioToEmailDraftInputSchema},
  prompt: `Transcribe the following audio recording:\n\n{{media url=audioDataUri}}`,
});

const summaryPrompt = ai.definePrompt({
  name: 'summaryPrompt',
  input: {
    schema: z.object({
      transcription: z.string(),
    }),
  },
  output: {
    schema: z.object({
      summary: z.string().describe('A concise summary of the transcription.'),
      subject: z.string().describe('A suggested email subject line based on the content.'),
    }),
  },
  prompt: `You are an AI assistant specialized in creating email drafts from transcriptions.
  Given the following transcription, generate a short email summary and a fitting subject line.\n  Transcription: {{{transcription}}}`,
});

const transcribeAudioToEmailDraftFlow = ai.defineFlow(
  {
    name: 'transcribeAudioToEmailDraftFlow',
    inputSchema: TranscribeAudioToEmailDraftInputSchema,
    outputSchema: TranscribeAudioToEmailDraftOutputSchema,
  },
  async input => {
    // Step 1: Transcribe the audio recording
    const transcriptionResult = await transcriptionPrompt(input);
    const transcription = transcriptionResult.text;

    // Step 2: Generate the email draft (summary and subject line)
    const summaryResult = await summaryPrompt({
      transcription: transcription,
    });

    // Step 3: Structure the output
    return {
      emailDraft: {
        subject: summaryResult.output!.subject,
        body: summaryResult.output!.summary,
      },
    };
  }
);
