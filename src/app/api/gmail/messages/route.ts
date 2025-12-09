import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { google } from 'googleapis';

export async function GET(request: NextRequest) {
  try {
    // Get the session
    const session = await auth();

    if (!session || !session.accessToken) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Create OAuth2 client
    const oauth2Client = new google.auth.OAuth2(
      process.env.GOOGLE_CLIENT_ID,
      process.env.GOOGLE_CLIENT_SECRET
    );

    // Set credentials
    oauth2Client.setCredentials({
      access_token: session.accessToken,
      refresh_token: session.refreshToken,
    });

    // Create Gmail API instance
    const gmail = google.gmail({ version: 'v1', auth: oauth2Client });

    // Get query parameters
    const { searchParams } = new URL(request.url);
    const maxResults = parseInt(searchParams.get('maxResults') || '20');
    const pageToken = searchParams.get('pageToken') || undefined;

    // Fetch messages list
    const messagesResponse = await gmail.users.messages.list({
      userId: 'me',
      maxResults,
      pageToken,
      labelIds: ['INBOX'],
    });

    const messages = messagesResponse.data.messages || [];
    const nextPageToken = messagesResponse.data.nextPageToken;

    // Fetch full message details for each message
    const messageDetails = await Promise.all(
      messages.map(async (message) => {
        const details = await gmail.users.messages.get({
          userId: 'me',
          id: message.id!,
          format: 'full',
        });

        const headers = details.data.payload?.headers || [];
        const subject = headers.find(h => h.name === 'Subject')?.value || '(No Subject)';
        const from = headers.find(h => h.name === 'From')?.value || 'Unknown';
        const date = headers.find(h => h.name === 'Date')?.value || '';
        const to = headers.find(h => h.name === 'To')?.value || '';

        // Get snippet
        const snippet = details.data.snippet || '';

        // Check if unread
        const isUnread = details.data.labelIds?.includes('UNREAD') || false;

        return {
          id: message.id,
          threadId: details.data.threadId,
          subject,
          from,
          to,
          date,
          snippet,
          isUnread,
        };
      })
    );

    return NextResponse.json({
      messages: messageDetails,
      nextPageToken,
    });
  } catch (error: any) {
    console.error('Gmail API Error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to fetch messages' },
      { status: 500 }
    );
  }
}
