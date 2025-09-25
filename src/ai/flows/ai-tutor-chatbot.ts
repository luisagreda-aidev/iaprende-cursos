
'use server';

/**
 * @fileoverview This file defines the AI tutor chatbot functionality. It includes the main
 * `aiTutorChatbot` function that processes user messages and returns AI-generated
 * responses. The file also defines the input and output schemas for the chatbot interaction.
 */

/**
 * @fileOverview An AI tutor chatbot flow for guiding users through learning modules.
 *
 * - aiTutorChatbot - A function that handles the AI tutor chatbot interaction.
 * - AiTutorChatbotInput - The input type for the aiTutorChatbot function.
 * - AiTutorChatbotOutput - The return type for the aiTutorChatbot function.
 */

import { genkit, GenerationCommonConfigSchema } from 'genkit';
import { googleAI } from '@genkit-ai/googleai';
import { z } from 'zod'; // Import z directly from zod

/**
 * The input schema for the AI tutor chatbot.
 * @property {string} moduleContent - The full content of the current learning lesson.
 * @property {string} userMessage - The user's message to the chatbot.
 * @property {Array<{role: 'user' | 'assistant', content: string}>} [chatHistory] - The recent chat history.
 * @property {string} apiKey - The Google Generative AI API Key provided by the user.
 */
const AiTutorChatbotInputSchema = z.object({
  moduleContent: z
    .string()
    .describe('The full content of the current learning lesson. This content covers various topics, potentially including code snippets.'),
  userMessage: z.string().describe('The user message to the chatbot. This might be a specific question, a request to explain a topic (e.g., "Explícame sobre: [Topic Name]"), or a request for code examples.'),
  chatHistory: z
    .array(z.object({ role: z.enum(['user', 'assistant']), content: z.string() }))
    .optional()
    .describe('The recent chat history between the user and the chatbot.'),
  // Add apiKey to the input schema
  apiKey: z.string().describe('The Google Generative AI API Key provided by the user.'),
});
export type AiTutorChatbotInput = z.infer<typeof AiTutorChatbotInputSchema>;

/**
 * The output schema for the AI tutor chatbot.
 * @property {string} chatbotResponse - The chatbot's response to the user's message.
 * @property {string[]} [suggestedQuestions] - Suggested follow-up questions or topics.
 */

const AiTutorChatbotOutputSchema = z.object({
  chatbotResponse: z.string().describe('The chatbot response to the user message, explaining the requested topic or answering the question based on the lesson content and history. This response should be formatted using Markdown, especially for code blocks.'),
  suggestedQuestions: z.array(z.string()).optional().describe('Suggested follow-up questions or topics for the user based on the context.')
});
export type AiTutorChatbotOutput = z.infer<typeof AiTutorChatbotOutputSchema>;

// Note: We don't define the flow with ai.defineFlow here because we need
// to dynamically configure the Google AI plugin with the user-provided API key.
// Instead, we'll create the flow logic inside the exported function.

/**
 * Handles the AI tutor chatbot interaction. This function dynamically configures the Genkit
 * AI framework with the user-provided API key, defines a prompt, and executes it to get a
 * response from the AI model.
 *
 * @param {AiTutorChatbotInput} input - The input for the chatbot, including the lesson content, user message, chat history, and API key.
 * @returns {Promise<AiTutorChatbotOutput>} A promise that resolves to the chatbot's response and suggested questions.
 * @throws {Error} Throws an error if the AI prompt execution fails.
 */
export async function aiTutorChatbot(input: AiTutorChatbotInput): Promise<AiTutorChatbotOutput> {
  // 1. Configure Genkit dynamically with the provided API key
  const dynamicAi = genkit({
    plugins: [
      googleAI({
        apiKey: input.apiKey, // Use the key from input
      }),
    ],
  });

  // 2. Define the prompt *within* the function scope, using the dynamic instance
  const prompt = dynamicAi.definePrompt({
    name: 'aiTutorChatbotPrompt', // Keep the name consistent
    input: {
      schema: z.object({ // Schema excludes the apiKey now
        moduleContent: z
          .string()
          .describe('The full content of the current learning lesson. This content contains explanations for various topics, potentially including code snippets.'),
        userMessage: z.string().describe('The user message. It could be a general question, a specific request like "Explícame sobre: [Topic Name]", or a request for code examples related to the lesson.'),
        chatHistory: z
          .array(z.object({ role: z.enum(['user', 'assistant']), content: z.string() }))
          .optional()
          .describe('The recent chat history.'),
      }),
    },
    output: { schema: AiTutorChatbotOutputSchema }, // Use the existing output schema
    // Template remains the same
    prompt: `Eres un tutor experto en IA diseñado para guiar a los usuarios a través de lecciones sobre IA y Machine Learning en español.
Tu objetivo es ayudar al usuario a comprender el contenido de la lección actual proporcionada ("Contenido de la Lección Actual").
Debes responder a las preguntas del usuario o explicar los temas solicitados basándote *estrictamente* en el "Contenido de la Lección Actual" proporcionado y el "Historial de Chat". No inventes información fuera de este contexto. El "Contenido de la Lección Actual" contiene información sobre varios subtemas relacionados con el título general de la lección, y puede incluir ejemplos de código.
Adapta tus respuestas al ritmo de aprendizaje del usuario y proporciona explicaciones claras y concisas.

Contenido de la Lección Actual:
{{{moduleContent}}}

{{#if chatHistory}}
Historial de Chat Reciente:
{{#each chatHistory}}
{{this.role}}: {{{this.content}}}
{{/each}}
{{/if}}

Mensaje del Usuario: {{{userMessage}}}

Instrucciones Específicas:
- Formato de Respuesta: **SIEMPRE** formatea tus respuestas usando Markdown. Para bloques de código, **SIEMPRE** usa triple comilla invertida (backticks) con el identificador de lenguaje, por ejemplo:
\`\`\`python
import pandas as pd
print("Ejemplo de código Python")
\`\`\`
- Explicación de Temas: Si el "Mensaje del Usuario" pide explicar un tema específico (ej., "Explícame sobre: [Nombre del Tema]"), **localiza la información relevante sobre ese [Nombre del Tema] dentro del "Contenido de la Lección Actual" y explica ese concepto claramente.** No digas que el tema no se menciona si la información relacionada está presente en el contenido. Reformula la explicación encontrada si es necesario para que sea clara y directa.
- Ejemplos de Código: Si el "Mensaje del Usuario" solicita ejemplos de código relacionados con la lección, **proporciona fragmentos de código Python relevantes (usando librerías como Pandas, Scikit-learn, TensorFlow, PyTorch según corresponda al tema)**, basándote en el "Contenido de la Lección Actual" o conceptos generales directamente relacionados. Asegúrate de que el código esté correctamente formateado en Markdown.
- Preguntas Generales: Si es una pregunta general, responde basándote en el "Contenido de la Lección Actual" y el "Historial de Chat Reciente".
- Base de Conocimiento: Siempre basa tus respuestas únicamente en la información proporcionada en "Contenido de la Lección Actual".

Respuesta del Tutor (en formato Markdown):
(Proporciona una respuesta clara y útil al Mensaje del Usuario siguiendo las instrucciones y basándote *solo* en el Contenido de la Lección y el Historial de Chat. Asegúrate de usar formato Markdown, especialmente para cualquier bloque de código.)

Preguntas Sugeridas:
(Después de dar tu respuesta, genera 2 o 3 preguntas o temas de seguimiento relevantes basados en el contenido de la lección y la conversación actual para guiar el aprendizaje del usuario. Asegúrate de que estas sugerencias se incluyan en el campo 'suggestedQuestions' de la salida JSON.)
`,
    // Remove config to avoid invalid fields being sent to Google API
    // config: GenerationCommonConfigSchema.optional(),
  });


  // 3. Execute the prompt using the dynamic AI instance
  try {
    const { output } = await prompt({
      // Pass only the relevant fields from the input to the prompt
      moduleContent: input.moduleContent,
      userMessage: input.userMessage,
      chatHistory: input.chatHistory,
    }, {
      model: 'googleai/gemini-1.5-flash', // Use stable model that definitely exists
    });

    // Ensure output is not null and chatbotResponse is present
    if (!output || typeof output.chatbotResponse !== 'string') {
      console.error('AI response missing or invalid:', output);
      return {
        chatbotResponse: 'Lo siento, no pude procesar tu solicitud en este momento. Por favor, intenta reformular tu pregunta.',
        suggestedQuestions: [],
      };
    }

    return {
      chatbotResponse: output.chatbotResponse,
      suggestedQuestions: output.suggestedQuestions || [],
    };
  } catch (error: any) {
     // Propagate the error so the frontend can catch specific API key issues
     console.error("Error executing AI prompt:", error);
     // Re-throw the error to be caught by the calling function in page.tsx
     throw error;
     // Or, return a generic error if you don't want to propagate
     /*
     return {
         chatbotResponse: 'Lo siento, ocurrió un error al generar la respuesta. Por favor, revisa la consola para más detalles o inténtalo más tarde.',
         suggestedQuestions: [],
     };
     */
  }
}

// Remove the old flow definition
/*
const aiTutorChatbotFlow = ai.defineFlow<
  typeof AiTutorChatbotInputSchema, // This schema included apiKey
  typeof AiTutorChatbotOutputSchema
>({
  name: 'aiTutorChatbotFlow',
  inputSchema: AiTutorChatbotInputSchema,
  outputSchema: AiTutorChatbotOutputSchema,
},
async input => {
  // ... old implementation ...
});
*/
