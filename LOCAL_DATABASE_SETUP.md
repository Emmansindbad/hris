# 🗄️ Local Database Setup Guide

## Quick Start Options

You have three options to run PostgreSQL locally:

### Option 1: Docker (Recommended - Easiest) 🐳

#### Step 1: Create Docker Compose File

Create `docker-compose.yml` in your project root:

```yaml
version: '3.8'

services:
  postgres:
    image: postgres:15-alpine
    container_name: sindbad-hris-db
    restart: always
    ports:
      - "5432:5432"
    environment:
      POSTGRES_USER: sindbad
      POSTGRES_PASSWORD: sindbad123
      POSTGRES_DB: hris
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

#### Step 2: Start the Database

```bash
cd sindbadtech-hris
docker-compose up -d
```

#### Step 3: Update `.env.local`

```env
DATABASE_URL="postgresql://sindbad:sindbad123@localhost:5432/hris?schema=public"
NODE_ENV=development
```

#### Step 4: Run Migrations and Seed

```bash
npx prisma migrate deploy
npm run seed
```

Done! 🎉

---

### Option 2: PostgreSQL Direct Installation 📦

#### Windows:

1. Download PostgreSQL from: https://www.postgresql.org/download/windows/
2. Install with default settings
3. Remember the password you set (default user: `postgres`)

#### Mac (using Homebrew):

```bash
brew install postgresql@15
brew services start postgresql@15
```

#### Linux (Ubuntu/Debian):

```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
sudo systemctl enable postgresql
```

#### Create Database:

```bash
# Connect to PostgreSQL
psql -U postgres

# Create database and user
CREATE DATABASE hris;
CREATE USER sindbad WITH PASSWORD 'sindbad123';
GRANT ALL PRIVILEGES ON DATABASE hris TO sindbad;

# Exit
\q
```

#### Update `.env.local`:

```env
DATABASE_URL="postgresql://sindbad:sindbad123@localhost:5432/hris?schema=public"
NODE_ENV=development
```

#### Run Migrations and Seed:

```bash
cd sindbadtech-hris
npx prisma migrate deploy
npm run seed
```

---

### Option 3: Cloud Database (Supabase/Neon) ☁️

#### Using Neon (Free PostgreSQL):

1. Go to: https://neon.tech
2. Sign up for free
3. Create a new project
4. Copy the connection string

Update `.env.local`:
```env
DATABASE_URL="postgresql://user:password@ep-xxx.region.aws.neon.tech/hris"
NODE_ENV=development
```

Run:
```bash
npx prisma migrate deploy
npm run seed
```

---

## 🎯 Recommended: Docker Setup

I'll create a Docker setup for you right now!

