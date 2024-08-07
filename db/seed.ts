const {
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
async function main() {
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

  // const aliceData = await prisma.employeeInfo.create({
  //   data: {
  //     dateOfBirth: new Date(),
  //     gender: Gender.Female,
  //     employeeId: "clzhawweb0000yjlfyt2zc3cc",
  //     age: 24,
  //     email: "alice@gmail.com",
  //     mobile: "1234567890",
  //     localAddress: "Alice Local",
  //     city: "Alice City",
  //     religion: Religion.Islam,
  //     passportNumber: "1234567890",
  //     passportExpiry: new Date(),
  //     martialStatus: MaritalStatus.Married,
  //     nationality: "American",
  //     bankName: "Alice Bank",
  //     bankAccount: "1234567890",
  //     postalCode: "123456",
  //     country: "America",
  //     nationalId: "1234567890",
  //   },
  // });
  // const bobData = await prisma.employeeInfo.create({
  //   data: {
  //     nationalId: "1234567894",
  //     dateOfBirth: new Date(),
  //     gender: Gender.Male,
  //     employeeId: "clzhawwl70001yjlfiha5y2ph",
  //     age: 28,
  //     email: "bob@gmail.com",
  //     mobile: "1234567890",
  //     localAddress: "Bob Local",
  //     city: "Bob City",
  //     religion: Religion.Islam,
  //     passportNumber: "1234567890",
  //     passportExpiry: new Date(),
  //     martialStatus: MaritalStatus.Single,
  //     nationality: "United Kingdom",
  //     bankName: "Bob Bank",
  //     bankAccount: "1234567890",
  //     postalCode: "123456",
  //     country: "United Kingdom",
  //   },
  // });

  // const alice = await prisma.employee.create({
  //   data: {
  //     name: "Alice",
  //     hiredDate: new Date(),
  //     payRate: PayRates.Monthly,
  //     status: EmployeeStatus.Employee,
  //     jobTitle: "Software Engineer",
  //     department: Department.Development,
  //     workEmail: "alice@test.com",
  //   },
  // });
  // const bob = await prisma.employee.create({
  //   data: {
  //     name: "Bob",
  //     hiredDate: new Date(),
  //     payRate: PayRates.Monthly,
  //     status: EmployeeStatus.Employee,
  //     jobTitle: "Software Engineer",
  //     department: Department.Development,
  //     workEmail: "bob@test.com",
  //   },
  // });
}
main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
