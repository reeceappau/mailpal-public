import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { invokeClaudeModel } from '@/lib/bedrock';
import { GmailThreadMessage } from '@/types/gmail';

export async function POST(request: NextRequest) {
  try {
    const session = await auth();

    if (!session || !session.user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { messages } = await request.json();

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: 'Messages are required' },
        { status: 400 }
      );
    }

    // Build conversation context from thread messages
    const conversationContext = messages
      .map((msg: GmailThreadMessage, index: number) => {
        return `Message ${index + 1} (from ${msg.from} on ${msg.date}):\n${msg.body}\n`;
      })
      .join('\n---\n\n');

    // Create the prompt for Claude
    const prompt = `You are helping to draft an email reply. Below is an email conversation thread. Please generate a professional and contextually appropriate reply to the most recent message.

Email Thread:
${conversationContext}

---

Please generate a reply that:
1. Addresses the points raised in the most recent message
2. Maintains a professional and appropriate tone
3. Is concise but complete
4. Does NOT include a subject line or greeting (just the body)
5. Does NOT include a signature or sign-off

IMPORTANT - Use Smart Placeholders:
When your reply includes specific dates, times, names, or locations that the user might want to customize, use placeholders in this format:
- For dates: [DATE:tomorrow], [DATE:next Monday], [DATE:December 15]
- For times: [TIME:2pm], [TIME:3:30pm]
- For names: [NAME:John], [NAME:Sarah]
- For locations: [LOCATION:conference room], [LOCATION:our office]

Examples:
- "I'll send the report by [DATE:tomorrow]."
- "Let's schedule a meeting at [TIME:2pm] on [DATE:next Monday]."
- "I'll check with [NAME:the team lead] about this."

Use placeholders whenever it makes sense for the user to customize these details. Be natural and don't overuse them.

Generate only the email body text:`;

    const systemPrompt = `You are an expert email assistant. Generate clear, professional email replies with smart placeholders for dates, times, names, and locations that users can easily customize.`;

    // Call Claude via Bedrock
    const reply = await invokeClaudeModel(prompt, systemPrompt);

    return NextResponse.json({
      reply: reply.trim(),
    });
  } catch (error: any) {
    console.error('AI Generation Error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate reply' },
      { status: 500 }
    );
  }
}
