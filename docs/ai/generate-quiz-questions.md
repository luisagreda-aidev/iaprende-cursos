# Generate Quiz Questions Flow

This document describes the `generateQuizQuestions` flow, which is responsible for generating quiz questions based on the provided module content.

## Overview

The `generateQuizQuestions` function is an asynchronous function that takes a `GenerateQuizQuestionsInput` object as input and returns a `Promise` that resolves to a `GenerateQuizQuestionsOutput` object.

## Input Schema (GenerateQuizQuestionsInput)

-   `moduleContent` (string): The content of the learning module for which to generate quiz questions.
-   `numberOfQuestions` (number, optional, default: 5): The number of quiz questions to generate.
-   `apiKey` (string): The Google Generative AI API Key provided by the user.

## Output Schema (GenerateQuizQuestionsOutput)

-   `questions` (array): An array of quiz question objects, each containing:
    -   `question` (string): The quiz question.
    -   `options` (array): An array of 4 possible answers.
    -   `correctAnswerIndex` (number): The index of the correct answer in the `options` array.

## Functionality

1.  **Dynamic Configuration:** The function dynamically configures the Genkit AI framework with the user-provided API key.
2.  **Prompt Definition:** It defines a prompt that instructs the AI model to act as an AI quiz generator.
3.  **Prompt Execution:** The function executes the prompt with the provided input and returns the generated quiz questions.
4.  **Error Handling:** It includes error handling to catch and propagate any errors that occur during the AI prompt execution.
