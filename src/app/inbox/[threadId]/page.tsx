'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { GmailThread } from '@/types/gmail';
import { ArrowLeft, Loader2, AlertCircle } from 'lucide-react';
import ReplyGenerator from './ReplyGenerator';

export default function ThreadPage() {
  const params = useParams();
  const router = useRouter();
  const threadId = params.threadId as string;

  const [thread, setThread] = useState<GmailThread | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchThread();
  }, [threadId]);

  const fetchThread = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(`/api/gmail/thread?threadId=${threadId}`);

      if (!response.ok) {
        throw new Error('Failed to fetch thread');
      }

      const data: GmailThread = await response.json();
      setThread(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load thread');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
      });
    } catch {
      return dateString;
    }
  };

  const parseFromField = (from: string) => {
    const match = from.match(/^(.*?)\s*<(.+)>$/);
    if (match) {
      return { name: match[1].trim() || match[2], email: match[2] };
    }
    return { name: from, email: from };
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="mx-auto max-w-4xl px-4 py-8">
          <button
            onClick={() => router.push('/inbox')}
            className="mb-6 flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Inbox
          </button>
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !thread) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="mx-auto max-w-4xl px-4 py-8">
          <button
            onClick={() => router.push('/inbox')}
            className="mb-6 flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Inbox
          </button>
          <div className="rounded-lg bg-red-50 p-6 text-center">
            <AlertCircle className="mx-auto h-8 w-8 text-red-600" />
            <h3 className="mt-2 text-lg font-medium text-red-900">Error Loading Thread</h3>
            <p className="mt-1 text-sm text-red-700">{error}</p>
            <button
              onClick={fetchThread}
              className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-4xl px-4 py-8">
        {/* Back button */}
        <button
          onClick={() => router.push('/inbox')}
          className="mb-6 flex items-center gap-2 text-sm text-gray-600 transition-colors hover:text-gray-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Inbox
        </button>

        {/* Thread subject */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">{thread.subject}</h1>
          <p className="mt-1 text-sm text-gray-600">
            {thread.messages.length} {thread.messages.length === 1 ? 'message' : 'messages'}
          </p>
        </div>

        {/* Messages */}
        <div className="space-y-4">
          {thread.messages.map((message, index) => {
            const { name, email } = parseFromField(message.from);

            return (
              <div key={message.id} className="rounded-lg bg-white p-6 shadow-sm">
                {/* Message header */}
                <div className="mb-4 border-b pb-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        {message.isUnread && (
                          <div className="h-2 w-2 rounded-full bg-blue-600" />
                        )}
                        <h3 className="font-semibold text-gray-900">{name}</h3>
                      </div>
                      <p className="text-sm text-gray-600">{email}</p>
                    </div>
                    <span className="text-sm text-gray-500">
                      {formatDate(message.date)}
                    </span>
                  </div>
                  <div className="mt-2 text-sm text-gray-600">
                    <span className="font-medium">To:</span> {message.to}
                    {message.cc && (
                      <>
                        <br />
                        <span className="font-medium">Cc:</span> {message.cc}
                      </>
                    )}
                  </div>
                </div>

                {/* Message body */}
                <div className="prose prose-sm max-w-none">
                  <pre className="whitespace-pre-wrap font-sans text-sm text-gray-900">
                    {message.body || '(No content)'}
                  </pre>
                </div>
              </div>
            );
          })}
        </div>

        {/* AI Reply Generation */}
        <ReplyGenerator messages={thread.messages} threadId={threadId} />
      </div>
    </div>
  );
}
