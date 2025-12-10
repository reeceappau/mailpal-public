import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { google } from 'googleapis';

// Helper function to decode base64url
function decodeBase64Url(str: string): string {
  try {
    const base64 = str.replace(/-/g, '+').replace(/_/g, '/');
    return Buffer.from(base64, 'base64').toString('utf-8');
  } catch {
    return '';
  }
}

// Helper function to extract email body
function extractBody(payload: any): string {
  if (!payload) return '';

  // Check for plain text in body.data
  if (payload.body?.data) {
    return decodeBase64Url(payload.body.data);
  }

  // Check for parts (multipart messages)
  if (payload.parts) {
    // First try to find text/plain
    const textPart = payload.parts.find((part: any) => part.mimeType === 'text/plain');
    if (textPart?.body?.data) {
      return decodeBase64Url(textPart.body.data);
    }

    // Fall back to text/html
    const htmlPart = payload.parts.find((part: any) => part.mimeType === 'text/html');
    if (htmlPart?.body?.data) {
      return decodeBase64Url(htmlPart.body.data);
    }

    // Recursively check nested parts
    for (const part of payload.parts) {
      const body = extractBody(part);
      if (body) return body;
    }
  }

  return '';
}

export async function GET(request: NextRequest) {
  try {
    const session = await auth();

    if (!session || !session.accessToken) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Get threadId from query params
    const { searchParams } = new URL(request.url);
    const threadId = searchParams.get('threadId');

    if (!threadId) {
      return NextResponse.json(
        { error: 'Thread ID is required' },
        { status: 400 }
      );
    }

    // Create OAuth2 client
    const oauth2Client = new google.auth.OAuth2(
      process.env.GOOGLE_CLIENT_ID,
      process.env.GOOGLE_CLIENT_SECRET
    );

    oauth2Client.setCredentials({
      access_token: session.accessToken,
      refresh_token: session.refreshToken,
    });

    const gmail = google.gmail({ version: 'v1', auth: oauth2Client });

    // Fetch the thread
    const threadResponse = await gmail.users.threads.get({
      userId: 'me',
      id: threadId,
      format: 'full',
    });

    const messages = threadResponse.data.messages || [];

    // Extract details from each message in the thread
    const threadMessages = messages.map((message) => {
      const headers = message.payload?.headers || [];
      const subject = headers.find(h => h.name === 'Subject')?.value || '(No Subject)';
      const from = headers.find(h => h.name === 'From')?.value || 'Unknown';
      const to = headers.find(h => h.name === 'To')?.value || '';
      const cc = headers.find(h => h.name === 'Cc')?.value;
      const date = headers.find(h => h.name === 'Date')?.value || '';
      const isUnread = message.labelIds?.includes('UNREAD') || false;

      // Extract the email body
      const body = extractBody(message.payload);

      return {
        id: message.id,
        from,
        to,
        cc,
        subject,
        date,
        body,
        isUnread,
      };
    });

    // Get subject from first message
    const subject = threadMessages[0]?.subject || '(No Subject)';

    return NextResponse.json({
      id: threadId,
      subject,
      messages: threadMessages,
    });
  } catch (error: any) {
    console.error('Gmail Thread API Error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to fetch thread' },
      { status: 500 }
    );
  }
}
