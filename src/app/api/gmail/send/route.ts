import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { google } from 'googleapis';
import { buildEmailMessage } from '@/lib/email-utils';
import { GmailThreadMessage } from '@/types/gmail';

export async function POST(request: NextRequest) {
  try {
    const session = await auth();

    if (!session || !session.accessToken) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Parse request body
    const {
      threadId,
      to,
      subject,
      body,
      threadMessages,
    } = await request.json();

    // Validation
    if (!threadId || !to || !subject || !body) {
      return NextResponse.json(
        { error: 'Missing required fields: threadId, to, subject, and body are required' },
        { status: 400 }
      );
    }

    // Create OAuth2 client (same pattern as messages/route.ts)
    const oauth2Client = new google.auth.OAuth2(
      process.env.GOOGLE_CLIENT_ID,
      process.env.GOOGLE_CLIENT_SECRET
    );

    oauth2Client.setCredentials({
      access_token: session.accessToken,
      refresh_token: session.refreshToken,
    });

    const gmail = google.gmail({ version: 'v1', auth: oauth2Client });

    // Build RFC 2822 message
    const encodedMessage = buildEmailMessage(to, subject, body, threadMessages);

    // Send email as reply to thread
    const result = await gmail.users.messages.send({
      userId: 'me',
      requestBody: {
        raw: encodedMessage,
        threadId: threadId, // This ensures Gmail threads it properly
      },
    });

    return NextResponse.json({
      success: true,
      messageId: result.data.id,
      threadId: result.data.threadId,
    });
  } catch (error: any) {
    console.error('Gmail Send Error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to send email' },
      { status: 500 }
    );
  }
}
