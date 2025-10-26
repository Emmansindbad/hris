@echo off
echo ========================================
echo  Sindbad HRIS - Local Database Setup
echo ========================================
echo.

echo [1/4] Starting Docker database...
docker-compose up -d

echo.
echo [2/4] Waiting for database to be ready...
timeout /t 5 /nobreak >nul

echo.
echo [3/4] Running database migrations...
npx prisma migrate deploy

echo.
echo [4/4] Seeding database with sample data...
npm run seed

echo.
echo ========================================
echo  Setup Complete!
echo ========================================
echo.
echo Your database is ready with:
echo   - 5 Employees
echo   - 5 Projects
echo   - 30 days of time records
echo   - 6 months of payroll records
echo.
echo Start the development server:
echo   npm run dev
echo.
pause

