# MailPal

An AI-powered Gmail client built for my university project that helps you write email replies faster using Claude AI.

## What It Does

MailPal connects to your Gmail account and uses AI to generate email replies based on the conversation context. The main feature is the placeholder system - instead of giving you a rigid template, the AI generates replies with editable placeholders like `[DATE:tomorrow]` or `[TIME:2pm]` that you can click and modify before sending.

This was built as part of my Level 6 coursework to explore how AI can make email management less tedious while still giving users control over the final message.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Auth**: NextAuth.js v5 with Google OAuth
- **AI**: Claude 3.5 Sonnet via AWS Bedrock
- **APIs**: Gmail API for reading/sending emails
- **Deployment**: Docker-ready

## Key Features

### Gmail Integration
Authenticates with Google OAuth and requests the necessary scopes to read your inbox and send replies. All email data is fetched directly from Gmail - there's no database, everything is stateless.

### AI Reply Generation
When you open an email thread, you can select which messages to include as context and the AI generates a suitable reply. It understands the conversation flow and produces contextually appropriate responses.

### Smart Placeholder System
This is the core feature. Instead of static text, the AI generates replies with typed placeholders:
- `[DATE:tomorrow]` - dates that get formatted properly
- `[TIME:2pm]` - time suggestions
- `[NAME:...]` - recipient names
- `[LOCATION:...]` - meeting locations
- `[CUSTOM:...]` - any other variable info

You can click any placeholder to edit it inline before sending. The system also lets you refine the entire reply using natural language ("make it more formal", "add a thanks") and it'll regenerate while preserving your placeholder edits.

### Reply Refinement
After generating a reply, you can ask the AI to modify it with plain instructions like "make this shorter" or "sound more professional". It'll update the text while keeping the placeholder format intact.

## Setup

You'll need API credentials for both Google OAuth and AWS Bedrock.

### Environment Variables

Create a `.env.local` file:

```env
# Google OAuth (from Google Cloud Console)
GOOGLE_CLIENT_ID=your_client_id
GOOGLE_CLIENT_SECRET=your_client_secret

# NextAuth
NEXTAUTH_SECRET=your_random_secret
NEXTAUTH_URL=http://localhost:3000

# AWS Bedrock (for Claude AI)
AWS_ACCESS_KEY_ID=your_aws_key
AWS_SECRET_ACCESS_KEY=your_aws_secret
AWS_REGION=us-east-1
```

### Running Locally

```bash
npm install
npm run dev
```

Open http://localhost:3000 and sign in with your Google account.

### Docker

```bash
docker build -t mailpal .
docker run -p 3000:3000 --env-file .env.local mailpal
```

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── gmail/         # Gmail API routes (messages, threads, send)
│   │   └── ai/            # AI endpoints (generate, refine)
│   ├── inbox/             # Main inbox UI
│   └── login/             # Login page
├── components/            # React components
├── lib/
│   ├── bedrock.ts        # AWS Bedrock client
│   ├── placeholders.ts   # Placeholder parsing/resolution
│   └── email-utils.ts    # RFC 2822 email formatting
└── types/                # TypeScript definitions
```

## How It Works

1. Sign in with Google (requests Gmail read/send permissions)
2. Browse your inbox - fetched in real-time from Gmail API
3. Open a thread and select messages to use as context
4. Click "Generate Reply" to get an AI-generated response with placeholders
5. Edit placeholders by clicking them
6. Optionally refine the reply with natural language instructions
7. Preview and send directly through Gmail

The whole thing is stateless - no database needed. Your session tokens are stored in JWT cookies via NextAuth, and all email operations go straight to Gmail's API.

## Notes

- Built with Next.js server and client components
- Uses NextAuth middleware for route protection
- Email body parsing handles MIME multipart messages
- AWS Bedrock uses cross-region inference for Claude access
- All API routes validate the session before executing

This was a learning project to understand full-stack development with AI integration. The placeholder system was the most interesting part to build - getting the AI to consistently output the right format and then parsing/managing those placeholders on the client side took some iteration.