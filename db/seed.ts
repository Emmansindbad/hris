const {
  ProjectStatus,
  Gender,
  MaritalStatus,
  Religion,
  PayRates,
  PrismaClient,
  EmployeeStatus,
  Department,
  Activity,
  ProjectsAbbr,
} = require("@prisma/client");

const prisma = new PrismaClient();
async function projectsSeed() {
  const projects = await prisma.project.createMany({
    // label as name, date new Date, status ProjectStatus.progress
    data: [
      {
        name: "BF1.1 P1 Seed Round Prep",
        startDate: new Date(),
        status: ProjectStatus.progress,
        description: "Seed Round Preparation",
      },
      {
        name: "BF1.1 P2 CMA Requirements",
        startDate: new Date(),
        status: ProjectStatus.progress,
        description: "CMA Requirements",
      },
      {
        name: "BC2.1 P2. WhatsApp Daily Bot",
        startDate: new Date(),
        status: ProjectStatus.progress,
        description: "WhatsApp Daily Bot",
      },
      {
        name: "BC2.2 P4 Makken Saudi Fintech",
        startDate: new Date(),
        status: ProjectStatus.progress,
        description: "Makken Saudi Fintech",
      },
      {
        name: "BI3.2 P2 Brand Book/Library",
        startDate: new Date(),
        status: ProjectStatus.progress,
        description: "Brand Book/Library",
      },
      {
        name: "BI3.2 P4 [CMA Compliance] Convert Sindbad to LLC",
        startDate: new Date(),
        status: ProjectStatus.progress,
        description: "Convert Sindbad to LLC",
      },
      {
        name: "BI3.2 P7 [Incubators] Code",
        startDate: new Date(),
        status: ProjectStatus.progress,
        description: "Code",
      },
      {
        name: "BI3.2 P8 [Incubators] Monsha'at",
        startDate: new Date(),
        status: ProjectStatus.progress,
        description: "Monsha'at",
      },
      {
        name: "BI3.2 P9 [Incubators] Tomoh",
        startDate: new Date(),
        status: ProjectStatus.progress,
        description: "Tomoh",
      },
      {
        name: "BI3.2 P10 [Incubators] NTDP",
        startDate: new Date(),
        status: ProjectStatus.progress,
        description: "NTDP",
      },
      {
        name: "BI3.2 P10 [Incubators] Saudi FinTech",
        startDate: new Date(),
        status: ProjectStatus.progress,
        description: "Saudi FinTech",
      },
      {
        name: "BI3.2 P11 [Incubators] Microsoft Startup Hub",
        startDate: new Date(),
        status: ProjectStatus.progress,
        description: "Microsoft Startup Hub",
      },
      {
        name: "BI3.2 P11 [Incubators] HRDF",
        startDate: new Date(),
        status: ProjectStatus.progress,
        description: "HRDF",
      },
      {
        name: "BI3.2 P21 [Incubators] Leap 2024",
        startDate: new Date(),
        status: ProjectStatus.progress,
        description: "Leap 2024",
      },
      {
        name: "BI3.2 P20 Website Update & Pricing/Payment Gateway",
        startDate: new Date(),
        status: ProjectStatus.progress,
        description: "Website Update & Pricing/Payment Gateway",
      },
      {
        name: "BI3.2 P23 [Conference] Dubai FinTech Summit 2024",
        startDate: new Date(),
        status: ProjectStatus.progress,
        description: "Dubai FinTech Summit 2024",
      },
      {
        name: "OO4.1 P4 [CMA Compliance] Update Terms & Conditions",
        startDate: new Date(),
        status: ProjectStatus.progress,
        description: "Update Terms & Conditions",
      },
      {
        name: "BO4.2 P5 Internship FinTech 2024",
        startDate: new Date(),
        status: ProjectStatus.progress,
        description: "Internship FinTech 2024",
      },
      {
        name: "TO4.1 P1 Whales Bot Daily",
        startDate: new Date(),
        status: ProjectStatus.progress,
        description: "Whales Bot Daily",
      },
      {
        name: "TO4.1 P2 Bears Bot Minute",
        startDate: new Date(),
        status: ProjectStatus.progress,
        description: "Bears Bot Minute",
      },
      {
        name: "TO4.2 P1 Develop Riyadh Capital Bot",
        startDate: new Date(),
        status: ProjectStatus.progress,
        description: "Develop Riyadh Capital Bot",
      },
      {
        name: "TO4.2 P2 Bot Application Development",
        startDate: new Date(),
        status: ProjectStatus.progress,
        description: "Bot Application Development",
      },
      {
        name: "OC2.2 SEO O.1 Posting Blogs",
        startDate: new Date(),
        status: ProjectStatus.progress,
        description: "Posting Blogs",
      },
      {
        name: "OC2.2 SM O.3 Respond to User",
        startDate: new Date(),
        status: ProjectStatus.progress,
        description: "Respond to User",
      },
      {
        name: "OC2.2 SM O.2 Design Content for Social Media",
        startDate: new Date(),
        status: ProjectStatus.progress,
        description: "Design Content for Social Media",
      },
      {
        name: "OC2.2 SM O.1 Posting Social Media Content",
        startDate: new Date(),
        status: ProjectStatus.progress,
        description: "Posting Social Media Content",
      },
      {
        name: "OC2.2 TSCU O.1 Technical Support & Contact Us",
        startDate: new Date(),
        status: ProjectStatus.progress,
        description: "Technical Support & Contact Us",
      },
      {
        name: "OO4.1 IW O.1 Website Technical Maintenance",
        startDate: new Date(),
        status: ProjectStatus.progress,
        description: "Website Technical Maintenance",
      },
      {
        name: "OI3.1 MDA O1 Azure Cloud Maintenance",
        startDate: new Date(),
        status: ProjectStatus.progress,
        description: "Azure Cloud Maintenance",
      },
      {
        name: "OC2.2 SEO O.2 Website SEO",
        startDate: new Date(),
        status: ProjectStatus.progress,
        description: "Website SEO",
      },
      {
        name: "OO4.2 Implementing Design System",
        startDate: new Date(),
        status: ProjectStatus.progress,
        description: "Implementing Design System",
      },
      {
        name: "BO4.1 P3 HRIS Project",
        startDate: new Date(),
        status: ProjectStatus.progress,
        description: "HRIS Project",
      },
    ],
  });
}
async function employeeSeed() {
  const aliceData = await prisma.employeeInfo.create({
    data: {
      dateOfBirth: new Date(),
      gender: Gender.Female,
      employeeId: "clzhawweb0000yjlfyt2zc3cc",
      age: 24,
      email: "alice@gmail.com",
      mobile: "1234567890",
      localAddress: "Alice Local",
      city: "Alice City",
      religion: Religion.Islam,
      passportNumber: "1234567890",
      passportExpiry: new Date(),
      martialStatus: MaritalStatus.Married,
      nationality: "American",
      bankName: "Alice Bank",
      bankAccount: "1234567890",
      postalCode: "123456",
      country: "America",
      nationalId: "1234567890",
    },
  });
  const bobData = await prisma.employeeInfo.create({
    data: {
      nationalId: "1234567894",
      dateOfBirth: new Date(),
      gender: Gender.Male,
      employeeId: "clzhawwl70001yjlfiha5y2ph",
      age: 28,
      email: "bob@gmail.com",
      mobile: "1234567890",
      localAddress: "Bob Local",
      city: "Bob City",
      religion: Religion.Islam,
      passportNumber: "1234567890",
      passportExpiry: new Date(),
      martialStatus: MaritalStatus.Single,
      nationality: "United Kingdom",
      bankName: "Bob Bank",
      bankAccount: "1234567890",
      postalCode: "123456",
      country: "United Kingdom",
    },
  });
  const alice = await prisma.employee.create({
    data: {
      name: "Alice",
      hiredDate: new Date(),
      payRate: PayRates.Monthly,
      status: EmployeeStatus.Employee,
      jobTitle: "Software Engineer",
      department: Department.Development,
      workEmail: "alice@test.com",
    },
  });
  const bob = await prisma.employee.create({
    data: {
      name: "Bob",
      hiredDate: new Date(),
      payRate: PayRates.Monthly,
      status: EmployeeStatus.Employee,
      jobTitle: "Software Engineer",
      department: Department.Development,
      workEmail: "bob@test.com",
    },
  });
}
async function timeRecordSeed() {
  const record1 = await prisma.timeRecord.create({
    data: {
      employeeId: "clzhawweb0000yjlfyt2zc3cc",
      date: new Date(),
      activity: Activity.Developing,
      project: ProjectsAbbr.monshaat,
      hours: 3.5,
      details: "Developing the frontend",
    },
  });
  const record2 = await prisma.timeRecord.create({
    data: {
      employeeId: "clzhawwl70001yjlfiha5y2ph",
      date: new Date(),
      activity: Activity.documentation,
      project: ProjectsAbbr.monshaat,
      hours: 2,
      details: "documenting",
    },
  });
  const record3 = await prisma.timeRecord.create({
    data: {
      employeeId: "clzhawweb0000yjlfyt2zc3cc",
      date: new Date(),
      activity: Activity.developing,
      project: ProjectsAbbr.monshaat,
      hours: 3.5,
      details: "Developing the backend",
    },
  });

  const record4 = await prisma.timeRecord.create({
    data: {
      employeeId: "clzhawwl70001yjlfiha5y2ph",
      date: new Date(),
      activity: Activity.Documentation,
      project: ProjectsAbbr.monshaat,
      hours: 4,
      details: "documenting",
    },
  });
}

async function payrollSeed() {
  const projects = await prisma.payRoll.createMany({
    data: [
      {
        employeeId: "clzhawweb0000yjlfyt2zc3cc",
        salary: 5000,
        hours: 160,
        days: 20,
        advances: 0,
        remaining: 0,
        otherDeductions: 0,
        overtime: 0,
        gosi: 0,
        accumulatedCost: 0,
        committedEquity: 0,
        vestedEquity: 0,
        month: 6,
        year: 2024,
      },
      {
        employeeId: "clzhawwl70001yjlfiha5y2ph",
        salary: 5000,
        hours: 160,
        days: 20,
        advances: 0,
        remaining: 0,
        otherDeductions: 0,
        overtime: 0,
        gosi: 0,
        accumulatedCost: 0,
        committedEquity: 0,
        vestedEquity: 0,
        month: 6,
        year: 2024,
      },
      {
        employeeId: "clzhawweb0000yjlfyt2zc3cc",
        salary: 5000,
        hours: 160,
        days: 20,
        advances: 0,
        remaining: 0,
        otherDeductions: 0,
        overtime: 0,
        gosi: 0,
        accumulatedCost: 0,
        committedEquity: 0,
        vestedEquity: 0,
        month: 7,
        year: 2024,
      },
      {
        employeeId: "clzhawwl70001yjlfiha5y2ph",
        salary: 7000,
        hours: 200,
        days: 80,
        advances: 0,
        remaining: 0,
        otherDeductions: 0,
        overtime: 0,
        gosi: 0,
        accumulatedCost: 0,
        committedEquity: 0,
        vestedEquity: 0,
        month: 7,
        year: 2024,
      },
      {
        employeeId: "clzhawweb0000yjlfyt2zc3cc",
        salary: 5000,
        hours: 160,
        days: 20,
        advances: 0,
        remaining: 0,
        otherDeductions: 0,
        overtime: 0,
        gosi: 0,
        accumulatedCost: 0,
        committedEquity: 0,
        vestedEquity: 0,
        month: 8,
        year: 2024,
      },
      {
        employeeId: "clzhawwl70001yjlfiha5y2ph",
        salary: 6000,
        hours: 180,
        days: 30,
        advances: 0,
        remaining: 0,
        otherDeductions: 0,
        overtime: 0,
        gosi: 0,
        accumulatedCost: 0,
        committedEquity: 0,
        vestedEquity: 0,
        month: 8,
        year: 2024,
      },
    ],
  });
}

payrollSeed()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
