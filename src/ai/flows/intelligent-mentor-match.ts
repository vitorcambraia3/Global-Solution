'use server';

/**
 * @fileOverview This file defines a Genkit flow for intelligently suggesting mentor matches to users.
 *
 * The flow takes user profile information (skills, interests, career goals) as input and returns a list of suggested mentor profiles.
 *
 * - `suggestMentorMatches` - The main function that triggers the mentor matching process.
 * - `IntelligentMentorMatchInput` - The input type for the `suggestMentorMatches` function.
 * - `IntelligentMentorMatchOutput` - The output type for the `suggestMentorMatches` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the input schema for the flow
const IntelligentMentorMatchInputSchema = z.object({
  userProfile: z.object({
    skills: z.array(z.string()).describe('List of user skills'),
    interests: z.array(z.string()).describe('List of user interests'),
    careerGoals: z.string().describe('User career goals'),
  }).describe('User profile information'),
  mentorProfiles: z.array(z.object({
    name: z.string().describe('Mentor name'),
    skills: z.array(z.string()).describe('List of mentor skills'),
    interests: z.array(z.string()).describe('List of mentor interests'),
    experience: z.string().describe('Mentor experience'),
  })).describe('List of mentor profiles to match against'),
});
export type IntelligentMentorMatchInput = z.infer<typeof IntelligentMentorMatchInputSchema>;

// Define the output schema for the flow
const IntelligentMentorMatchOutputSchema = z.array(z.object({
  mentorName: z.string().describe('Name of the suggested mentor'),
  matchScore: z.number().describe('A score indicating how well the mentor matches the user (0-1)'),
  reason: z.string().describe('Reasoning for matching the mentor with the user'),
})).describe('List of suggested mentor matches with match scores and reasons');
export type IntelligentMentorMatchOutput = z.infer<typeof IntelligentMentorMatchOutputSchema>;

// Define the tool to match mentors
const matchMentorsTool = ai.defineTool({
    name: 'matchMentors',
    description: 'Matches mentors with users based on skills, interests and career goals.',
    inputSchema: IntelligentMentorMatchInputSchema,
    outputSchema: IntelligentMentorMatchOutputSchema,
  },
  async (input) => {
    // Dummy implementation for now, replace with actual matching logic
    const matches = input.mentorProfiles.map(mentor => ({
      mentorName: mentor.name,
      matchScore: Math.random(), // Generate a random match score for demonstration
      reason: `Matched based on similar skills and interests. User wants to achieve: ${input.userProfile.careerGoals}. Mentor has experience: ${mentor.experience}`,
    }));
    return matches;
  }
);

// Define the prompt
const intelligentMentorMatchPrompt = ai.definePrompt({
  name: 'intelligentMentorMatchPrompt',
  tools: [matchMentorsTool],
  input: {schema: IntelligentMentorMatchInputSchema},
  output: {schema: IntelligentMentorMatchOutputSchema},
  prompt: `Based on the user's profile, suggest the best mentor matches from the provided list of mentor profiles. Use the matchMentors tool to find the matches. Consider skills, interests, and career goals when determining the best matches.

User Profile:
Skills: {{userProfile.skills}}
Interests: {{userProfile.interests}}
Career Goals: {{userProfile.careerGoals}}

Mentor Profiles:
{{#each mentorProfiles}}
Name: {{name}}
Skills: {{skills}}
Interests: {{interests}}
Experience: {{experience}}
{{/each}}`,
});

// Define the flow
const intelligentMentorMatchFlow = ai.defineFlow(
  {
    name: 'intelligentMentorMatchFlow',
    inputSchema: IntelligentMentorMatchInputSchema,
    outputSchema: IntelligentMentorMatchOutputSchema,
  },
  async input => {
    const {output} = await intelligentMentorMatchPrompt(input);
    return output!;
  }
);

/**
 * Suggests mentor matches for a given user based on their profile and a list of potential mentors.
 * @param input - The input containing the user profile and mentor profiles.
 * @returns A list of suggested mentor matches with match scores and reasons.
 */
export async function suggestMentorMatches(input: IntelligentMentorMatchInput): Promise<IntelligentMentorMatchOutput> {
  return intelligentMentorMatchFlow(input);
}
