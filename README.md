# MailPal

**AI-Powered Email Assistant for Smart Email Management**

A modern email client that integrates Gmail API with Claude AI to provide intelligent email replies featuring interactive placeholders and natural language refinements.

## Overview

MailPal streamlines email communication by leveraging artificial intelligence to generate contextual responses. The application analyzes email threads and produces appropriate replies with customizable placeholders, allowing users to quickly personalize and send professional emails.

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: NextAuth.js v5 with Google OAuth
- **APIs**: Gmail API, AWS Bedrock (Claude Sonnet)
- **Deployment**: Docker, Railway
- **Icons**: Lucide React

## Key Features

### 1. Gmail Integration
- OAuth 2.0 authentication with Google
- Read and send emails through Gmail API
- Thread-based conversation view
- Unread status indicators and pagination

### 2. AI-Powered Reply Generation
- Context-aware replies using Claude AI (AWS Bedrock)
- Analyzes entire email thread for appropriate responses
- Regeneration capability for alternative suggestions

### 3. Smart Placeholder System
Interactive placeholders enable quick personalization:
- **DATE** (Blue): `[DATE:tomorrow]`, `[DATE:next Monday]`
- **TIME** (Purple): `[TIME:2pm]`, `[TIME:3:30pm]`
- **NAME** (Green): `[NAME:John]`, `[NAME:Sarah]`
- **LOCATION** (Orange): `[LOCATION:conference room]`

Features:
- Click-to-edit inline functionality
- Intelligent date resolution
- Color-coded visual indicators
- Automatic resolution when sending

### 4. Natural Language Refinement
Modify AI-generated replies using simple instructions:
- "Make it more formal"
- "Add a meeting request for next week"
- "Make it shorter"
- Preserves placeholder formatting during refinement

### 5. Email Sending
- RFC 2822 compliant email formatting
- Proper email threading and reply headers
- Preview modal before sending
- Automatic placeholder resolution

## Project Structure

```
/src
  /app
    /api
      /auth/[...nextauth]     # Authentication endpoints
      /gmail                   # Gmail API integration
        /messages              # Fetch inbox messages
        /thread                # Fetch thread details
        /send                  # Send email replies
      /ai                      # AI integration
        /generate-reply        # Generate AI responses
        /refine-reply          # Refine with natural language
    /inbox
      MessageList.tsx          # Email list component
      page.tsx                 # Main inbox view
      /[threadId]
        page.tsx               # Thread detail view
        ReplyGenerator.tsx     # AI reply interface
    /login                     # Authentication page
    page.tsx                   # Landing page
  /components
    PlaceholderChip.tsx        # Interactive placeholder component
    SendPreviewModal.tsx       # Email preview modal
  /lib
    bedrock.ts                 # AWS Bedrock integration
    placeholders.ts            # Placeholder utilities
    email-utils.ts             # Email formatting utilities
  /types
    next-auth.d.ts            # NextAuth type definitions
    gmail.ts                   # Gmail type definitions
  auth.ts                      # NextAuth configuration
  middleware.ts                # Route protection
```

## Installation

### Prerequisites
- Node.js 20+
- Google Cloud account with Gmail API access
- AWS account with Bedrock access
- Docker (for production deployment)

### Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd mailpal
   npm install
   ```

2. **Configure Google OAuth**
   - Create project in Google Cloud Console
   - Enable Gmail API
   - Create OAuth 2.0 credentials with these scopes:
     - `https://www.googleapis.com/auth/gmail.readonly`
     - `https://www.googleapis.com/auth/gmail.send`
     - `https://www.googleapis.com/auth/userinfo.email`
     - `https://www.googleapis.com/auth/userinfo.profile`
   - Add authorized redirect URI: `http://localhost:3000/api/auth/callback/google`

3. **Configure AWS Bedrock**
   - Create IAM user with Bedrock access
   - Enable Claude Sonnet model in your region
   - Note access key and secret key

4. **Environment Variables**

   Create `.env.local`:
   ```env
   # NextAuth
   NEXTAUTH_SECRET=<generate with: openssl rand -base64 32>
   NEXTAUTH_URL=http://localhost:3000
   AUTH_TRUST_HOST=true

   # Google OAuth
   GOOGLE_CLIENT_ID=<your-client-id>.apps.googleusercontent.com
   GOOGLE_CLIENT_SECRET=<your-client-secret>

   # AWS Bedrock
   AWS_REGION=us-east-1
   AWS_ACCESS_KEY_ID=<your-access-key>
   AWS_SECRET_ACCESS_KEY=<your-secret-key>
   ```

5. **Run development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000)

## Deployment

### Docker

Build and run with Docker:

```bash
# Build image
docker build -t mailpal:latest .

# Run container
docker run -p 3000:3000 \
  -e NEXTAUTH_SECRET="..." \
  -e NEXTAUTH_URL="http://localhost:3000" \
  -e GOOGLE_CLIENT_ID="..." \
  -e GOOGLE_CLIENT_SECRET="..." \
  -e AWS_ACCESS_KEY_ID="..." \
  -e AWS_SECRET_ACCESS_KEY="..." \
  mailpal:latest
```

### Railway

1. Connect GitHub repository to Railway
2. Configure environment variables in dashboard
3. Railway auto-deploys from Dockerfile
4. Update Google OAuth redirect URI with Railway domain

## How It Works

### Reply Generation Workflow

1. User selects an email thread
2. Application fetches complete thread history
3. Thread context is sent to Claude AI via AWS Bedrock
4. AI generates contextual reply with smart placeholders
5. User can edit placeholders inline or refine the entire reply
6. Preview modal shows final email before sending
7. Email is sent via Gmail API with proper threading

### Placeholder Resolution

Placeholders in format `[TYPE:value]` are:
- Displayed as interactive, color-coded chips
- Editable through click-to-edit interface
- Automatically resolved when copying or sending:
  - `[DATE:tomorrow]` → "Tuesday, December 15, 2024"
  - `[TIME:2pm]` → "2pm"
  - `[NAME:John]` → "John"
  - `[LOCATION:office]` → "office"

## Development Timeline

- **Week 1**: Authentication and project setup
- **Week 2**: Gmail API integration and inbox view
- **Week 3**: Email thread view and AI reply generation
- **Week 4**: Smart placeholder system
- **Week 5**: Reply refinement and email sending
- **Week 6**: Testing, optimization, and deployment

## Security Considerations

- OAuth 2.0 for secure Gmail access
- Environment variables for sensitive credentials
- HTTPS required for production
- Middleware-based route protection
- Security headers configuration
- Input sanitization for AI prompts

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

## License

University Final Year Project
