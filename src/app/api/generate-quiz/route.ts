import { NextRequest, NextResponse } from 'next/server';
import { generateQuizQuestions, type GenerateQuizQuestionsInput } from '@/ai/flows/generate-quiz-questions';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate required fields
    if (!body.moduleContent || !body.apiKey) {
      return NextResponse.json(
        { error: 'Missing required fields: moduleContent and apiKey are required' },
        { status: 400 }
      );
    }

    const input: GenerateQuizQuestionsInput = {
      moduleContent: body.moduleContent,
      numberOfQuestions: body.numberOfQuestions || 5,
      apiKey: body.apiKey,
    };

    const response = await generateQuizQuestions(input);
    
    return NextResponse.json(response);
  } catch (error: any) {
    console.error('Generate Quiz API Error:', error);
    
    // Handle specific error types
    let errorMessage = 'An error occurred while generating quiz questions';
    let statusCode = 500;
    
    if (error?.message?.includes('API key not valid') || error?.message?.includes('API_KEY_INVALID')) {
      errorMessage = 'Invalid API key provided';
      statusCode = 401;
    } else if (error?.message?.includes('quota')) {
      errorMessage = 'API quota exceeded';
      statusCode = 429;
    } else if (error?.message?.includes('PERMISSION_DENIED')) {
      errorMessage = 'Permission denied - check your API key permissions';
      statusCode = 403;
    }
    
    return NextResponse.json(
      { error: errorMessage, details: error?.message },
      { status: statusCode }
    );
  }
}