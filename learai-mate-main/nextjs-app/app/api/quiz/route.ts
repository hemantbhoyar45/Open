import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { topic } = await req.json();

    if (!topic) {
      return NextResponse.json({ error: 'Topic is required' }, { status: 400 });
    }

    const prompt = `Create a 5-question multiple-choice quiz on the topic of "${topic}". Return the quiz as a JSON object with a "quiz" key. Each question should have a "question", "options" (an array of 4 strings), and "correctAnswer" (the string of the correct option).`;

    const response = await fetch('http://localhost:11434/api/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama3',
        prompt: prompt,
        stream: false,
        format: 'json'
      }),
    });

    if (!response.ok) {
      throw new Error(`Failed to get response from Ollama: ${response.statusText}`);
    }

    const data = await response.json();
    
    try {
      const quizData = JSON.parse(data.response);
      return NextResponse.json(quizData);
    } catch (parseError) {
      console.error('Could not parse JSON from model response:', data.response, parseError);
      return NextResponse.json(
        { error: 'Failed to parse quiz data from the model.' },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('Quiz API error:', error);
    return NextResponse.json(
      { error: 'Failed to generate quiz' },
      { status: 500 }
    );
  }
}

 