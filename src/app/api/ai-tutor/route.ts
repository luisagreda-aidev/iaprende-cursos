import { NextRequest, NextResponse } from 'next/server';
import { aiTutorChatbot, type AiTutorChatbotInput } from '@/ai/flows/ai-tutor-chatbot';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate required fields
    if (!body.moduleContent || !body.userMessage || !body.apiKey) {
      return NextResponse.json(
        { error: 'Missing required fields: moduleContent, userMessage, and apiKey are required' },
        { status: 400 }
      );
    }

    const input: AiTutorChatbotInput = {
      moduleContent: body.moduleContent,
      userMessage: body.userMessage,
      chatHistory: body.chatHistory || [],
      apiKey: body.apiKey,
    };

    const response = await aiTutorChatbot(input);
    
    return NextResponse.json(response);
  } catch (error: any) {
    console.error('AI Tutor API Error:', error);
    
    // Handle specific error types
    let errorMessage = 'An error occurred while processing your request';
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