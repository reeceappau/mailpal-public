import { GmailThreadMessage } from '@/types/gmail';

/**
 * Base64url encode a string (Gmail requirement)
 * Gmail requires base64url encoding (not standard base64):
 * - Replace + with -
 * - Replace / with _
 * - Remove padding = characters
 */
export function encodeBase64Url(str: string): string {
  return Buffer.from(str, 'utf-8')
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

/**
 * Build RFC 2822 formatted email message for Gmail
 * @param to - Recipient email(s)
 * @param subject - Email subject
 * @param body - Email body (plain text)
 * @param threadMessages - Original thread messages for threading headers
 * @returns Base64url encoded RFC 2822 message
 */
export function buildEmailMessage(
  to: string,
  subject: string,
  body: string,
  threadMessages?: GmailThreadMessage[]
): string {
  const lines: string[] = [
    `To: ${to}`,
    `Subject: ${subject}`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 7bit',
    '', // Blank line between headers and body
    body,
  ];

  const rawMessage = lines.join('\r\n');
  return encodeBase64Url(rawMessage);
}

/**
 * Extract email address from "Name <email@domain.com>" format
 * @param fromField - Email field in "Name <email>" or "email" format
 * @returns Extracted email address
 */
export function extractEmailAddress(fromField: string): string {
  const match = fromField.match(/<(.+)>/);
  return match ? match[1] : fromField;
}
