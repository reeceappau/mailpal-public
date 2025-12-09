# Google Cloud OAuth 2.0 Setup Guide

Follow these steps to set up Google OAuth and Gmail API access for your project.

## Step 1: Create Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click "Select a project" → "New Project"
3. Name: `ai-email-client` (or your preferred name)
4. Click "Create"

## Step 2: Enable Gmail API

1. In the Cloud Console, go to **APIs & Services** → **Library**
2. Search for "Gmail API"
3. Click on "Gmail API" and click **Enable**

## Step 3: Configure OAuth Consent Screen

1. Go to **APIs & Services** → **OAuth consent screen**
2. Choose **External** (unless you have a Google Workspace)
3. Click **Create**

### Fill in the form:
- **App name**: `AI Email Client`
- **User support email**: Your email
- **Developer contact**: Your email
- Click **Save and Continue**

### Scopes (Step 2):
1. Click **Add or Remove Scopes**
2. Manually add these scopes:
   ```
   https://www.googleapis.com/auth/gmail.readonly
   https://www.googleapis.com/auth/gmail.send
   https://www.googleapis.com/auth/userinfo.email
   https://www.googleapis.com/auth/userinfo.profile
   ```
3. Click **Update** → **Save and Continue**

### Test Users (Step 3):
1. Click **Add Users**
2. Add your Gmail address (you'll use this for testing)
3. Click **Save and Continue**

## Step 4: Create OAuth 2.0 Credentials

1. Go to **APIs & Services** → **Credentials**
2. Click **Create Credentials** → **OAuth client ID**
3. Choose **Web application**
4. Name: `NextAuth Client`

### Authorized redirect URIs:
Add these URLs (you'll use the first for local development):
```
http://localhost:3000/api/auth/callback/google
https://your-production-domain.vercel.app/api/auth/callback/google
```

5. Click **Create**

## Step 5: Save Your Credentials

After creation, you'll see a popup with:
- **Client ID**: Copy this
- **Client Secret**: Copy this

**IMPORTANT**: Keep these secret! You'll add them to your `.env.local` file.

## Step 6: Add to Environment Variables

Create a `.env.local` file in your project root:

```env
GOOGLE_CLIENT_ID=your-client-id-here.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-client-secret-here
NEXTAUTH_SECRET=your-random-secret-here
NEXTAUTH_URL=http://localhost:3000
```

To generate `NEXTAUTH_SECRET`, run:
```bash
openssl rand -base64 32
```

## Verification

You should now have:
- ✅ Gmail API enabled
- ✅ OAuth consent screen configured
- ✅ Test user added (your email)
- ✅ OAuth 2.0 credentials created
- ✅ Client ID and Secret saved in `.env.local`

## Troubleshooting

### "Access blocked: This app's request is invalid"
- Make sure all scopes are added correctly
- Verify redirect URIs match exactly (including http vs https)

### "This app isn't verified"
- This is normal for development
- Click "Advanced" → "Go to [app name] (unsafe)" for testing
- For production, you'll need to verify the app

## Next Steps

Once you've completed these steps, you're ready to implement NextAuth.js authentication!
