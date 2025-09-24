# PostgreSQL Setup Instructions

## Option 1: Using Docker (Recommended)
```bash
# Pull PostgreSQL image
docker pull postgres:15

# Run PostgreSQL container
docker run --name taskmanager-postgres -e POSTGRES_PASSWORD=your_password -e POSTGRES_DB=taskmanager -p 5432:5432 -d postgres:15
```

## Option 2: Local Installation
1. Download PostgreSQL from https://www.postgresql.org/download/
2. Install and set up with:
   - Username: postgres (or your preferred username)
   - Password: your_password
   - Database: taskmanager
   - Port: 5432

## Environment Setup
Update your `.env.local` file with your PostgreSQL connection:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/taskmanager?schema=public"
```

Replace:
- `username` with your PostgreSQL username
- `password` with your PostgreSQL password
- `taskmanager` with your database name

## Database Migration
After setting up PostgreSQL, run:

```bash
# Generate and run the database migration
npx prisma migrate dev --name init

# Generate Prisma client
npx prisma generate

# (Optional) Open Prisma Studio to view your database
npx prisma studio
```

## Test Connection
```bash
# Test if the database connection works
npx prisma db push
```