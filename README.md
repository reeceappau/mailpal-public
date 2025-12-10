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

### Week 3: COMPLETE
- ✅ Email thread view with full conversation history
- ✅ Thread detail page with message navigation
- ✅ Gmail thread API endpoint
- ✅ AI reply generation using AWS Bedrock (Claude Sonnet)
- ✅ Context-aware replies based on email thread history
- ✅ Reply display with regeneration option

### Week 4: COMPLETE
- ✅ Smart placeholders system
- ✅ Placeholder parser utility (`parseTextWithPlaceholders`)
- ✅ Interactive placeholder chips (color-coded by type)
- ✅ Click-to-edit functionality with inline editing
- ✅ Date resolution (e.g., "tomorrow" → actual date)
- ✅ Copy to clipboard with automatic placeholder resolution
- ✅ Support for DATE, TIME, NAME, LOCATION placeholder types

### Upcoming Weeks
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
      /auth/[...nextauth]         # NextAuth.js API routes
      /gmail
        /messages                 # Gmail API endpoint for fetching messages
        /thread                   # Gmail API endpoint for fetching thread details
      /ai
        /generate-reply           # AI reply generation endpoint (AWS Bedrock)
    /inbox
      MessageList.tsx             # Email list component
      page.tsx                    # Inbox page (protected)
      /[threadId]
        page.tsx                  # Thread detail page
        ReplyGenerator.tsx        # AI reply generator component
    /login                        # Login page
    page.tsx                      # Landing page
  /components
    PlaceholderChip.tsx           # Interactive placeholder chip component
  /lib
    bedrock.ts                    # AWS Bedrock integration utilities
    placeholders.ts               # Placeholder parsing and resolution utilities
  /types
    next-auth.d.ts                # TypeScript types for NextAuth
    gmail.ts                      # TypeScript types for Gmail messages and threads
  auth.ts                         # NextAuth.js configuration
  middleware.ts                   # Route protection middleware
```

## Features

1. **Google OAuth Authentication** ✅
   - Secure login with Gmail account
   - Access to Gmail API with proper scopes

2. **Email Management** ✅
   - View inbox with sender, subject, date, and snippet
   - Unread status indicators
   - Pagination with "Load More"
   - Read full email threads with conversation history
   - Click through to view complete thread details

3. **AI Reply Generation** ✅
   - Context-aware replies using AWS Bedrock (Claude Sonnet)
   - Based on entire email thread history
   - Professional tone and appropriate content
   - Regenerate option for alternative replies

4. **Smart Placeholders** ✅
   - Interactive placeholders: `[DATE:tomorrow]`, `[TIME:2pm]`, `[NAME:John]`, `[LOCATION:office]`
   - Click-to-edit functionality with inline editing
   - Color-coded chips (blue=DATE, purple=TIME, green=NAME, orange=LOCATION)
   - Smart date resolution (e.g., "tomorrow" → actual date)
   - Copy to clipboard with automatic placeholder resolution
   - Keyboard shortcuts (Enter to save, Escape to cancel)

5. **Natural Language Refinements** (Upcoming - Week 5)
   - "Make it more formal"
   - "Add a meeting request"
   - Regenerate with user feedback

6. **Send Emails** (Upcoming - Week 5)
   - Send replies through Gmail API
   - Preview before sending

## Development Timeline

- **Week 1**: Foundation & Authentication ✅
- **Week 2**: Gmail Integration (Inbox) ✅
- **Week 3**: Email Threads & AI Generation ✅
- **Week 4**: Smart Placeholders ✅
- **Week 5**: Refinement & Send (In Progress)
- **Week 6**: Polish & Deploy

## How Smart Placeholders Work

The smart placeholders system allows users to easily customize AI-generated email replies:

### Placeholder Types
- **DATE** (Blue): `[DATE:tomorrow]`, `[DATE:next Monday]`, `[DATE:December 15]`
- **TIME** (Purple): `[TIME:2pm]`, `[TIME:3:30pm]`
- **NAME** (Green): `[NAME:John]`, `[NAME:Sarah]`
- **LOCATION** (Orange): `[LOCATION:conference room]`, `[LOCATION:our office]`

### How It Works
1. **Generation**: Claude generates replies with placeholders in the format `[TYPE:value]`
2. **Parsing**: The `parseTextWithPlaceholders()` utility parses the text and identifies placeholders
3. **Display**: Placeholders are rendered as color-coded, clickable chips
4. **Editing**: Click any chip to edit its value inline
5. **Resolution**: When copying to clipboard, placeholders are automatically resolved:
   - `[DATE:tomorrow]` → "Tuesday, December 10, 2025"
   - `[DATE:next Monday]` → "Monday, December 16, 2025"
   - Other placeholders → their edited values

### Example
```
Original AI reply:
"I'll send the report by [DATE:tomorrow] and we can meet at [TIME:2pm] in [LOCATION:the office]."

After clicking "Copy to Clipboard":
"I'll send the report by Tuesday, December 10, 2025 and we can meet at 2pm in the office."
```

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

### AI Reply Generation Errors
- Ensure your AWS credentials have access to Bedrock
- Verify the Claude model (Sonnet) is enabled in your AWS region
- Check that `AWS_REGION`, `AWS_ACCESS_KEY_ID`, and `AWS_SECRET_ACCESS_KEY` are set in `.env.local`

### Port 3000 Already in Use
Kill the existing process:
```bash
lsof -ti:3000 | xargs kill -9
```
or
```bash
npm run dev -- -p 3001  # Use a different port
```

## License

University Final Year Project
