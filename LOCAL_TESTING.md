# Local Testing Guide

## Quick Start

Your application is now running! Here's how to access it:

### 1. Access the Application

Open your browser and go to:
```
http://localhost:3000
```

### 2. Available Scripts

```bash
npm run dev      # Start development server (already running)
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Check code quality
```

### 3. Stop the Server

Press `Ctrl+C` in the terminal where the server is running.

---

## What's Currently Running

- **Development Server**: `http://localhost:3000`
- **Next.js**: Latest version with hot-reload
- **Prisma**: Database ORM (requires DATABASE_URL)
- **Tailwind CSS**: Styled UI components

---

## Testing the Application

### Without Database (UI Testing Only)

The app will start even without a database, but some features won't work:
- ✅ UI components and styling
- ✅ Navigation
- ✅ Static pages
- ❌ Employee data fetching
- ❌ Payroll operations
- ❌ Timesheet recording

### With Database (Full Testing)

To test all features, set up a database:

**Quick Options:**

1. **Neon (Free)**: https://neon.tech
   - Create account
   - Create database
   - Copy connection string
   - Update `.env.local`:
     ```
     DATABASE_URL=your_neon_connection_string
     ```

2. **Supabase (Free)**: https://supabase.com
   - Create account
   - Create project
   - Copy connection string
   - Update `.env.local`

3. **Local PostgreSQL**:
   - Install PostgreSQL
   - Create database 'hris'
   - Update `.env.local` with your connection string

---

## Environment Variables

Your `.env.local` file should contain:

```env
DATABASE_URL=postgresql://user:password@host:5432/database
UPLOADTHING_SECRET=
UPLOADTHING_APP_ID=
NODE_ENV=development
```

---

## Testing Different Pages

Navigate to these URLs to test different features:

- **Home**: http://localhost:3000
- **Employees**: http://localhost:3000/employees
- **Payroll**: http://localhost:3000/payroll
- **Timesheet**: http://localhost:3000/timesheet
- **Projects**: http://localhost:3000/projects
- **Careers**: http://localhost:3000/carrers

---

## Troubleshooting

### Port Already in Use

If port 3000 is busy:

```bash
# Kill the process on port 3000
npx kill-port 3000

# Or use a different port
npm run dev -- -p 3001
```

### Database Connection Error

If you see database errors:

1. Check if DATABASE_URL is set correctly
2. Test connection: `npx prisma db push`
3. Verify database is running

### Module Not Found Errors

If you see import errors:

```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Build Errors

The standalone output might cause issues. For local dev, you can temporarily:

Edit `next.config.mjs` and remove the standalone output:
```javascript
const nextConfig = {
  // output: 'standalone', // Comment this out for local dev
};
```

---

## What Your DevOps Needs

When your DevOps team deploys this to Google Cloud, they have:

1. **Dockerfile** - Ready for containerization
2. **cloudbuild.yaml** - CI/CD pipeline configured
3. **.gcloudignore** - Optimized for Cloud Build
4. **GCP_DEPLOYMENT.md** - Complete deployment instructions

All Google Cloud files are ready! Just deploy when needed.

---

## Happy Testing! 🚀

Your application is now running locally and ready for Google Cloud deployment!

