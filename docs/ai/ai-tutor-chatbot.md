# AI Tutor Chatbot Flow

This document describes the `aiTutorChatbot` flow, which is responsible for handling the AI tutor chatbot interaction.

## Overview

The `aiTutorChatbot` function is an asynchronous function that takes an `AiTutorChatbotInput` object as input and returns a `Promise` that resolves to an `AiTutorChatbotOutput` object.

## Input Schema (AiTutorChatbotInput)

-   `moduleContent` (string): The full content of the current learning lesson.
-   `userMessage` (string): The user's message to the chatbot.
-   `chatHistory` (array, optional): The recent chat history between the user and the chatbot.
-   `apiKey` (string): The Google Generative AI API Key provided by the user.

## Output Schema (AiTutorChatbotOutput)

-   `chatbotResponse` (string): The chatbot's response to the user's message.
-   `suggestedQuestions` (array, optional): Suggested follow-up questions or topics for the user.

## Functionality

1.  **Dynamic Configuration:** The function dynamically configures the Genkit AI framework with the user-provided API key.
2.  **Prompt Definition:** It defines a prompt that instructs the AI model to act as an expert AI tutor.
3.  **Prompt Execution:** The function executes the prompt with the provided input and returns the AI's response.
4.  **Error Handling:** It includes error handling to catch and propagate any errors that occur during the AI prompt execution.
