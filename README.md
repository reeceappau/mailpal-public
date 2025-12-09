# AI-Powered Email Client

A web application that integrates Gmail API and AWS Bedrock (Claude) to provide AI-generated email replies with interactive placeholders and natural language refinements.

## Tech Stack

- **Frontend & Backend**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: NextAuth.js v5 with Google OAuth
- **APIs**: Gmail API, AWS Bedrock (Claude Sonnet)
- **Deployment**: Vercel
- **Icons**: Lucide React

## Project Status

### Week 1: COMPLETE
- ✅ Next.js 14 project initialized with TypeScript and Tailwind CSS
- ✅ NextAuth.js configured with Google OAuth
- ✅ Login page and authentication flow
- ✅ Protected routes with middleware
- ✅ Home page and basic UI structure
- ✅ Environment variables template

### Week 2: COMPLETE
- ✅ Gmail API integration
- ✅ Inbox view displaying emails
- ✅ Email list with sender, subject, date, and snippet
- ✅ Unread status indicators
- ✅ Pagination with "Load More" functionality
- ✅ Error handling and loading states

### Upcoming Weeks
- Week 3: Email thread view & AI reply generation
- Week 4: Smart placeholders system
- Week 5: Reply refinement & send functionality
- Week 6: Polish, testing, and deployment

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Google Cloud account
- AWS account with Bedrock access

### 1. Clone and Install

```bash
cd /path/to/project
npm install
```

### 2. Set Up Google OAuth

Follow the detailed guide in [GOOGLE_OAUTH_SETUP.md](./GOOGLE_OAUTH_SETUP.md) to:
1. Create a Google Cloud project
2. Enable Gmail API
3. Configure OAuth consent screen
4. Create OAuth 2.0 credentials

### 3. Configure Environment Variables

Copy the example file and fill in your credentials:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your values:

```env
# Generate this with: openssl rand -base64 32
NEXTAUTH_SECRET=your-generated-secret

NEXTAUTH_URL=http://localhost:3000

# From Google Cloud Console
GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-client-secret

# From AWS IAM
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your-aws-access-key
AWS_SECRET_ACCESS_KEY=your-aws-secret-key
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
/src
  /app
    /api
      /auth/[...nextauth]    # NextAuth.js API routes
      /gmail/messages        # Gmail API endpoint for fetching messages
    /inbox                   # Inbox page (protected) with MessageList component
    /login                   # Login page
    page.tsx                 # Landing page
  /types
    next-auth.d.ts          # TypeScript types for NextAuth
    gmail.ts                # TypeScript types for Gmail messages
  auth.ts                   # NextAuth.js configuration
  middleware.ts             # Route protection middleware
```

## Features (Planned)

1. **Google OAuth Authentication** ✅
   - Secure login with Gmail account
   - Access to Gmail API with proper scopes

2. **Email Management** ✅ (Week 2)
   - View inbox with sender, subject, date, and snippet
   - Unread status indicators
   - Pagination with "Load More"
   - Read full email threads with context (Week 3)

3. **AI Reply Generation** (Week 3)
   - Context-aware replies using AWS Bedrock
   - Based on email thread history

4. **Smart Placeholders** (Week 4)
   - Interactive placeholders: `[DATE:tomorrow]`, `[NAME:John]`
   - Click-to-edit functionality
   - Visual distinction with colored chips

5. **Natural Language Refinements** (Week 5)
   - "Make it more formal"
   - "Add a meeting request"
   - Regenerate with user feedback

6. **Send Emails** (Week 5)
   - Send replies through Gmail API
   - Preview before sending

## Development Timeline

- **Week 1**: Foundation & Authentication ✅
- **Week 2**: Gmail Integration (Inbox) ✅
- **Week 3**: Email Threads & AI Generation
- **Week 4**: Smart Placeholders
- **Week 5**: Refinement & Send
- **Week 6**: Polish & Deploy

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [NextAuth.js v5 Documentation](https://authjs.dev/)
- [Gmail API Documentation](https://developers.google.com/gmail/api)
- [AWS Bedrock Documentation](https://docs.aws.amazon.com/bedrock/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## Troubleshooting

### "Error: NEXTAUTH_SECRET is not set"
Generate a secret with `openssl rand -base64 32` and add it to `.env.local`

### OAuth redirect_uri_mismatch
Ensure the redirect URI in Google Cloud Console exactly matches:
```
http://localhost:3000/api/auth/callback/google
```

### "This app isn't verified" warning
Normal for development. Click "Advanced" → "Go to [app name] (unsafe)" to proceed.

## License

University Final Year Project
