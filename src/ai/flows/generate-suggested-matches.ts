'use server';

/**
 * @fileOverview A flow that generates suggested mentors for a user, along with a compatibility score.
 *
 * - generateSuggestedMatches - A function that handles the generation of suggested mentors.
 * - SuggestedMatchesInput - The input type for the generateSuggestedMatches function.
 * - SuggestedMatchesOutput - The return type for the generateSuggestedMatches function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestedMatchesInputSchema = z.object({
  userProfile: z
    .string()
    .describe('The profile information of the user, including skills, interests, and career goals.'),
  mentorProfiles: z
    .array(z.string())
    .describe('A list of mentor profiles to compare against the user profile.'),
});
export type SuggestedMatchesInput = z.infer<typeof SuggestedMatchesInputSchema>;

const SuggestedMatchesOutputSchema = z.array(
  z.object({
    mentorProfile: z.string().describe('The profile of the suggested mentor.'),
    compatibilityScore: z
      .number()
      .describe('A score indicating the compatibility between the user and the mentor (0-1).'),
  })
);
export type SuggestedMatchesOutput = z.infer<typeof SuggestedMatchesOutputSchema>;

export async function generateSuggestedMatches(
  input: SuggestedMatchesInput
): Promise<SuggestedMatchesOutput> {
  return generateSuggestedMatchesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestedMatchesPrompt',
  input: {
    schema: SuggestedMatchesInputSchema,
  },
  output: {
    schema: SuggestedMatchesOutputSchema,
  },
  prompt: `You are an AI assistant that suggests mentors to users based on their profiles.

Given the following user profile:
{{{userProfile}}}

And the following list of mentor profiles:
{{#each mentorProfiles}}{{{this}}}
{{/each}}

Determine the compatibility score (0-1) for each mentor and return a list of suggested mentors with their profiles and compatibility scores.
Ensure that the compatibility score reflects the relevance of the mentor's skills, experience and interests with respect to the user's profile.
Return the answer as a JSON array.
`,
});

const generateSuggestedMatchesFlow = ai.defineFlow(
  {
    name: 'generateSuggestedMatchesFlow',
    inputSchema: SuggestedMatchesInputSchema,
    outputSchema: SuggestedMatchesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
