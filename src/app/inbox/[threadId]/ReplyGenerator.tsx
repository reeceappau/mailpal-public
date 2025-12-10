'use client';

import { useState } from 'react';
import { GmailThreadMessage } from '@/types/gmail';
import { Sparkles, Loader2, AlertCircle, Copy, Check, Edit2, Send } from 'lucide-react';
import { parseTextWithPlaceholders, resolveTextWithPlaceholders, ParsedText } from '@/lib/placeholders';
import PlaceholderChip from '@/components/PlaceholderChip';
import SendPreviewModal from '@/components/SendPreviewModal';
import { extractEmailAddress } from '@/lib/email-utils';

interface ReplyGeneratorProps {
  messages: GmailThreadMessage[];
  threadId: string;
}

export default function ReplyGenerator({ messages, threadId }: ReplyGeneratorProps) {
  const [parsedReply, setParsedReply] = useState<ParsedText[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [refinementInput, setRefinementInput] = useState('');
  const [isRefining, setIsRefining] = useState(false);
  const [showRefinementInput, setShowRefinementInput] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);

  const generateReply = async () => {
    try {
      setLoading(true);
      setError(null);
      setParsedReply([]);

      const response = await fetch('/api/ai/generate-reply', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ messages }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate reply');
      }

      const data = await response.json();
      const parsed = parseTextWithPlaceholders(data.reply);
      setParsedReply(parsed);
    } catch (err: any) {
      setError(err.message || 'Failed to generate reply');
    } finally {
      setLoading(false);
    }
  };

  const handlePlaceholderUpdate = (id: string, newValue: string) => {
    setParsedReply((prev) =>
      prev.map((part) => {
        if (part.type === 'placeholder' && part.placeholder?.id === id) {
          return {
            ...part,
            placeholder: {
              ...part.placeholder,
              value: newValue,
            },
            content: `[${part.placeholder.type}:${newValue}]`,
          };
        }
        return part;
      })
    );
  };

  const copyToClipboard = async () => {
    try {
      // Resolve placeholders before copying
      const resolvedText = resolveTextWithPlaceholders(parsedReply);
      await navigator.clipboard.writeText(resolvedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy to clipboard:', err);
    }
  };

  const refineReply = async () => {
    if (!refinementInput.trim()) return;

    try {
      setIsRefining(true);
      setError(null);

      // Get current reply text (with placeholders intact)
      const currentReply = parsedReply
        .map((part) => part.content)
        .join('');

      const response = await fetch('/api/ai/refine-reply', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          currentReply,
          refinementPrompt: refinementInput,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to refine reply');
      }

      const data = await response.json();
      const parsed = parseTextWithPlaceholders(data.reply);
      setParsedReply(parsed); // Replace current reply (no history)
      setRefinementInput(''); // Clear input
      setShowRefinementInput(false); // Hide input
    } catch (err: any) {
      setError(err.message || 'Failed to refine reply');
    } finally {
      setIsRefining(false);
    }
  };

  const handleSend = async () => {
    const resolvedBody = resolveTextWithPlaceholders(parsedReply);
    const lastMessage = messages[messages.length - 1];
    const to = extractEmailAddress(lastMessage.from);
    const subject = lastMessage.subject.startsWith('Re:')
      ? lastMessage.subject
      : `Re: ${lastMessage.subject}`;

    const response = await fetch('/api/gmail/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        threadId,
        to,
        subject,
        body: resolvedBody,
        threadMessages: messages,
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to send email');
    }

    // Clear the reply after successful send
    setParsedReply([]);
    setShowPreviewModal(false);
  };

  return (
    <div className="mt-6 rounded-lg border-2 border-gray-200 bg-white p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-blue-600" />
          <h3 className="text-lg font-semibold text-gray-900">AI Reply Generator</h3>
        </div>
        {parsedReply.length === 0 && !loading && (
          <button
            onClick={generateReply}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
          >
            <Sparkles className="h-4 w-4" />
            Generate Reply
          </button>
        )}
      </div>

      {loading && (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <Loader2 className="mx-auto h-8 w-8 animate-spin text-blue-600" />
            <p className="mt-4 text-sm text-gray-600">
              Generating AI-powered reply...
            </p>
          </div>
        </div>
      )}

      {error && (
        <div className="rounded-lg bg-red-50 p-4">
          <div className="flex items-center gap-2 text-red-800">
            <AlertCircle className="h-5 w-5" />
            <p className="text-sm font-medium">{error}</p>
          </div>
          <button
            onClick={generateReply}
            className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
          >
            Try Again
          </button>
        </div>
      )}

      {parsedReply.length > 0 && !loading && (
        <div>
          <div className="rounded-lg bg-gray-50 p-4 border border-gray-200">
            <div className="whitespace-pre-wrap font-sans text-sm text-gray-900 leading-relaxed">
              {parsedReply.map((part, index) => {
                if (part.type === 'text') {
                  return <span key={index}>{part.content}</span>;
                } else if (part.type === 'placeholder' && part.placeholder) {
                  return (
                    <PlaceholderChip
                      key={part.placeholder.id}
                      placeholder={part.placeholder}
                      onUpdate={handlePlaceholderUpdate}
                    />
                  );
                }
                return null;
              })}
            </div>
          </div>

          <div className="mt-4 flex gap-3">
            <button
              onClick={() => setShowPreviewModal(true)}
              className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-green-700"
            >
              <Send className="h-4 w-4" />
              Send Email
            </button>

            <button
              onClick={copyToClipboard}
              className="flex items-center gap-2 rounded-lg bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-200"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Copy to Clipboard
                </>
              )}
            </button>

            <button
              onClick={generateReply}
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
            >
              <Sparkles className="h-4 w-4" />
              Regenerate
            </button>
          </div>

          {/* Refinement Controls */}
          <div className="mt-4 rounded-lg border border-gray-200 bg-gray-50 p-4">
            <button
              onClick={() => setShowRefinementInput(!showRefinementInput)}
              className="flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700"
            >
              <Edit2 className="h-4 w-4" />
              {showRefinementInput ? 'Hide Refinement' : 'Refine with AI'}
            </button>

            {showRefinementInput && (
              <div className="mt-3 space-y-2">
                <input
                  type="text"
                  value={refinementInput}
                  onChange={(e) => setRefinementInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && refineReply()}
                  placeholder='e.g., "make it more formal" or "add a meeting request"'
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  disabled={isRefining}
                />
                <button
                  onClick={refineReply}
                  disabled={!refinementInput.trim() || isRefining}
                  className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  {isRefining ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Refining...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      Refine Reply
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          <p className="mt-4 text-xs text-gray-500">
            💡 Tip: Click on any colored placeholder to edit it. When you copy, placeholders will be
            automatically resolved to their actual values.
          </p>
        </div>
      )}

      {parsedReply.length === 0 && !loading && !error && (
        <p className="text-sm text-gray-600">
          Click "Generate Reply" to create an AI-powered response with smart placeholders.
        </p>
      )}

      {/* Send Preview Modal */}
      {parsedReply.length > 0 && messages.length > 0 && (
        <SendPreviewModal
          isOpen={showPreviewModal}
          onClose={() => setShowPreviewModal(false)}
          to={extractEmailAddress(messages[messages.length - 1].from)}
          subject={
            messages[messages.length - 1].subject.startsWith('Re:')
              ? messages[messages.length - 1].subject
              : `Re: ${messages[messages.length - 1].subject}`
          }
          body={resolveTextWithPlaceholders(parsedReply)}
          onSend={handleSend}
        />
      )}
    </div>
  );
}
