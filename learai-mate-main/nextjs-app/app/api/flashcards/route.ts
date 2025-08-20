import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { notes } = await req.json();

    if (!notes) {
      return NextResponse.json(
        { error: 'Notes are required' },
        { status: 400 }
      );
    }

    const prompt = `Based on the following notes, generate a set of 5 to 8 flashcards. The flashcards should be in a valid JSON format, as an object with a single key "flashcards" which is an array of objects. Each object in the array should have an "id", "question", and "answer" key.

Notes:
${notes}`;

    const response = await fetch('http://localhost:11434/api/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama3',
        prompt: prompt,
        stream: false,
        format: 'json',
      }),
    });

    if (!response.ok) {
      throw new Error(`Failed to get response from Ollama: ${response.statusText}`);
    }

    const data = await response.json();

    try {
      const flashcardsData = JSON.parse(data.response);
      return NextResponse.json(flashcardsData);
    } catch (parseError) {
      console.error('Could not parse JSON from model response:', data.response, parseError);
      return NextResponse.json(
        { error: 'Failed to parse flashcard data from the model.' },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('Flashcards API error:', error);
    return NextResponse.json(
      { error: 'Failed to generate flashcards' },
      { status: 500 }
    );
  }
}

 