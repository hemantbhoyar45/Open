import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {

    const body = await req.json();
    const question = body.question || body.message;
    const context = body.context || '';

    if (!question) {
      return NextResponse.json(
        { error: 'Question is required' },
        { status: 400 }
      )
    }

    let prompt = `You are a helpful study buddy AI. Answer the following question in a clear, educational way. Provide explanations, examples, and encourage learning. Be friendly and supportive.`;
    if (context && context.trim().length > 0) {
      prompt += `\n\nHere is some context (notes or flashcards) to help you answer:\n${context}`;
    }
    prompt += `\n\nQuestion: ${question}`;

    const response = await fetch('http://localhost:11434/api/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama3',
        prompt: prompt,
        stream: false,
      }),
    })

    if (!response.ok) {
      throw new Error('Failed to get response from Ollama')
    }

    const data = await response.json()
    
    return NextResponse.json({ 
      response: data.response || 'I could not process your question. Please try again!' 
    })
  } catch (error) {
    console.error('Study Buddy API error:', error)
    return NextResponse.json(
      { error: 'Failed to get study buddy response' },
      { status: 500 }
    )
  }
} 