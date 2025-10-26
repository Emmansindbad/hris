# Setup Instructions for Offline Development

## ✅ What Has Been Set Up

1. **All dependencies installed** - All npm packages have been installed
2. **Prisma Client generated** - Database ORM client is ready
3. **Import paths fixed** - All module imports corrected for Next.js app routing
4. **React Hooks errors fixed** - Fixed hooks order violations
5. **Type errors resolved** - All TypeScript type errors fixed
6. **Environment file created** - `.env.local` file created

## 🚀 Quick Start

### Step 1: Set Up Database

The application requires a PostgreSQL database. You have two options:

**Option A: Use Supabase (Recommended)**
1. Create a free account at https://supabase.com
2. Create a new project
3. Get your connection string from Project Settings → Database
4. Update `.env.local` with your connection string:
   ```
   DATABASE_URL=postgresql://postgres:[YOUR-PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres
   ```

**Option B: Install PostgreSQL Locally**
1. Download PostgreSQL from https://www.postgresql.org/download/
2. Install and create a database named 'hris'
3. Update the connection string in `.env.local` if needed

### Step 2: Run Database Migrations

```bash
npx prisma db push
```

This will create all the necessary tables in your database.

### Step 3: Start the Development Server

```bash
npm run dev
```

The application will be available at http://localhost:3000

## 📝 Environment Variables

The `.env.local` file has been created with the following variables:

- `DATABASE_URL` - Your PostgreSQL connection string (UPDATE THIS)
- `UPLOADTHING_SECRET` - For file uploads (optional)
- `UPLOADTHING_APP_ID` - For file uploads (optional)
- `NODE_ENV` - Set to 'development'

## 🛠️ Troubleshooting

### Build Errors

The application currently has build errors due to:
1. **Database connection**: Pages try to fetch data during build
2. **Suspense boundaries**: Some pages need Suspense wrappers

**Solution**: For development, just use `npm run dev`. The build errors won't affect development mode.

### Database Connection Issues

If you get database connection errors:
1. Verify your database is running
2. Check the DATABASE_URL in `.env.local`
3. Test the connection with: `npx prisma db pull`

### Prisma Errors

If Prisma client is out of sync:
```bash
npx prisma generate
```

## 📚 Application Structure

The application is organized as follows:

- **`app/(default)`** - Main HRIS features (employees, payroll, timesheet, projects)
- **`app/(recruitment)`** - Job applications and recruitment
- **`components`** - Reusable UI components
- **`prisma`** - Database schema and migrations
- **`hooks`** - Custom React hooks

## 🎯 Next Steps

1. Set up your database connection
2. Run database migrations
3. Start developing with `npm run dev`
4. (Optional) Set up UploadThing for file uploads

## 📞 Need Help?

- Check the main README.md for project details
- See BUILD_STATUS.md for current build status
- Review Next.js docs: https://nextjs.org/docs

