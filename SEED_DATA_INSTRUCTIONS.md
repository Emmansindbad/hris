# 🌱 Seed Data Instructions

## Overview

This document provides instructions for populating your database with dummy data for testing the HRIS application.

## What's Included

The seed file (`prisma/seed.ts`) creates:

### 📊 Data Summary
- **5 Projects** (HRIS, Seed, Web SEO, Implementation DS, Non-Project)
- **5 Employees** (Ahmed Hassan, Fatima Ali, Mohammed Saleh, Sarah Abdullah, Omar Hassan)
- **Time Records** for the last 30 days
- **Payroll Records** for the last 6 months

### 👥 Employees Details

1. **Ahmed Hassan** - Senior Developer (Development)
   - Salary: $8,000/month
   - Working on: HRIS System

2. **Fatima Ali** - Data Analyst (Data Science)
   - Salary: $6,000/month
   - Working on: Seed Project

3. **Mohammed Saleh** - HR Manager (HR)
   - Salary: $7,500/month
   - Working on: General tasks

4. **Sarah Abdullah** - Frontend Developer (Development)
   - Salary: $5,500/month
   - Working on: HRIS System

5. **Omar Hassan** - Marketing Specialist (Marketing)
   - Salary: $5,000/month
   - Working on: Various projects

## 📋 Prerequisites

1. **Database Connection**: Make sure your PostgreSQL database is running
2. **Environment Variables**: Your `.env.local` should have the correct `DATABASE_URL`

Example `.env.local`:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/hris"
```

## 🚀 How to Seed the Database

### Step 1: Make sure your database is running

If using Docker:
```bash
docker-compose up -d
```

Or if you have PostgreSQL installed:
```bash
# Make sure PostgreSQL service is running
```

### Step 2: Reset the database (optional)

If you want to start fresh:
```bash
cd sindbadtech-hris
npx prisma migrate reset
# Answer 'y' when prompted
```

### Step 3: Run the seed script

```bash
cd sindbadtech-hris
npm run seed
```

You should see output like:
```
🌱 Starting database seed...
✅ Created 5 projects
✅ Created 5 employees
✅ Created time records for last 30 days
✅ Created payroll records for last 6 months
🎉 Database seed completed successfully!
```

## 🎯 What You Can Test Now

Once seeded, you can test:

### 1. **Employees Page** (`/employees`)
- View all 5 employees
- See their details, job titles, salaries
- Check emergency contacts

### 2. **Timesheet** (`/timesheet`)
- View time records for last 30 days
- See different activities (developing, meeting, testing, etc.)
- Filter by employee, project, date

### 3. **Payroll** (`/payroll`)
- View payroll records for last 6 months
- Generate payslips
- Check employee salary history

### 4. **Dashboard**
- View aggregated data
- See charts and statistics
- Check project allocation

## 🔧 Troubleshooting

### Error: "Can't reach database server"

**Solution**: Make sure PostgreSQL is running
```bash
# Check if PostgreSQL is running
# Windows: Check Services
# Linux/Mac: sudo service postgresql status
```

### Error: "Database does not exist"

**Solution**: Create the database first
```bash
# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE hris;

# Exit
\q
```

### Error: "Permission denied"

**Solution**: Check your DATABASE_URL credentials
```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/hris"
```

## 🔄 Resetting the Database

To start over with fresh data:

```bash
# Reset and reseed
npx prisma migrate reset
```

This will:
1. Drop all data
2. Run all migrations
3. Run the seed script

## 📝 Customizing the Seed Data

You can modify `prisma/seed.ts` to add more:
- Employees
- Projects
- Time records
- Payroll records

Then run:
```bash
npx prisma migrate reset
```

## 💡 Test Scenarios

### Scenario 1: View Employee Details
1. Go to `/employees`
2. Click on any employee
3. See their profile, time records, payroll

### Scenario 2: Generate Timesheet Report
1. Go to `/timesheet`
2. Click on any date
3. View detailed records
4. Export as CSV

### Scenario 3: Check Payroll History
1. Go to `/payroll`
2. Select an employee
3. See their salary history
4. Generate payslip

## 🎉 Success!

Once seeded, your application is ready for comprehensive testing with realistic data!

