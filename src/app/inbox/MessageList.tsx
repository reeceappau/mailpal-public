'use client';

import { useEffect, useState } from 'react';
import { GmailMessage, GmailMessagesResponse } from '@/types/gmail';
import { Mail, Loader2, AlertCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function MessageList() {
  const router = useRouter();
  const [messages, setMessages] = useState<GmailMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [nextPageToken, setNextPageToken] = useState<string | undefined>();

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async (pageToken?: string) => {
    try {
      setLoading(true);
      setError(null);

      const url = pageToken
        ? `/api/gmail/messages?pageToken=${pageToken}`
        : '/api/gmail/messages';

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error('Failed to fetch messages');
      }

      const data: GmailMessagesResponse = await response.json();

      if (pageToken) {
        setMessages((prev) => [...prev, ...data.messages]);
      } else {
        setMessages(data.messages);
      }

      setNextPageToken(data.nextPageToken);
    } catch (err: any) {
      setError(err.message || 'Failed to load messages');
    } finally {
      setLoading(false);
    }
  };

  const loadMore = () => {
    if (nextPageToken) {
      fetchMessages(nextPageToken);
    }
  };

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      const now = new Date();
      const diffMs = now.getTime() - date.getTime();
      const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
      const diffDays = Math.floor(diffHours / 24);

      if (diffHours < 1) {
        return 'Just now';
      } else if (diffHours < 24) {
        return `${diffHours}h ago`;
      } else if (diffDays < 7) {
        return `${diffDays}d ago`;
      } else {
        return date.toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric'
        });
      }
    } catch {
      return dateString;
    }
  };

  const parseFromField = (from: string) => {
    // Parse "Name <email@example.com>" format
    const match = from.match(/^(.*?)\s*<(.+)>$/);
    if (match) {
      return { name: match[1].trim() || match[2], email: match[2] };
    }
    return { name: from, email: from };
  };

  if (loading && messages.length === 0) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-lg bg-red-50 p-6 text-center">
        <AlertCircle className="mx-auto h-8 w-8 text-red-600" />
        <h3 className="mt-2 text-lg font-medium text-red-900">Error Loading Messages</h3>
        <p className="mt-1 text-sm text-red-700">{error}</p>
        <button
          onClick={() => fetchMessages()}
          className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (messages.length === 0) {
    return (
      <div className="rounded-lg bg-white p-12 text-center shadow-sm">
        <Mail className="mx-auto h-12 w-12 text-gray-400" />
        <h3 className="mt-4 text-lg font-medium text-gray-900">No Messages</h3>
        <p className="mt-2 text-sm text-gray-600">Your inbox is empty.</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="rounded-lg bg-white shadow-sm">
        {messages.map((message, index) => {
          const { name, email } = parseFromField(message.from);

          return (
            <div
              key={message.id}
              onClick={() => router.push(`/inbox/${message.threadId}`)}
              className={`border-b p-4 transition-colors hover:bg-gray-50 cursor-pointer ${
                index === messages.length - 1 ? 'border-b-0' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    {message.isUnread && (
                      <div className="h-2 w-2 rounded-full bg-blue-600" />
                    )}
                    <h3
                      className={`truncate text-sm ${
                        message.isUnread
                          ? 'font-semibold text-gray-900'
                          : 'font-medium text-gray-700'
                      }`}
                    >
                      {name}
                    </h3>
                  </div>
                  <p
                    className={`mt-1 text-sm ${
                      message.isUnread
                        ? 'font-medium text-gray-900'
                        : 'text-gray-700'
                    }`}
                  >
                    {message.subject}
                  </p>
                  <p className="mt-1 truncate text-xs text-gray-500">
                    {message.snippet}
                  </p>
                </div>
                <div className="flex-shrink-0 text-right">
                  <span className="text-xs text-gray-500">
                    {formatDate(message.date)}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {nextPageToken && (
        <div className="flex justify-center pt-4">
          <button
            onClick={loadMore}
            disabled={loading}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Loading...
              </>
            ) : (
              'Load More'
            )}
          </button>
        </div>
      )}
    </div>
  );
}
