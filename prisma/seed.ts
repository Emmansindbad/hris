import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Create Projects
  const projects = await Promise.all([
    prisma.project.create({
      data: {
        name: 'HRIS System',
        description: 'Human Resource Information System development',
        startDate: new Date('2024-01-01'),
        status: 'progress',
        abbreviation: 'hris',
      },
    }),
    prisma.project.create({
      data: {
        name: 'Seed Project',
        description: 'Seed data management system',
        startDate: new Date('2024-02-15'),
        status: 'initiation',
        abbreviation: 'seed',
      },
    }),
    prisma.project.create({
      data: {
        name: 'Web SEO',
        description: 'Web Search Engine Optimization',
        startDate: new Date('2024-03-01'),
        status: 'progress',
        abbreviation: 'webseo',
      },
    }),
    prisma.project.create({
      data: {
        name: 'Implementation DS',
        description: 'Data Science Implementation',
        startDate: new Date('2024-01-10'),
        status: 'completed',
        abbreviation: 'implds',
      },
    }),
    prisma.project.create({
      data: {
        name: 'Non-Project Work',
        description: 'General office work and tasks',
        startDate: new Date('2024-01-01'),
        status: 'progress',
        abbreviation: 'non',
      },
    }),
  ]);

  console.log('✅ Created 5 projects');

  // Create Employees
  const employees = await Promise.all([
    prisma.employee.create({
      data: {
        name: 'Ahmed Hassan',
        workEmail: 'ahmed.hassan@sindbadtech.com',
        department: 'Development',
        jobTitle: 'Senior Developer',
        hiredDate: new Date('2022-01-15'),
        payRate: 8000,
        payFrequency: 'Monthly',
        status: 'fulltime',
        EmployeeInfo: {
          create: {
            dateOfBirth: new Date('1990-05-15'),
            gender: 'Male',
            age: 34,
            email: 'ahmed.hassan@email.com',
            mobile: '+966501234567',
            localAddress: '123 King Fahd Road',
            city: 'Riyadh',
            religion: 'Islam',
            passportNumber: 'P1234567',
            passportExpiry: new Date('2030-12-31'),
            martialStatus: 'Married',
            nationalId: '1234567890',
            nationality: 'Saudi',
            bankName: 'Al Rajhi Bank',
            bankAccount: '9876543210',
            postalCode: '12345',
            country: 'Saudi Arabia',
            sss: 'SSS123456',
            hdmf: 'HDMF123456',
            phic: 'PHIC123456',
            tin: 'TIN123456',
          },
        },
        EmergencyContact: {
          create: {
            surname: 'Hassan',
            firstname: 'Sara',
            mobile: '+966507654321',
            relation: 'Wife',
          },
        },
      },
    }),
    prisma.employee.create({
      data: {
        name: 'Fatima Ali',
        workEmail: 'fatima.ali@sindbadtech.com',
        department: 'Data_Science',
        jobTitle: 'Data Analyst',
        hiredDate: new Date('2023-03-01'),
        payRate: 6000,
        payFrequency: 'Monthly',
        status: 'fulltime',
        EmployeeInfo: {
          create: {
            dateOfBirth: new Date('1992-08-20'),
            gender: 'Female',
            age: 32,
            email: 'fatima.ali@email.com',
            mobile: '+966501111222',
            localAddress: '456 Business Bay',
            city: 'Jeddah',
            religion: 'Islam',
            passportNumber: 'P2345678',
            passportExpiry: new Date('2028-06-30'),
            martialStatus: 'Single',
            nationalId: '2345678901',
            nationality: 'Saudi',
            bankName: 'SABB',
            bankAccount: '8765432109',
            postalCode: '23456',
            country: 'Saudi Arabia',
            sss: 'SSS234567',
            hdmf: 'HDMF234567',
            phic: 'PHIC234567',
            tin: 'TIN234567',
          },
        },
        EmergencyContact: {
          create: {
            surname: 'Ali',
            firstname: 'Mohammed',
            mobile: '+966502222333',
            relation: 'Brother',
          },
        },
      },
    }),
    prisma.employee.create({
      data: {
        name: 'Mohammed Saleh',
        workEmail: 'mohammed.saleh@sindbadtech.com',
        department: 'HR',
        jobTitle: 'HR Manager',
        hiredDate: new Date('2021-06-10'),
        payRate: 7500,
        payFrequency: 'Monthly',
        status: 'fulltime',
        EmployeeInfo: {
          create: {
            dateOfBirth: new Date('1988-12-05'),
            gender: 'Male',
            age: 36,
            email: 'mohammed.saleh@email.com',
            mobile: '+966503333444',
            localAddress: '789 Al Olaya Street',
            city: 'Riyadh',
            religion: 'Islam',
            passportNumber: 'P3456789',
            passportExpiry: new Date('2029-03-15'),
            martialStatus: 'Married',
            nationalId: '3456789012',
            nationality: 'Saudi',
            bankName: 'NCB',
            bankAccount: '7654321098',
            postalCode: '34567',
            country: 'Saudi Arabia',
            sss: 'SSS345678',
            hdmf: 'HDMF345678',
            phic: 'PHIC345678',
            tin: 'TIN345678',
          },
        },
        EmergencyContact: {
          create: {
            surname: 'Saleh',
            firstname: 'Layla',
            mobile: '+966504444555',
            relation: 'Wife',
          },
        },
      },
    }),
    prisma.employee.create({
      data: {
        name: 'Sarah Abdullah',
        workEmail: 'sarah.abdullah@sindbadtech.com',
        department: 'Development',
        jobTitle: 'Frontend Developer',
        hiredDate: new Date('2023-09-01'),
        payRate: 5500,
        payFrequency: 'Monthly',
        status: 'fulltime',
        EmployeeInfo: {
          create: {
            dateOfBirth: new Date('1995-04-18'),
            gender: 'Female',
            age: 29,
            email: 'sarah.abdullah@email.com',
            mobile: '+966505555666',
            localAddress: '321 Al Khalij Street',
            city: 'Dammam',
            religion: 'Islam',
            passportNumber: 'P4567890',
            passportExpiry: new Date('2031-01-20'),
            martialStatus: 'Single',
            nationalId: '4567890123',
            nationality: 'Saudi',
            bankName: 'Banque Saudi Fransi',
            bankAccount: '6543210987',
            postalCode: '45678',
            country: 'Saudi Arabia',
            sss: 'SSS456789',
            hdmf: 'HDMF456789',
            phic: 'PHIC456789',
            tin: 'TIN456789',
          },
        },
        EmergencyContact: {
          create: {
            surname: 'Abdullah',
            firstname: 'Khalid',
            mobile: '+966506666777',
            relation: 'Brother',
          },
        },
      },
    }),
    prisma.employee.create({
      data: {
        name: 'Omar Hassan',
        workEmail: 'omar.hassan@sindbadtech.com',
        department: 'Marketing',
        jobTitle: 'Marketing Specialist',
        hiredDate: new Date('2022-11-15'),
        payRate: 5000,
        payFrequency: 'Monthly',
        status: 'fulltime',
        EmployeeInfo: {
          create: {
            dateOfBirth: new Date('1993-07-25'),
            gender: 'Male',
            age: 31,
            email: 'omar.hassan@email.com',
            mobile: '+966507777888',
            localAddress: '654 Innovation Drive',
            city: 'Riyadh',
            religion: 'Islam',
            passportNumber: 'P5678901',
            passportExpiry: new Date('2030-08-10'),
            martialStatus: 'Single',
            nationalId: '5678901234',
            nationality: 'Saudi',
            bankName: 'Alinma Bank',
            bankAccount: '5432109876',
            postalCode: '56789',
            country: 'Saudi Arabia',
            sss: 'SSS567890',
            hdmf: 'HDMF567890',
            phic: 'PHIC567890',
            tin: 'TIN567890',
          },
        },
        EmergencyContact: {
          create: {
            surname: 'Hassan',
            firstname: 'Noor',
            mobile: '+966508888999',
            relation: 'Sister',
          },
        },
      },
    }),
  ]);

  console.log('✅ Created 5 employees');

  // Create Time Records (last 30 days)
  const timeRecords: any[] = [];
  const today = new Date();
  const activities = ['developing', 'meeting', 'testing', 'documentation', 'designing'];
  
  for (let day = 0; day < 30; day++) {
    const recordDate = new Date(today);
    recordDate.setDate(recordDate.getDate() - day);
    
    // Create records for employee 1 (Ahmed)
    timeRecords.push(
      prisma.timeRecord.create({
        data: {
          employeeId: employees[0].id,
          projectId: projects[0].id, // HRIS
          date: recordDate,
          activity: activities[day % activities.length],
          hours: 6 + Math.random() * 2,
          details: `Worked on ${activities[day % activities.length]} features`,
          startTime: new Date(recordDate.setHours(9, 0, 0)),
          endTime: new Date(recordDate.setHours(16, 30, 0)),
        },
      })
    );
    
    // Create records for employee 2 (Fatima)
    timeRecords.push(
      prisma.timeRecord.create({
        data: {
          employeeId: employees[1].id,
          projectId: projects[1].id, // Seed
          date: recordDate,
          activity: 'researching',
          hours: 5 + Math.random() * 2,
          details: 'Data analysis and research tasks',
          startTime: new Date(recordDate.setHours(9, 0, 0)),
          endTime: new Date(recordDate.setHours(15, 30, 0)),
        },
      })
    );
    
    // Create records for employee 3 (Mohammed)
    if (day % 5 === 0) { // Every 5 days
      timeRecords.push(
        prisma.timeRecord.create({
          data: {
            employeeId: employees[2].id,
            projectId: projects[4].id, // Non-Project
            date: recordDate,
            activity: 'meeting',
            hours: 4 + Math.random() * 1,
            details: 'HR meetings and admin tasks',
            startTime: new Date(recordDate.setHours(10, 0, 0)),
            endTime: new Date(recordDate.setHours(15, 0, 0)),
          },
        })
      );
    }
  }

  await Promise.all(timeRecords);
  console.log('✅ Created time records for last 30 days');

  // Create Payroll records (last 6 months)
  const payrollRecords: any[] = [];
  const currentMonth = today.getMonth() + 1;
  const currentYear = today.getFullYear();
  
  for (let monthOffset = 0; monthOffset < 6; monthOffset++) {
    const month = currentMonth - monthOffset <= 0 
      ? 12 + (currentMonth - monthOffset)
      : currentMonth - monthOffset;
    const year = month > currentMonth 
      ? currentYear - 1 
      : currentYear;

    for (const employee of employees) {
      payrollRecords.push(
        prisma.payRoll.create({
          data: {
            employeeId: employee.id,
            salary: employee.payRate,
            hours: 160,
            days: 20,
            month,
            year,
            gosi: employee.payRate * 0.1,
            accumulatedCost: employee.payRate,
            committedEquity: employee.payRate * 0.05,
            vestedEquity: employee.payRate * 0.03,
          },
        })
      );
    }
  }

  await Promise.all(payrollRecords);
  console.log('✅ Created payroll records for last 6 months');

  console.log('🎉 Database seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

