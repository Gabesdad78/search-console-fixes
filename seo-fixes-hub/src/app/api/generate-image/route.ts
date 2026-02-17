import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  // Check if image generation is configured
  const apiKey = process.env.IMAGE_GENERATION_API_KEY;
  const apiEndpoint = process.env.IMAGE_GENERATION_API_ENDPOINT;

  if (!apiKey || !apiEndpoint) {
    return NextResponse.json(
      {
        error: 'Image generation not configured',
        message: 'To enable AI image generation, set the following environment variables:\n\n' +
          'IMAGE_GENERATION_API_KEY - Your API key for the image generation service\n' +
          'IMAGE_GENERATION_API_ENDPOINT - The API endpoint URL\n\n' +
          'Supported providers: OpenAI (DALL-E), Stability AI, or any compatible API.',
        setup: {
          envVars: ['IMAGE_GENERATION_API_KEY', 'IMAGE_GENERATION_API_ENDPOINT'],
          example: {
            IMAGE_GENERATION_API_KEY: 'your-api-key-here',
            IMAGE_GENERATION_API_ENDPOINT: 'https://api.openai.com/v1/images/generations',
          },
        },
      },
      { status: 503 }
    );
  }

  try {
    const { prompt, size = '1024x1024', n = 1 } = await request.json();

    if (!prompt) {
      return NextResponse.json(
        { error: 'Prompt is required' },
        { status: 400 }
      );
    }

    // Call the image generation API
    const response = await fetch(apiEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        prompt,
        n,
        size,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      return NextResponse.json(
        { error: 'Image generation failed', details: error },
        { status: 500 }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);

  } catch (error) {
    console.error('Image generation error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    message: 'AI Image Generation API',
    status: process.env.IMAGE_GENERATION_API_KEY ? 'configured' : 'not configured',
    usage: {
      method: 'POST',
      body: {
        prompt: 'string (required) - Image description',
        size: 'string (optional) - Image size, e.g., 1024x1024',
        n: 'number (optional) - Number of images to generate',
      },
    },
  });
}
