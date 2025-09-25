
// Type definitions for API calls
type GenerateQuizQuestionsInputType = {
  moduleContent: string;
  numberOfQuestions: number;
  apiKey: string;
};

// Import individual module data
import { module_0_intro } from './course-modules/module_0_intro';
import { module_1_ml_foundations } from './course-modules/module_1_ml_foundations';
import { module_2_supervised } from './course-modules/module_2_supervised';
import { module_3_unsupervised } from './course-modules/module_3_unsupervised';
import { module_4_deep_learning } from './course-modules/module_4_deep_learning';
import { module_5_nlp } from './course-modules/module_5_nlp';
import { module_6_evaluation_deployment } from './course-modules/module_6_evaluation_deployment';
import { module_7_sklearn_pandas } from './course-modules/module_7_sklearn_pandas';
import { module_8_tensorflow_keras } from './course-modules/module_8_tensorflow_keras';
import { module_9_keras_3 } from './course-modules/module_9_keras_3';
import { module_10_pytorch } from './course-modules/module_10_pytorch';
import { module_11_transformers_advanced } from './course-modules/module_11_transformers_advanced';
import { module_12_testing_advanced } from './course-modules/module_12_testing_advanced';

export type Module = {
  id: string;
  title: string;
  description: string;
  category: string; // Added category
  difficulty: 'Principiante' | 'Intermedio' | 'Avanzado' | string; // Added difficulty level (string allows flexibility)
  lessons: Lesson[];
};

export type Lesson = {
  id: string;
  title: string;
  content: string; // Base content for the AI tutor
  quizId?: string; // Optional link to a quiz ID (can be lesson ID for simplicity if 1 quiz per lesson)
  learningPath?: string[]; // Optional structured list of topics for the chat sidebar
};

// Combine imported modules into a single array
export const modules: Module[] = [
  module_0_intro,
  module_1_ml_foundations,
  module_2_supervised,
  module_3_unsupervised,
  module_4_deep_learning,
  module_5_nlp,
  module_6_evaluation_deployment,
  module_7_sklearn_pandas,
  module_8_tensorflow_keras,
  module_9_keras_3,
  module_10_pytorch,
  module_11_transformers_advanced,
  module_12_testing_advanced,
];

// Function to get a specific module by ID
export const getModule = (id: string): Module | undefined => {
  return modules.find(module => module.id === id);
}

// Function to get a specific lesson by module ID and lesson ID
export const getLesson = (moduleId: string, lessonId: string): Lesson | null | undefined => {
    const module = getModule(moduleId);
    if (module === undefined) return undefined; // Module ID invalid or not found yet
    const lesson = module.lessons.find(lesson => lesson.id === lessonId);
    return lesson ?? null; // Return lesson or null if not found within the module
}


// Export the input type for API calls
export type GenerateQuizQuestionsInput = GenerateQuizQuestionsInputType;

// API function to generate quiz questions
export async function generateQuizQuestions(input: GenerateQuizQuestionsInput) {
  const response = await fetch('/api/generate-quiz', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Failed to generate quiz questions');
  }

  return await response.json();
}


// Type definition for dynamically generated quiz questions
export type QuizQuestion = {
  question: string;
  options: string[];
  correctAnswerIndex: number;
};



     