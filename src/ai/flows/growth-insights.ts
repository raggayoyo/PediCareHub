'use server';
/**
 * @fileOverview Provides AI-powered insights on patient growth data.
 *
 * - getGrowthInsights - A function that analyzes patient growth data and returns insights.
 * - GrowthInsightsInput - The input type for the getGrowthInsights function.
 * - GrowthInsightsOutput - The return type for the getGrowthInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GrowthDataSchema = z.object({
  weight: z.number().describe('Weight of the patient in kilograms.'),
  height: z.number().describe('Height of the patient in centimeters.'),
  headCircumference: z.number().describe('Head circumference of the patient in centimeters.'),
  ageInMonths: z.number().describe('Age of the patient in months.'),
});

const GrowthInsightsInputSchema = z.object({
  growthData: z.array(GrowthDataSchema).describe('An array of growth data points for the patient.'),
  patientName: z.string().describe('The name of the patient.'),
});
export type GrowthInsightsInput = z.infer<typeof GrowthInsightsInputSchema>;

const GrowthInsightsOutputSchema = z.object({
  insights: z.string().describe('AI-powered insights on the patient growth data.'),
});
export type GrowthInsightsOutput = z.infer<typeof GrowthInsightsOutputSchema>;

export async function getGrowthInsights(input: GrowthInsightsInput): Promise<GrowthInsightsOutput> {
  return growthInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'growthInsightsPrompt',
  input: {schema: GrowthInsightsInputSchema},
  output: {schema: GrowthInsightsOutputSchema},
  prompt: `You are an expert pediatrician specializing in child growth and development.

You will analyze the patient's growth data and provide insights on potential developmental concerns or deviations from expected growth patterns.

Patient Name: {{{patientName}}}
Growth Data:{{#each growthData}}\n- Weight: {{{weight}}} kg, Height: {{{height}}} cm, Head Circumference: {{{headCircumference}}} cm, Age: {{{ageInMonths}}} months{{/each}}

Based on this data, provide a concise summary of the patient's growth and development, highlighting any potential areas of concern or deviations from expected patterns. Focus on providing actionable insights that can help in early identification and management of potential issues. Return a single paragraph.
`,
});

const growthInsightsFlow = ai.defineFlow(
  {
    name: 'growthInsightsFlow',
    inputSchema: GrowthInsightsInputSchema,
    outputSchema: GrowthInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
