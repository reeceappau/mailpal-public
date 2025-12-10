export interface GmailMessage {
  id: string;
  threadId: string;
  subject: string;
  from: string;
  to: string;
  date: string;
  snippet: string;
  isUnread: boolean;
}

export interface GmailMessagesResponse {
  messages: GmailMessage[];
  nextPageToken?: string;
}

export interface GmailThreadMessage {
  id: string;
  from: string;
  to: string;
  cc?: string;
  subject: string;
  date: string;
  body: string;
  isUnread: boolean;
}

export interface GmailThread {
  id: string;
  messages: GmailThreadMessage[];
  subject: string;
}

// Send email request/response types
export interface SendEmailRequest {
  threadId: string;
  to: string;
  subject: string;
  body: string;
  threadMessages?: GmailThreadMessage[];
}

export interface SendEmailResponse {
  success: boolean;
  messageId?: string;
  threadId?: string;
}
