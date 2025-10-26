# 🚀 Setup Without Docker (Alternative Methods)

## Option 1: Use Neon.tech Cloud Database (Recommended & FREE)

### Step 1: Sign Up for Neon

1. Go to: https://neon.tech
2. Sign up with GitHub/Google (Free tier available)
3. Click "Create a project"
4. Copy the connection string

### Step 2: Update .env.local

Create `.env.local` file with your Neon connection string:

```env
DATABASE_URL="postgresql://username:password@ep-xxx.region.aws.neon.tech/hris"
NODE_ENV=development
UPLOADTHING_SECRET=
UPLOADTHING_APP_ID=
```

### Step 3: Run Setup

```bash
cd sindbadtech-hris
npx prisma migrate deploy
npm run seed
npm run dev
```

Done! 🎉

---

## Option 2: Install Docker Desktop

If you want to use Docker locally:

1. Download Docker Desktop: https://www.docker.com/products/docker-desktop
2. Install it
3. Restart your computer
4. Run the setup commands again

---

## Option 3: Install PostgreSQL Directly

### Windows:

1. Download PostgreSQL: https://www.postgresql.org/download/windows/
2. Install with default settings
3. Remember the password you set

### Create Database:

```bash
# Open Command Prompt as Administrator
# Navigate to PostgreSQL bin folder (example):
cd "C:\Program Files\PostgreSQL\15\bin"

# Run psql
psql -U postgres

# Then run these SQL commands:
CREATE DATABASE hris;
CREATE USER sindbad WITH PASSWORD 'sindbad123';
GRANT ALL PRIVILEGES ON DATABASE hris TO sindbad;

# Exit
\q
```

### Update .env.local:

```env
DATABASE_URL="postgresql://sindbad:sindbad123@localhost:5432/hris"
NODE_ENV=development
UPLOADTHING_SECRET=
UPLOADTHING_APP_ID=
```

### Run Setup:

```bash
cd sindbadtech-hris
npx prisma migrate deploy
npm run seed
npm run dev
```

---

## ⚡ Quick Recommendation

**Easiest Option**: Use Neon.tech (Option 1)

It's:
- ✅ Free
- ✅ No installation required
- ✅ Works immediately
- ✅ Accessible from anywhere
- ✅ No Docker needed

Just sign up, get your connection string, update `.env.local`, and you're ready to go!

---

## 📋 Step-by-Step for Neon.tech

### 1. Create Account
Go to https://neon.tech and sign up

### 2. Create Project
Click "Create Project"
- Name: `sindbad-hris`
- Region: Choose closest to you
- Click "Create"

### 3. Copy Connection String
After project creation, you'll see a connection string like:
```
postgresql://username:password@ep-xxx-xxx.region.aws.neon.tech/hris
```

### 4. Create .env.local
In `sindbadtech-hris` folder, create `.env.local`:

```env
DATABASE_URL="your-neon-connection-string"
NODE_ENV=development
UPLOADTHING_SECRET=
UPLOADTHING_APP_ID=
```

### 5. Run Setup
```bash
npx prisma migrate deploy
npm run seed
npm run dev
```

### 6. Open Browser
Go to http://localhost:3000

Done! 🎉

