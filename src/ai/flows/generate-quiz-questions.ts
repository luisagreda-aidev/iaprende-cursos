
'use server';

/**
 * @fileoverview This file defines the quiz generation functionality. It includes the main
 * `generateQuizQuestions` function that creates quiz questions based on the provided
 * module content. The file also defines the input and output schemas for the quiz generation process.
 */

/**
 * @fileOverview Generates quiz questions related to a learning module using AI.
 *
 * - generateQuizQuestions - A function that generates quiz questions for a given module.
 * - GenerateQuizQuestionsInput - The input type for the generateQuizQuestions function.
 * - GenerateQuizQuestionsOutput - The return type for the generateQuizQuestions function.
 */

import { genkit, GenerationCommonConfigSchema } from 'genkit';
import { googleAI } from '@genkit-ai/googleai';
import { z } from 'zod'; // Import z directly from zod

/**
 * The input schema for the quiz question generation.
 * @property {string} moduleContent - The content of the learning module.
 * @property {number} [numberOfQuestions=5] - The number of quiz questions to generate.
 * @property {string} apiKey - The Google Generative AI API Key provided by the user.
 */
const GenerateQuizQuestionsInputSchema = z.object({
  moduleContent: z
    .string()
    .describe('The content of the learning module for which to generate quiz questions.'),
  numberOfQuestions: z
    .number()
    .default(5)
    .describe('The number of quiz questions to generate.'),
  // Add apiKey to the input schema
  apiKey: z.string().describe('The Google Generative AI API Key provided by the user.'),
});
export type GenerateQuizQuestionsInput = z.infer<typeof GenerateQuizQuestionsInputSchema>;

/**
 * The output schema for the quiz question generation.
 * @property {Array<{question: string, options: string[], correctAnswerIndex: number}>} questions - An array of quiz questions.
 */

const GenerateQuizQuestionsOutputSchema = z.object({
  questions: z.array(
    z.object({
      question: z.string().describe('The quiz question.'),
      options: z.array(z.string()).describe('The possible answers to the question. Should be 4 options.'),
      correctAnswerIndex: z
        .number()
        .describe('The index of the correct answer in the options array (0-3).'),
    })
  ).describe('An array of quiz questions with their options and correct answer indices.'),
});
export type GenerateQuizQuestionsOutput = z.infer<typeof GenerateQuizQuestionsOutputSchema>;

// Define the logic inside the exported function to allow dynamic API key usage
/**
 * Generates quiz questions based on the provided module content. This function dynamically
 * configures the Genkit AI framework with the user-provided API key, defines a prompt for
 * quiz generation, and executes it to get the questions from the AI model.
 *
 * @param {GenerateQuizQuestionsInput} input - The input for the quiz generation, including the module content, number of questions, and API key.
 * @returns {Promise<GenerateQuizQuestionsOutput>} A promise that resolves to the generated quiz questions.
 * @throws {Error} Throws an error if the AI prompt execution fails or the response is invalid.
 */
export async function generateQuizQuestions(
  input: GenerateQuizQuestionsInput
): Promise<GenerateQuizQuestionsOutput> {
  // 1. Configure Genkit dynamically with the provided API key
  const dynamicAi = genkit({
    plugins: [
      googleAI({
        apiKey: input.apiKey, // Use the key from input
      }),
    ],
  });

  // 2. Define the prompt within the function scope
  const generateQuizQuestionsPrompt = dynamicAi.definePrompt({
    name: 'generateQuizQuestionsPrompt',
    input: {
      schema: z.object({ // Schema excludes apiKey
        moduleContent: z
          .string()
          .describe(
            'The content of the learning module for which to generate quiz questions.'
          ),
        numberOfQuestions: z
          .number()
          .default(5)
          .describe('The number of quiz questions to generate.'),
      }),
    },
    output: {
      schema: GenerateQuizQuestionsOutputSchema, // Use existing output schema
    },
    prompt: `You are an AI quiz generator. You will be given the content of a learning module and the number of questions to generate. Your task is to generate exactly {{{numberOfQuestions}}} quiz questions based on the provided content.

Module Content:
{{{moduleContent}}}

Instructions:
- Generate exactly {{{numberOfQuestions}}} multiple-choice questions.
- Each question must have exactly 4 answer options.
- For each question, clearly indicate the index (0, 1, 2, or 3) of the single correct answer.
- Ensure the questions cover different aspects of the module content.
- Format the output strictly as a JSON object containing a single key "questions", which is an array of question objects.
- Each question object in the array must have the keys "question" (string), "options" (array of 4 strings), and "correctAnswerIndex" (number 0-3).

Example Question Object Format:
{
  "question": "What is the primary goal of supervised learning?",
  "options": [
    "To find hidden patterns in unlabeled data.",
    "To learn a mapping from inputs to outputs based on labeled examples.",
    "To learn through trial and error by receiving rewards.",
    "To reduce the number of features in a dataset."
  ],
  "correctAnswerIndex": 1
}

Generate the JSON output now:
`,
    // Remove config to avoid invalid fields being sent to Google API
    // config: GenerationCommonConfigSchema.optional(),
  });

  // 3. Execute the prompt
  try {
    const { output } = await generateQuizQuestionsPrompt({
      moduleContent: input.moduleContent,
      numberOfQuestions: input.numberOfQuestions,
    }, {
      model: 'googleai/gemini-1.5-flash', // Use stable model that definitely exists
    });

    if (!output?.questions) {
      console.error('AI response missing questions array:', output);
      throw new Error('Failed to generate quiz questions. AI response was invalid.');
    }

    // Ensure we have the correct number of questions, otherwise it might indicate an LLM failure
    if (output.questions.length !== input.numberOfQuestions) {
         console.warn(`Requested ${input.numberOfQuestions} questions, but received ${output.questions.length}. Using received questions.`);
         // Decide if you want to error out or just use what you got
         // throw new Error(`Failed to generate exactly ${input.numberOfQuestions} questions.`);
    }
    // Basic validation for each question structure (optional but recommended)
     output.questions.forEach((q: any, index: number) => {
         if (!q.question || !Array.isArray(q.options) || q.options.length !== 4 || typeof q.correctAnswerIndex !== 'number' || q.correctAnswerIndex < 0 || q.correctAnswerIndex > 3) {
             console.error(`Invalid structure for question at index ${index}:`, q);
             throw new Error(`Received invalid question structure from AI at index ${index}.`);
         }
     });


    return output;
  } catch (error: any) {
    console.error("Error executing quiz generation prompt:", error);
    // Propagate the error for the frontend to handle (e.g., API key errors)
    throw error;
  }
}

// Remove the old flow definition
/*
const generateQuizQuestionsFlow = ai.defineFlow<
  typeof GenerateQuizQuestionsInputSchema, // Old schema included apiKey
  typeof GenerateQuizQuestionsOutputSchema
>(
  {
    name: 'generateQuizQuestionsFlow',
    inputSchema: GenerateQuizQuestionsInputSchema,
    outputSchema: GenerateQuizQuestionsOutputSchema,
  },
  async input => {
    const {output} = await generateQuizQuestionsPrompt(input);
    return output!;
  }
);
*/
