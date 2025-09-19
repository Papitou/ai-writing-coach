'use server';

import { generateSocialMediaPost } from '@/ai/flows/image-to-post';
import { transcribeAudioToEmailDraft } from '@/ai/flows/audio-to-email';
import { improveText } from '@/ai/flows/text-improve';
import { z } from 'zod';

const fileToDataURI = async (file: File) => {
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  return `data:${file.type};base64,${buffer.toString('base64')}`;
};

const imageSchema = z
  .custom<File>((file) => file instanceof File, 'Please upload a file.')
  .refine((file) => file.size > 0, 'File cannot be empty.')
  .refine(
    (file) => file.type.startsWith('image/'),
    'File must be an image.'
  );

// This action is no longer used by the image-to-post page, but we keep it
// to avoid breaking other parts of the app that might depend on it.
export const imageToPostAction = async (prevState: any, formData: FormData) => {
  const validatedFields = imageSchema.safeParse(formData.get('image'));

  if (!validatedFields.success) {
    return {
      message: validatedFields.error.flatten().formErrors[0] || 'Invalid image file.',
      data: null,
    };
  }

  try {
    const photoDataUri = await fileToDataURI(validatedFields.data);
    const result = await generateSocialMediaPost({ photoDataUri });
    return {
      message: 'Success',
      data: result,
    };
  } catch (error) {
    console.error(error);
    return {
      message: 'Failed to generate post. Please try again.',
      data: null,
    };
  }
};

const audioSchema = z
  .custom<File>((file) => file instanceof File, 'Please upload a file.')
  .refine((file) => file.size > 0, 'File cannot be empty.')
  .refine(
    (file) => file.type.startsWith('audio/'),
    'File must be an audio file.'
  );

export const audioToEmailAction = async (prevState: any, formData: FormData) => {
  const validatedFields = audioSchema.safeParse(formData.get('audio'));

  if (!validatedFields.success) {
    return {
      message: validatedFields.error.flatten().formErrors[0] || 'Invalid audio file.',
      data: null,
    };
  }

  try {
    const audioDataUri = await fileToDataURI(validatedFields.data);
    const result = await transcribeAudioToEmailDraft({ audioDataUri });
    return {
      message: 'Success',
      data: result.emailDraft,
    };
  } catch (error) {
    console.error(error);
    return {
      message: 'Failed to generate email. Please try again.',
      data: null,
    };
  }
};

const textImproveSchema = z.object({
  text: z.string().min(10, 'Text must be at least 10 characters long.'),
});

// This action is no longer used by the text-improve page, but we keep it
// to avoid breaking other parts of the app that might depend on it.
export const textImproveAction = async (prevState: any, formData: FormData) => {
  const validatedFields = textImproveSchema.safeParse({
    text: formData.get('text'),
  });

  if (!validatedFields.success) {
    return {
      message:
        validatedFields.error.flatten().fieldErrors.text?.[0] || 'Invalid text.',
      data: null,
    };
  }

  try {
    const result = await improveText({ text: validatedFields.data.text });
    return {
      message: 'Success',
      data: result,
    };
  } catch (error) {
    console.error(error);
    return {
      message: 'Failed to improve text. Please try again.',
      data: null,
    };
  }
};
