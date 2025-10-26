# 🚀 Quick Start - Setup Local Database in 5 Minutes

## Prerequisites

- Docker Desktop installed ([Download](https://www.docker.com/products/docker-desktop))
- Node.js 18+ installed

## Step-by-Step Setup

### 1. Start the Database

Open a terminal in the `sindbadtech-hris` folder and run:

```bash
cd sindbadtech-hris

# Start PostgreSQL database (Docker)
docker-compose up -d
```

Wait 10 seconds for the database to start.

### 2. Check if Database is Running

```bash
docker ps
```

You should see `sindbad-hris-db` running.

### 3. Create .env.local File

Create a file named `.env.local` in the `sindbadtech-hris` folder with this content:

```env
DATABASE_URL="postgresql://sindbad:sindbad123@localhost:5432/hris?schema=public"
NODE_ENV=development
UPLOADTHING_SECRET=
UPLOADTHING_APP_ID=
```

### 4. Run Database Migrations

```bash
npx prisma migrate deploy
```

### 5. Seed the Database with Sample Data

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

### 6. Generate Prisma Client (if needed)

```bash
npx prisma generate
```

### 7. Start the Development Server

```bash
npm run dev
```

### 8. Open Your Browser

Go to: http://localhost:3000

Login as Admin or Employee to test the application!

---

## 🎯 What You Get

After setup, your database includes:

✅ **5 Employees** with full profiles  
✅ **5 Projects** to work on  
✅ **90+ Time Records** (last 30 days)  
✅ **30 Payroll Records** (last 6 months)  

## ✅ Quick Test Checklist

- [ ] Login as Admin
- [ ] View Employees page
- [ ] View Timesheet page
- [ ] View Payroll page
- [ ] Check Dashboard

## 🛑 Stop the Database

When you're done:

```bash
docker-compose down
```

To delete all data and start fresh:

```bash
docker-compose down -v
```

Then run steps 4-6 again.

## 🐛 Troubleshooting

### Error: "Can't reach database server"

**Solution**: Make sure Docker is running
```bash
docker-compose up -d
```

### Error: "Port 5432 already in use"

**Solution**: Stop any existing PostgreSQL service or change the port in `docker-compose.yml`

### Error: "No migrations found"

**Solution**: Run migrations again
```bash
npx prisma migrate deploy
```

---

## 📊 Database Credentials

- **Host**: localhost
- **Port**: 5432
- **Database**: hris
- **Username**: sindbad
- **Password**: sindbad123

---

## 🎉 Success!

Your local database is ready with sample data!

Now you can test all features:
- Employee management
- Timesheet tracking
- Payroll management
- Reports and analytics

Happy testing! 🚀

