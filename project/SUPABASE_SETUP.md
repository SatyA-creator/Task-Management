# Supabase Setup Guide

## Step 1: Create Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Sign up or log in to your account
3. Click "New Project"
4. Fill in the project details:
   - **Name**: `TaskFlow` (or your preferred name)
   - **Organization**: Select your organization
   - **Database Password**: Create a strong password (save this!)
   - **Region**: Choose the closest region to your users
5. Click "Create new project"
6. Wait for the project to be set up (usually takes 1-2 minutes)

## Step 2: Get Your Project Credentials

After your project is created:

1. Go to **Settings** → **API** in your Supabase dashboard
2. Copy the following values:
   - **Project URL** (e.g., https://your-project-id.supabase.co)
   - **Project API Key** (anon/public key)
   - **Database URL** (from Settings → Database → Connection string → URI)

## Step 3: Update Environment Variables

Update your `.env.local` file with the Supabase credentials:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Database URL for Prisma (get from Supabase Settings → Database)
DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@db.your-project-id.supabase.co:5432/postgres?pgbouncer=true&connection_limit=1"

# Direct connection for migrations (without pgbouncer)
DIRECT_URL="postgresql://postgres:[YOUR-PASSWORD]@db.your-project-id.supabase.co:5432/postgres"

# JWT Secret
JWT_SECRET=your-super-secret-jwt-key-for-development-only
JWT_EXPIRES_IN=7d

# Node Environment
NODE_ENV=development

# Next.js
NEXT_PUBLIC_API_URL=http://localhost:3000
PORT=3000
```

## Step 4: Configure Prisma for Supabase

The Prisma schema has been updated to work with Supabase PostgreSQL.

## Step 5: Run Database Migration

```bash
# Push the schema to Supabase
npx prisma db push

# Generate Prisma client
npx prisma generate

# (Optional) Seed the database with sample data
npx prisma db seed
```

## Step 6: Enable Row Level Security (Optional but Recommended)

In your Supabase dashboard:

1. Go to **Authentication** → **Settings**
2. Enable "Enable Row Level Security" for better security
3. Set up RLS policies as needed

## Step 7: Test the Connection

```bash
# Test the application
npm run dev
```

## Supabase Features You Can Use

1. **Database**: PostgreSQL with real-time subscriptions
2. **Authentication**: Built-in auth with multiple providers
3. **Storage**: File uploads and management
4. **Edge Functions**: Serverless functions
5. **Real-time**: Live data updates
6. **Dashboard**: Visual database management

## Troubleshooting

- **Connection Issues**: Make sure your IP is allowed in Supabase (usually auto-configured)
- **Migration Errors**: Check that your DATABASE_URL is correct
- **Auth Issues**: Verify your API keys are correct and not expired

Your Supabase project is now ready to use!