# MailPal

**AI-Powered Email Assistant**

MailPal is a smart email client that integrates Gmail API and AWS Bedrock (Claude) to provide AI-generated email replies with interactive placeholders and natural language refinements.

## Tech Stack

- **Frontend & Backend**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: NextAuth.js v5 with Google OAuth
- **APIs**: Gmail API, AWS Bedrock (Claude Sonnet)
- **Deployment**: Railway (Docker)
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

### Week 5: COMPLETE
- ✅ Natural language reply refinement using AI
- ✅ Refinement API endpoint (`/api/ai/refine-reply`)
- ✅ Interactive refinement input with examples ("make it more formal", "add a meeting request")
- ✅ Gmail send integration with proper threading
- ✅ Send API endpoint (`/api/gmail/send`)
- ✅ Email preview modal before sending
- ✅ RFC 2822 email formatting utilities
- ✅ Automatic placeholder resolution when sending
- ✅ Success confirmation after sending

### Upcoming Weeks
- Week 6: Polish, testing, and deployment

## Getting Started

### Prerequisites

**For Local Development:**
- Node.js 20+ and npm
- Google Cloud account
- AWS account with Bedrock access

**For Production Deployment:**
- Docker installed (for local testing)
- Railway account (free tier available)
- GitHub account (for automatic deployments)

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

# Trust host for local development (required for NextAuth v5)
AUTH_TRUST_HOST=true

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
        /send                     # Gmail API endpoint for sending replies
      /ai
        /generate-reply           # AI reply generation endpoint (AWS Bedrock)
        /refine-reply             # AI reply refinement endpoint (AWS Bedrock)
    /inbox
      MessageList.tsx             # Email list component
      page.tsx                    # Inbox page (protected)
      /[threadId]
        page.tsx                  # Thread detail page
        ReplyGenerator.tsx        # AI reply generator component with refinement
    /login                        # Login page
    page.tsx                      # Landing page
  /components
    PlaceholderChip.tsx           # Interactive placeholder chip component
    SendPreviewModal.tsx          # Email preview and send confirmation modal
  /lib
    bedrock.ts                    # AWS Bedrock integration utilities
    placeholders.ts               # Placeholder parsing and resolution utilities
    email-utils.ts                # Email formatting and RFC 2822 utilities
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

5. **Natural Language Refinements** ✅
   - AI-powered reply refinement with natural language instructions
   - Examples: "Make it more formal", "Add a meeting request", "Make it shorter"
   - Preserves existing placeholders during refinement
   - Interactive refinement input with toggle visibility
   - Seamless integration with reply generator

6. **Send Emails** ✅
   - Send replies through Gmail API with proper threading
   - Preview modal before sending with to/subject/body preview
   - RFC 2822 email formatting
   - Automatic placeholder resolution when sending
   - Success confirmation with visual feedback
   - Proper Reply-To headers and In-Reply-To references

## Development Timeline

- **Week 1**: Foundation & Authentication ✅
- **Week 2**: Gmail Integration (Inbox) ✅
- **Week 3**: Email Threads & AI Generation ✅
- **Week 4**: Smart Placeholders ✅
- **Week 5**: Reply Refinement & Send Functionality ✅
- **Week 6**: Polish, Testing & Deployment (In Progress)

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

## How Natural Language Refinement Works

The refinement system allows you to modify AI-generated replies using simple natural language instructions:

### How It Works
1. **Generate**: Click "Generate Reply" to create an initial AI-powered response
2. **Refine**: Click "Refine Reply" to show the refinement input field
3. **Instruct**: Enter natural language instructions like:
   - "Make it more formal"
   - "Add a meeting request for next week"
   - "Make it shorter"
   - "Add more details about the project timeline"
   - "Change the tone to be more casual"
4. **Apply**: The AI refines the reply while preserving all placeholder formatting
5. **Iterate**: Continue refining until you're satisfied with the result

### Example Workflow
```
Initial AI reply:
"Thanks for your email. I can help with that. Let's meet [DATE:tomorrow] at [TIME:2pm]."

Refinement instruction: "Make it more formal and add a location"

Refined reply:
"Thank you for reaching out. I would be happy to assist you with this matter.
I propose we schedule a meeting on [DATE:tomorrow] at [TIME:2pm] in [LOCATION:Conference Room A]
to discuss the details further."
```

## How Email Sending Works

The email sending system integrates with Gmail API to send your AI-generated and refined replies:

### Sending Process
1. **Resolve**: All placeholders are automatically resolved to their final values
2. **Preview**: A modal displays the complete email (to, subject, body) for review
3. **Send**: Click "Send Email" to deliver via Gmail API
4. **Thread**: Email is properly threaded with the original conversation
5. **Confirm**: Success message appears and the reply is cleared

### Features
- **RFC 2822 Formatting**: Properly formatted email headers (From, To, Subject, Date, etc.)
- **Threading**: Emails are sent as replies using Gmail's `threadId` to maintain conversation history
- **References**: Proper `In-Reply-To` and `References` headers for email client compatibility
- **Error Handling**: Clear error messages if sending fails

## Deployment

### Docker (Local Testing)

The application includes a multi-stage Dockerfile optimized for Next.js 16 with standalone output mode.

**Build and test locally:**
```bash
# Build Docker image
docker build -t writer-app:latest .

# Run container
docker run -p 3000:3000 \
  -e NEXTAUTH_SECRET="your-secret" \
  -e NEXTAUTH_URL="http://localhost:3000" \
  -e AUTH_TRUST_HOST="true" \
  -e GOOGLE_CLIENT_ID="..." \
  -e GOOGLE_CLIENT_SECRET="..." \
  -e AWS_REGION="us-east-1" \
  -e AWS_ACCESS_KEY_ID="..." \
  -e AWS_SECRET_ACCESS_KEY="..." \
  writer-app:latest

# Test the application
curl http://localhost:3000
```

### Railway (Production)

The application is deployed on Railway with automatic deployments from GitHub.

**Live URL:** https://writer-production-0adc.up.railway.app

**Features:**
- Automatic deployments from `main` branch
- Free HTTPS domain included
- Environment variable management
- Automatic Docker builds from Dockerfile
- Zero-downtime deployments
- Built-in logging and monitoring

**Setup Steps:**
1. Sign up for Railway account at https://railway.app
2. Create new project and connect your GitHub repository
3. Railway auto-detects the Dockerfile and builds automatically
4. Configure environment variables in Railway dashboard:
   - `NEXTAUTH_SECRET` - Generate with `openssl rand -base64 32`
   - `NEXTAUTH_URL` - Your Railway domain (e.g., `https://writer-production-0adc.up.railway.app`)
   - `AUTH_TRUST_HOST` - Set to `true` (required for NextAuth v5)
   - `GOOGLE_CLIENT_ID` - From Google Cloud Console
   - `GOOGLE_CLIENT_SECRET` - From Google Cloud Console
   - `AWS_REGION` - e.g., `us-east-1`
   - `AWS_ACCESS_KEY_ID` - From AWS IAM
   - `AWS_SECRET_ACCESS_KEY` - From AWS IAM
5. Update Google OAuth redirect URI to include your Railway domain:
   - Add `https://your-railway-domain.up.railway.app/api/auth/callback/google`
6. Push to `main` branch to trigger automatic deployment

**Cost:**
- Free tier available with $5 monthly credit
- Pay-as-you-go pricing after free tier (~$5-15/month for low traffic)

**Key Files:**
- `Dockerfile` - Multi-stage Docker build
- `.dockerignore` - Optimize build context
- `next.config.ts` - Standalone output configuration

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

### Email Sending Errors
- Verify Gmail API has send permissions in your OAuth scopes
- Check that the Gmail API is enabled in your Google Cloud Console
- Ensure the user has granted `gmail.send` permission during OAuth flow
- If getting "insufficient permissions", re-authenticate the user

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
