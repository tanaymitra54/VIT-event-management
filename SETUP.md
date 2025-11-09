# VIT Event Management System - Setup Guide

## Prerequisites
- Node.js (v18 or higher)
- MongoDB Atlas account
- Cloudinary account
- Google Cloud Console account (for OAuth)

## Installation Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Create a `.env.local` file in the root directory with the following:

```env
# MongoDB Connection
MONGODB_URI=your-mongodb-atlas-connection-string

# NextAuth Configuration
NEXTAUTH_SECRET=generate-a-random-secret-key
NEXTAUTH_URL=http://localhost:3000

# Google OAuth
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# Cloudinary (for image uploads)
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

### 3. Set Up Required Services

#### MongoDB Atlas
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Create a database user
4. Get the connection string and update `MONGODB_URI` in `.env.local`

#### Cloudinary
1. Sign up at https://cloudinary.com
2. Get your credentials from the dashboard
3. Update the Cloudinary variables in `.env.local`

#### Google OAuth
1. Go to https://console.cloud.google.com
2. Create a new project
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URI: `http://localhost:3000/api/auth/callback/google`
6. Update the Google OAuth variables in `.env.local`

#### Generate NextAuth Secret
Run this command:
```bash
openssl rand -base64 32
```
Copy the output and use it for `NEXTAUTH_SECRET`

### 4. Configure Admin Access
To set admin email, edit `lib/auth.ts` and update this line:
```typescript
const allowedAdminEmails = ['your-email@gmail.com'];
```

Also update in `app/api/events/route.ts`:
```typescript
const adminEmails = ['your-email@gmail.com'];
```

### 5. Run the Development Server
```bash
npm run dev
```

Open http://localhost:3000

## Features

### For Club Leaders (Public Access)
- Go to `/dashboard`
- Upload events without login
- Add event name, club name, date, and poster image

### For Admin (Login Required)
- Go to `/login`
- Login with Google (admin email only)
- Access `/admin` dashboard
- View all events
- Delete any event

## Project Structure
- `/app` - Next.js app directory
- `/lib` - Authentication and database configuration
- `/models` - MongoDB schemas (User, Event)
- `/app/api` - API routes for events and authentication

## Support
For issues or questions, contact the original developer.
