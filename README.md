# VIT Event Management System

A modern web application for VIT college club leaders to upload and manage their events.

## Features

- 🔐 Authentication system for club leaders
- 📅 Event upload with poster, name, and date
- 🖼️ Image upload to Cloudinary
- 🗄️ MongoDB database for data storage
- 📱 Responsive design with Tailwind CSS
- 🎯 Club-specific event management

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: MongoDB with Mongoose
- **Authentication**: NextAuth.js
- **Image Storage**: Cloudinary
- **Styling**: Tailwind CSS

## Setup Instructions

### 1. Install Dependencies

Already done! Dependencies are installed.

### 2. Configure Environment Variables

Update the `.env.local` file with your actual credentials:

```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/event-vit-student
# OR use MongoDB Atlas connection string:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/event-vit-student

# NextAuth Configuration
NEXTAUTH_SECRET=your-super-secret-key-change-this-in-production
NEXTAUTH_URL=http://localhost:3000

# Cloudinary (for image uploads)
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

### 3. Set up MongoDB

**Option A: Local MongoDB**
- Install MongoDB locally
- Start MongoDB service: `mongod`

**Option B: MongoDB Atlas (Cloud)**
- Create a free account at https://www.mongodb.com/cloud/atlas
- Create a new cluster
- Get your connection string
- Replace MONGODB_URI in `.env.local`

### 4. Set up Cloudinary

1. Create a free account at https://cloudinary.com
2. Go to Dashboard
3. Copy your:
   - Cloud Name
   - API Key
   - API Secret
4. Update the Cloudinary variables in `.env.local`

### 5. Generate NextAuth Secret

Run this command to generate a secure secret:
```bash
openssl rand -base64 32
```

Update `NEXTAUTH_SECRET` in `.env.local` with the generated value.

### 6. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

### For Club Leaders

1. **Register**: Go to `/register` and create an account with:
   - Your name
   - Email
   - Password
   - Club name

2. **Login**: Use your credentials to log in at `/login`

3. **Upload Events**: 
   - Go to dashboard
   - Fill in event name, date
   - Upload event poster (image file)
   - Click "Upload Event"

4. **View All Events**: See all events from all clubs on the dashboard

5. **Delete Events**: Only delete events you created

## Project Structure

```
├── app/
│   ├── api/
│   │   ├── auth/[...nextauth]/    # NextAuth API route
│   │   ├── events/                # Event CRUD operations
│   │   └── register/              # User registration
│   ├── dashboard/                 # Main dashboard page
│   ├── login/                     # Login page
│   ├── register/                  # Registration page
│   ├── layout.tsx                 # Root layout
│   ├── page.tsx                   # Home page
│   ├── globals.css                # Global styles
│   └── providers.tsx              # Session provider
├── lib/
│   ├── auth.ts                    # NextAuth configuration
│   └── mongodb.ts                 # MongoDB connection
├── models/
│   ├── User.ts                    # User schema
│   └── Event.ts                   # Event schema
├── .env.local                     # Environment variables
├── next.config.js                 # Next.js configuration
├── tailwind.config.ts             # Tailwind CSS configuration
└── package.json                   # Dependencies
```

## API Endpoints

- `POST /api/register` - Register new club leader
- `POST /api/auth/signin` - Login
- `GET /api/events` - Get all events
- `POST /api/events` - Create new event (requires authentication)
- `DELETE /api/events?id={eventId}` - Delete event (requires authentication)

## Security Features

- Password hashing with bcryptjs
- JWT-based authentication
- Protected API routes
- User can only delete their own events

## License

MIT
