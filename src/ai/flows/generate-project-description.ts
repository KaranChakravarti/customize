'use server';

/**
 * @fileOverview AI-powered tool that helps administrators generate project descriptions.
 *
 * - generateProjectDescription - A function that generates project descriptions using AI.
 * - GenerateProjectDescriptionInput - The input type for the generateProjectDescription function.
 * - GenerateProjectDescriptionOutput - The return type for the generateProjectDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateProjectDescriptionInputSchema = z.object({
  title: z.string().describe('The title of the project.'),
  shortDescription: z.string().describe('A short description of the project.'),
  projectType: z.enum(['Website', 'App', 'Graphic']).describe('The type of the project.'),
  liveUrl: z.string().optional().describe('The live URL of the project, if available.'),
  techStack: z.string().describe('The tech stack used in the project.'),
  serviceCategory: z.string().describe('The service category of the project.'),
});

export type GenerateProjectDescriptionInput = z.infer<
  typeof GenerateProjectDescriptionInputSchema
>;

const GenerateProjectDescriptionOutputSchema = z.object({
  generatedDescription: z
    .string()
    .describe('The AI-generated project description.'),
});

export type GenerateProjectDescriptionOutput = z.infer<
  typeof GenerateProjectDescriptionOutputSchema
>;

export async function generateProjectDescription(
  input: GenerateProjectDescriptionInput
): Promise<GenerateProjectDescriptionOutput> {
  return generateProjectDescriptionFlow(input);
}

const generateProjectDescriptionPrompt = ai.definePrompt({
  name: 'generateProjectDescriptionPrompt',
  input: {schema: GenerateProjectDescriptionInputSchema},
  output: {schema: GenerateProjectDescriptionOutputSchema},
  prompt: `You are an expert copywriter specializing in creating SEO-friendly project descriptions.

  Based on the project metadata provided, generate a compelling and engaging project description.
  Incorporate keywords naturally to improve search engine visibility.
  Make sure that the generated description is no more than 150 words.

  Project Title: {{{title}}}
  Short Description: {{{shortDescription}}}
  Project Type: {{{projectType}}}
  Live URL: {{{liveUrl}}}
  Tech Stack: {{{techStack}}}
  Service Category: {{{serviceCategory}}}
  `,
});

const generateProjectDescriptionFlow = ai.defineFlow(
  {
    name: 'generateProjectDescriptionFlow',
    inputSchema: GenerateProjectDescriptionInputSchema,
    outputSchema: GenerateProjectDescriptionOutputSchema,
  },
  async input => {
    const {output} = await generateProjectDescriptionPrompt(input);
    return output!;
  }
);
