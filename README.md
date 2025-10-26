# Sindbad HRIS - Human Resource Information System

## 🚀 Quick Start

### 1. Clone Repository
```bash
git clone https://github.com/developmentsindbadtech/sindbadtech-hris.git
cd sindbadtech-hris
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Database

#### Option A: Neon.tech (Cloud - Recommended)
1. Go to https://neon.tech and sign up
2. Create a project and copy connection string
3. Create `.env.local`:
```env
DATABASE_URL="your-neon-connection-string"
NODE_ENV=development
```

#### Option B: Local PostgreSQL
1. Install PostgreSQL
2. Create database:
```bash
createdb hris
```
3. Create `.env.local`:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/hris"
NODE_ENV=development
```

### 4. Run Migrations & Seed
```bash
npx prisma migrate deploy
npm run seed
```

### 5. Start Development Server
```bash
npm run dev
```

Open http://localhost:3000

---

## 📦 Features

- ✅ Employee Management
- ✅ Timesheet Tracking
- ✅ Payroll Management
- ✅ Project Management
- ✅ Reports & Analytics

---

## ☁️ Free Deployment

### Deploy to Vercel (Recommended)

1. Push to GitHub
2. Go to https://vercel.com
3. Import your repository
4. Add environment variable: `DATABASE_URL`
5. Deploy!

Your app will be live at `https://your-app.vercel.app`

### Deploy to Google Cloud

See `GCP_DEPLOYMENT.md` for complete instructions.

---

## 🔧 Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run database seed
npm run seed
```

---

## 📚 Documentation

- `GCP_DEPLOYMENT.md` - Google Cloud deployment guide
- `FREE_WEB_DEPLOYMENT.md` - Free web hosting options
- `DEPLOY_NOW.md` - Quick deployment guide
- `PERFORMANCE_OPTIMIZATIONS.md` - Performance improvements
- `prisma/schema.prisma` - Database schema

---

## 🛠️ Tech Stack

- **Framework**: Next.js 14
- **Database**: PostgreSQL + Prisma
- **UI**: Tailwind CSS + Radix UI
- **State**: Zustand
- **Data Fetching**: React Query
- **Deployment**: Vercel / Google Cloud

---

## 📝 Environment Variables

Required in `.env.local`:

```env
DATABASE_URL="postgresql://..."
NODE_ENV=development
UPLOADTHING_SECRET=
UPLOADTHING_APP_ID=
```

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add feature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

---

## 📄 License

Private - Sindbad Tech

---

## 🆘 Support

For issues and questions:
- Create an issue on GitHub
- Contact: development team

---

**Made with ❤️ by Sindbad Tech**
