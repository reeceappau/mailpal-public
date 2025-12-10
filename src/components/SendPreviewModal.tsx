'use client';

import { X, Send, Loader2, CheckCircle } from 'lucide-react';
import { useState } from 'react';

interface SendPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  to: string;
  subject: string;
  body: string;
  onSend: () => Promise<void>;
}

export default function SendPreviewModal({
  isOpen,
  onClose,
  to,
  subject,
  body,
  onSend,
}: SendPreviewModalProps) {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSend = async () => {
    try {
      setSending(true);
      setError(null);
      await onSend();
      setSent(true);
      // Auto-close after 1.5 seconds on success
      setTimeout(() => {
        onClose();
        setSent(false);
      }, 1500);
    } catch (err: any) {
      setError(err.message || 'Failed to send email');
    } finally {
      setSending(false);
    }
  };

  return (
    // Modal backdrop
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg bg-white shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b p-4">
          <h2 className="text-lg font-semibold text-gray-900">
            {sent ? 'Email Sent!' : 'Confirm & Send'}
          </h2>
          <button
            onClick={onClose}
            disabled={sending}
            className="rounded-lg p-1 hover:bg-gray-100 disabled:opacity-50"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4">
          {sent ? (
            <div className="text-center py-8">
              <CheckCircle className="mx-auto h-12 w-12 text-green-600" />
              <p className="mt-4 text-lg font-medium text-gray-900">
                Your email has been sent successfully!
              </p>
            </div>
          ) : (
            <>
              {/* Preview fields */}
              <div>
                <label className="text-sm font-medium text-gray-700">To:</label>
                <p className="mt-1 text-sm text-gray-900">{to}</p>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">Subject:</label>
                <p className="mt-1 text-sm text-gray-900">{subject}</p>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">Message:</label>
                <div className="mt-1 rounded-lg border border-gray-200 bg-gray-50 p-4 max-h-96 overflow-y-auto">
                  <pre className="whitespace-pre-wrap font-sans text-sm text-gray-900">
                    {body}
                  </pre>
                </div>
              </div>

              {error && (
                <div className="rounded-lg bg-red-50 p-4 text-sm text-red-800">
                  {error}
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer */}
        {!sent && (
          <div className="flex justify-end gap-3 border-t p-4">
            <button
              onClick={onClose}
              disabled={sending}
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              onClick={handleSend}
              disabled={sending}
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:bg-blue-400"
            >
              {sending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Send Email
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
