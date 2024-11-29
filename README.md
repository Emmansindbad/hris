# SindbadTech HRIS

## TOC

[Getting Started](#getting-started)\
[Main Features](#main-features)\
[Current Status](#current-status)\
[Workflow](#workflow)\
[References](#references)\
[Deployment](#deployment)

## Getting Started

Development is in Staging branch, the main branch is for production.

First, setup the development environment and environment variable:

```bash
DATABASE_URL=***
```

using postgresql as the database, create a database and set the `DATABASE_URL` to the database url, supabase is recommended for development.

if anything is changed in the database migrate using

```bash
npx prisma db migrate
# or
pnpm dlx prisma db migrate
```

to avoid breaking the development environment, make default values or nullable attributes if anything is changed in the prisma schema

---

Second, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Main Features

- Time & Attendance
- Payroll Management
- Employee Information Details
- Recruitment & Onboarding
- Compliance & Reporting

It should contain and admin editable dashboard for HR, and view only dashboard for employees.
The employees should input their timesheets on a daily basis.

## Current Status

Time & Attendance, Payroll Management, Employee Information Details UI should be verified and connected with the backend service.
Recruitment & Onboarding, Compliance & Reporting in development.

## Workflow

For each feature, create a branch with the name `feature-name/flag`
the flag should be either `fixbug`, `add`, `remove`, `update`

After developing the feature, create a PR with to the staging branch and assign a reviewer and write a very brief explanation of the work done.

## References

- [React Query](https://tanstack.com/query/latest/docs/framework/react/react-native)
- [Shadcn UI](https://ui.shadcn.com/)

## Deployment
