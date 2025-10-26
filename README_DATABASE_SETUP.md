# 🗄️ Complete Local Database Setup

## ✅ What I Created For You

I've created a complete local database setup with Docker! Here's what you have:

### Files Created:
1. ✅ `docker-compose.yml` - PostgreSQL database configuration
2. ✅ `prisma/seed.ts` - Sample data generator
3. ✅ `QUICK_START.md` - Step-by-step setup guide
4. ✅ `.env.local` - Database connection file (you need to create this)

---

## 🚀 Quick Setup (5 Minutes)

### Step 1: Create .env.local File

Create a file named `.env.local` in the `sindbadtech-hris` folder with this content:

```env
DATABASE_URL="postgresql://sindbad:sindbad123@localhost:5432/hris?schema=public"
NODE_ENV=development
UPLOADTHING_SECRET=
UPLOADTHING_APP_ID=
```

### Step 2: Start Docker Database

```bash
cd sindbadtech-hris
docker-compose up -d
```

Wait 10 seconds for the database to start.

### Step 3: Run Migrations

```bash
npx prisma migrate deploy
```

### Step 4: Seed the Database

```bash
npm run seed
```

You should see:
```
🌱 Starting database seed...
✅ Created 5 projects
✅ Created 5 employees
✅ Created time records for last 30 days
✅ Created payroll records for last 6 months
🎉 Database seed completed successfully!
```

### Step 5: Generate Prisma Client (if needed)

```bash
npx prisma generate
```

### Step 6: Start the App

```bash
npm run dev
```

### Step 7: Open Browser

Go to: http://localhost:3000

Login as Admin to test!

---

## 📊 What's In The Database

After running the seed, you'll have:

### 👥 5 Employees:
1. **Ahmed Hassan** - Senior Developer - $8,000/month
2. **Fatima Ali** - Data Analyst - $6,000/month
3. **Mohammed Saleh** - HR Manager - $7,500/month
4. **Sarah Abdullah** - Frontend Developer - $5,500/month
5. **Omar Hassan** - Marketing Specialist - $5,000/month

### 📁 5 Projects:
- HRIS System (in progress)
- Seed Project (initiation)
- Web SEO (in progress)
- Implementation DS (completed)
- Non-Project Work (in progress)

### 📅 Time Records:
- Last 30 days of time records
- Different activities (developing, meeting, testing, etc.)
- Working hours for all employees

### 💰 Payroll Records:
- Last 6 months of payroll data
- For all 5 employees
- With GOSI, deductions, etc.

---

## 🛑 Managing the Database

### Start the database:
```bash
docker-compose up -d
```

### Stop the database:
```bash
docker-compose down
```

### Check database status:
```bash
docker ps
```

### View database logs:
```bash
docker logs sindbad-hris-db
```

### Delete all data and start fresh:
```bash
docker-compose down -v
npx prisma migrate deploy
npm run seed
```

---

## 🐛 Troubleshooting

### Error: "Can't reach database server"

**Check if Docker is running:**
```bash
docker ps
```

If `sindbad-hris-db` is not listed, start it:
```bash
docker-compose up -d
```

### Error: "Port 5432 already in use"

You have PostgreSQL installed locally. Either:
1. Stop local PostgreSQL, OR
2. Change the port in `docker-compose.yml`

### Error: "Database does not exist"

Run migrations:
```bash
npx prisma migrate deploy
```

### Database connection refused

Make sure Docker is running:
```bash
docker ps
```

Start the database:
```bash
docker-compose up -d
```

---

## 📝 Database Credentials

- **Type**: PostgreSQL 15
- **Host**: localhost
- **Port**: 5432
- **Database**: hris
- **Username**: sindbad
- **Password**: sindbad123
- **Connection String**: `postgresql://sindbad:sindbad123@localhost:5432/hris`

---

## 🎯 Testing Checklist

After setup, test these features:

- [ ] Login as Admin
- [ ] View `/employees` - See all 5 employees
- [ ] View `/timesheet` - See time records
- [ ] View `/payroll` - See payroll records
- [ ] Export data as CSV
- [ ] Filter and search data

---

## 🎉 Ready!

Your local database is ready with realistic test data!

**Start testing now:**
```bash
cd sindbadtech-hris
docker-compose up -d  # Start database
npm run seed          # Populate data
npm run dev           # Start app
```

Then open http://localhost:3000

Happy testing! 🚀

