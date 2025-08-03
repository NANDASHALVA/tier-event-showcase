# Tier-Based Event Showcase

A responsive web application that allows logged-in users to view events based on their user tier (Free, Silver, Gold, Platinum). Users can only see events available to their tier or any lower tier.

## 🚀 Features

- **Authentication**: Clerk.dev integration for user management
- **Tier-Based Access**: Events filtered by user tier level
- **Responsive Design**: Mobile-friendly interface with Tailwind CSS
- **Real-time Updates**: Dynamic tier upgrades with immediate effect
- **Search & Filter**: Advanced event filtering and sorting
- **Loading States**: Smooth loading experiences with skeleton screens

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 (App Router)
- **Authentication**: Clerk.dev
- **Database**: Supabase (PostgreSQL)
- **Styling**: Tailwind CSS
- **Icons**: Font Awesome

## 📋 Prerequisites

Before running this application, you'll need:

1. **Clerk Account**: Sign up at [clerk.dev](https://clerk.dev)
2. **Supabase Account**: Sign up at [supabase.com](https://supabase.com)
3. **Node.js**: Version 18 or higher

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone <repository-url>
cd tier-event-showcase
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Setup

Create a `.env.local` file in the root directory:

```env
# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key_here
CLERK_SECRET_KEY=your_clerk_secret_key_here

# Supabase Database
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here

# Next.js
NEXTAUTH_URL=http://localhost:3000
```

### 4. Set Up Clerk

1. Go to your [Clerk Dashboard](https://dashboard.clerk.dev)
2. Create a new application
3. Copy your publishable key and secret key
4. Update the `.env.local` file with your keys

### 5. Set Up Supabase

1. Go to your [Supabase Dashboard](https://supabase.com/dashboard)
2. Create a new project
3. Go to Settings > API to get your URL and anon key
4. Update the `.env.local` file with your Supabase credentials
5. Run the SQL setup script:

```bash
# Copy the contents of supabase-setup.sql and run it in your Supabase SQL editor
```

### 6. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📊 Database Schema

The application uses a single `events` table with the following structure:

```sql
CREATE TABLE events (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  event_date TIMESTAMP WITH TIME ZONE NOT NULL,
  image_url TEXT NOT NULL,
  tier TEXT NOT NULL CHECK (tier IN ('free', 'silver', 'gold', 'platinum')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## 🎯 Tier System

- **Free**: Access to free events only
- **Silver**: Access to free + silver events
- **Gold**: Access to free + silver + gold events
- **Platinum**: Access to all events

## 🔧 API Endpoints

### Update User Tier
- **POST** `/api/update-tier`
- **Body**: `{ "tier": "silver" }`
- **Response**: `{ "success": true, "tier": "silver" }`

## 🎨 Customization

### Adding New Events

1. Add events to the `events` array in `src/lib/supabase.ts`
2. Or insert directly into your Supabase database

### Styling

The application uses Tailwind CSS. Custom styles are in `src/app/globals.css`.

### Tier Colors

Tier badge colors can be customized in the CSS:

```css
.tier-free { /* Free tier styling */ }
.tier-silver { /* Silver tier styling */ }
.tier-gold { /* Gold tier styling */ }
.tier-platinum { /* Platinum tier styling */ }
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add your environment variables in Vercel dashboard
4. Deploy!

### Other Platforms

The application can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform

## 🐛 Troubleshooting

### Common Issues

1. **Events not loading**: Check your Supabase connection and ensure the `events` table exists
2. **Authentication not working**: Verify your Clerk keys are correct
3. **Tier updates not working**: Ensure your Clerk secret key has the correct permissions

### Development Tips

- Use the browser console to debug API calls
- Check the Network tab for failed requests
- Verify environment variables are loaded correctly

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support

If you encounter any issues:

1. Check the troubleshooting section above
2. Review the console for error messages
3. Ensure all environment variables are set correctly
4. Verify your Supabase and Clerk configurations

---

Built with ❤️ using Next.js, Clerk, and Supabase
