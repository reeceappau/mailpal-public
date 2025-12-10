import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { invokeClaudeModel } from '@/lib/bedrock';

export async function POST(request: NextRequest) {
  try {
    const session = await auth();

    if (!session || !session.user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { currentReply, refinementPrompt } = await request.json();

    if (!currentReply || !refinementPrompt) {
      return NextResponse.json(
        { error: 'Current reply and refinement prompt are required' },
        { status: 400 }
      );
    }

    // Create the prompt for Claude
    const prompt = `Current email reply:
${currentReply}

User's refinement request: ${refinementPrompt}

Please refine the email according to the user's request. CRITICAL RULES:
1. Maintain ALL existing placeholders in [TYPE:value] format (e.g., [DATE:tomorrow], [TIME:2pm], [NAME:John])
2. Add new placeholders for any new dates, times, names, or locations you introduce
3. Keep the refinement focused - only change what the user requested
4. Do NOT add greetings, signatures, or subject lines
5. Return ONLY the refined email body text

Generate the refined email reply:`;

    const systemPrompt = `You are an expert email editor. Refine email content based on user instructions while preserving the original message structure and placeholder format. Smart placeholders use the format [TYPE:value] where TYPE can be DATE, TIME, NAME, or LOCATION.`;

    // Call Claude via Bedrock
    const refinedReply = await invokeClaudeModel(prompt, systemPrompt);

    return NextResponse.json({
      reply: refinedReply.trim(),
    });
  } catch (error: any) {
    console.error('AI Refinement Error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to refine reply' },
      { status: 500 }
    );
  }
}
