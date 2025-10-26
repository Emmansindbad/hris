# 🎯 EASY Setup - No Docker Required!

## ⚡ Option 1: Neon.tech Cloud Database (Recommended - 2 Minutes)

### Why Neon?
- ✅ Completely FREE
- ✅ No installation needed
- ✅ Works immediately
- ✅ PostgreSQL in the cloud

### Step 1: Sign Up
1. Go to: https://neon.tech
2. Click "Sign Up"
3. Sign up with GitHub or Google

### Step 2: Create Project
1. Click "Create a project"
2. Name it: `sindbad-hris`
3. Choose your region
4. Click "Create"

### Step 3: Copy Connection String
You'll see a connection string like:
```
postgresql://username:password@ep-xxx-xxx.us-east-2.aws.neon.tech/hris
```

### Step 4: Create .env.local File
In your `sindbadtech-hris` folder, create a file named `.env.local` with:

```env
DATABASE_URL="paste-your-neon-connection-string-here"
NODE_ENV=development
UPLOADTHING_SECRET=
UPLOADTHING_APP_ID=
```

### Step 5: Run Commands
Open PowerShell in the `sindbadtech-hris` folder and run:

```powershell
# Setup database
npx prisma migrate deploy

# Add sample data
npm run seed

# Start the app
npm run dev
```

### Step 6: Open Browser
Go to: http://localhost:3000

**Done! 🎉**

---

## 🐛 If You Still Want Local Database

### Install PostgreSQL on Windows:

1. Download: https://www.postgresql.org/download/windows/
2. Run the installer
3. Use these settings:
   - Password: `postgres123` (or any password you remember)
   - Port: `5432` (default)
   - Click "Next" through all steps
4. After installation completes, create the database:

```bash
# Open Command Prompt as Administrator
# Navigate to PostgreSQL
cd "C:\Program Files\PostgreSQL\15\bin"

# Connect to PostgreSQL
psql -U postgres

# Enter your password when prompted
# Then run:
CREATE DATABASE hris;
CREATE USER sindbad WITH PASSWORD 'sindbad123';
GRANT ALL PRIVILEGES ON DATABASE hris TO sindbad;
\q
```

### Update .env.local:

```env
DATABASE_URL="postgresql://postgres:your-password@localhost:5432/hris"
NODE_ENV=development
UPLOADTHING_SECRET=
UPLOADTHING_APP_ID=
```

### Run Setup:

```powershell
npx prisma migrate deploy
npm run seed
npm run dev
```

---

## 📊 Recommended: Use Neon.tech

It's the easiest option and works immediately without any installation!

**Just sign up → get connection string → update .env.local → run setup commands**

Time: 5 minutes total!

