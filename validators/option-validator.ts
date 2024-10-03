// TODO: ADD ENUMS HERE AS MAPS
export const PROJECT = {
  name: "project",
  options: [
    {
      label: "Non-Project",
      value: "non",
    },
    {
      label: "BF1.1 P1 Seed Round Prep",
      value: "seed",
    },
    {
      label: "BF1.1 P2 CMA Requirements",
      value: "cmareq",
    },
    {
      label: "BC2.1 P2. WhatsApp Daily Bot",
      value: "wdb",
    },
    {
      label: "BC2.2 P4 Makken Saudi Fintech",
      value: "msf",
    },
    {
      label: "BI3.2 P2 Brand Book/Library ",
      value: "bl",
    },
    {
      label: "BI3.2 P4 [CMA Compliance] Convert Sindbad to LLC",
      value: "csllc",
    },
    {
      label: "BI3.2 P7 [Incubators] Code",
      value: "code",
    },
    {
      label: "BI3.2 P8 [Incubators] Monsha'at",
      value: "monshaat",
    },
    {
      label: "BI3.2 P9 [Incubators] Tomoh",
      value: "tomoh",
    },
    {
      label: "BI3.2 P10 [Incubators] NTDP",
      value: "ntdp",
    },
    {
      label: "BI3.2 P10 [Incubators] Saudi FinTech",
      value: "sft",
    },
    {
      label: "BI3.2 P11 [Incubators] Microsoft Startup Hub",
      value: "msh",
    },
    {
      label: "BI3.2 P11 [Incubators] HRDF",
      value: "hrdf",
    },
    {
      label: "BI3.2 P21 [Incubators] Leap 2024",
      value: "leap2024",
    },
    {
      label: "BI3.2 P20 Website Update & Pricing/Payment Gateway ",
      value: "wupg",
    },
    {
      label: "BI3.2 P23 [Conference] Dubai FinTech Summit 2024",
      value: "dfs2024",
    },
    {
      label: "OO4.1 P4 [CMA Compliance] Update Terms & Conditions",
      value: "utc",
    },
    {
      label: "BO4.2 P5 Internship FinTech 2024",
      value: "if2024",
    },
    {
      label: "TO4.1 P1 Whales Bot Daily",
      value: "wbd",
    },
    {
      label: "TO4.1 P2 Bears Bot Minute",
      value: "bbm",
    },
    {
      label: "TO4.2 P1 Develop Riyadh Capital Bot",
      value: "drcb",
    },
    {
      label: "TO4.2 P2 Bot Application Development",
      value: "bad",
    },
    {
      label: "OC2.2 SEO O.1 Posting Blogs",
      value: "pb",
    },
    {
      label: "OC2.2 SM O.3 Respond to User",
      value: "ruc",
    },
    {
      label: "OC2.2 SM O.2 Design Content for Social Media",
      value: "dcsm",
    },
    {
      label: "OC2.2 SM O.1 Posting Social Media Content",
      value: "psmc",
    },
    {
      label: "OC2.2 TSCU O.1 Technical Support & Contact Us",
      value: "tscu",
    },
    {
      label: "OO4.1 IW O.1 Website Technical Maintenance",
      value: "wtm",
    },
    {
      label: "OI3.1 MDA O1 Azure Cloud Maintenance",
      value: "acm",
    },
  ],
};

export const PROJECT_MAPPER = {
  non: "Non-Project",
  seed: "BF1.1 P1 Seed Round Prep",
  cmareq: "BF1.1 P2 CMA Requirements",
  wdb: "BC2.1 P2. WhatsApp Daily Bot",
  msf: "BC2.2 P4 Makken Saudi Fintech",
  bl: "BI3.2 P2 Brand Book/Library ",
  csllc: "[CMA Compliance] Convert Sindbad to LLC",
  code: "[Incubators] Code",
  monshaat: "[Incubators] Monsha'at",
  tomoh: "[Incubators] Tomoh",
  ntdp: "[Incubators] NTDP",
  sft: "[Incubators] Saudi FinTech",
  msh: "[Incubators] Microsoft Startup Hub",
  hrdf: "[Incubators] HRDF",
  leap2024: "[Incubators] Leap 2024",
  wupg: "Website Update & Pricing/Payment Gateway ",
  dfs2024: "[Conference] Dubai FinTech Summit 2024",
  utc: "[CMA Compliance] Update Terms & Conditions",
  if2024: "Internship FinTech 2024",
  wbd: "Whales Bot Daily",
  bbm: "Bears Bot Minute",
  drcb: "Develop Riyadh Capital Bot",
  bad: "Bot Application Development",
  pb: "SEO O.1 Posting Blogs",
  ruc: "SM O.3 Respond to User",
  dcsm: "SM O.2 Design Content for Social Media",
  psmc: "Posting Social Media Content",
  tscu: "Technical Support & Contact Us",
  wtm: "Website Technical Maintenance",
  acm: "Azure Cloud Maintenance",
};

export const ACTIVITY = {
  name: "activity",
  options: [
    {
      label: "Meeting",
      value: "meeting",
    },
    {
      label: "Encoding",
      value: "encoding",
    },
    {
      label: "Designing",
      value: "designing",
    },
    {
      label: "Documentation",
      value: "documentation",
    },
    {
      label: "Developing",
      value: "developing",
    },
    {
      label: "Testing",
      value: "testing",
    },
    {
      label: "Project Management",
      value: "pm",
    },
    {
      label: "Optimizing",
      value: "optimizing",
    },
    {
      label: "Researching",
      value: "researching",
    },
    {
      label: "Training",
      value: "training",
    },
  ],
};

export const ACTIVITY_MAPPER = {
  documentation: "Documentation",
  encoding: "Encoding",
  designing: "Designing",
  meeting: "Meeting",
  developing: "Developing",
  testing: "Testing",
  pm: "Project Management",
  optimizing: "Optimizing",
  researching: "Researching",
  training: "Training",
};

export const HOURS = {
  name: "hours",
  options: Array.from({ length: 9 }, (_, i) => {
    return {
      label: i.toString(),
      value: i,
    };
  }),
};
export const HOURS_MAPPER = Array.from({ length: 9 }, (_, i) => {
  return i.toString();
});

export const MINUTES = {
  name: "minutes",
  // from 0 to 59 all minutes
  options: Array.from({ length: 60 }, (_, i) => {
    return {
      label: i.toString().padStart(2, "0"),
      value: i,
    };
  }),
};

export const MINUTES_MAPPER = Array.from({ length: 60 }, (_, i) => {
  return i.toString().padStart(2, "0");
});

export const PAYMENT_STATUS = {
  name: "paymentStatus",
  options: [
    { value: "paid", label: "Paid" },
    { value: "pending", label: "Pending" },
    { value: "cancelled", label: "Cancelled" },
    { value: "refunded", label: "Refunded" },
  ],
};
export const PAYMENT_STATUS_MAPPER = {
  paid: "Paid",
  pending: "Pending",
  cancelled: "Cancelled",
  refunded: "Refunded",
};

export const SORT = {
  name: "sort",
  options: [
    { label: "By Name", value: "alphabetically" },
    { label: "By Hirearchy", value: "hierarchy" },
    { label: "By Hired Date", value: "date" },
  ] as const,
};

export const SORT_DATES = {
  name: "sort-dates",
  options: [
    { label: "Ascending", value: "ascending" },
    { label: "Descending", value: "descending" },
  ],
};

export const DEPARTMENT = {
  name: "department",
  options: [
    { value: "Data_Science", label: "Data Science" },
    { value: "HR", label: "HR" },
    { value: "Marketing", label: "Marketing" },
    { value: "Development", label: "Development" },
    { value: "Research", label: "Research" },
  ],
};
export const DEPARTMENT_MAPPER = {
  Data_Science: "Data Science",
  HR: "HR",
  Marketing: "Marketing",
  Development: "Development",
  Research: "Research",
};

export const JOB_STATUS = {
  name: "jobStatus",
  options: [
    { value: "fulltime", label: "Full-Time" },
    { value: "parttime", label: "Part-Time" },
    { value: "contractor", label: "Contractor" },
    { value: "intern", label: "Intern" },
    { value: "freelancer", label: "Freelancer" },
    { value: "consultant", label: "Consultant" },
    { value: "remote", label: "Remote" },
  ],
};

export const EMPLOYEE_STATUS = {
  name: "status",
  options: [
    { value: "fulltime", label: "Full-Time" },
    { value: "intern", label: "Intern" },
    { value: "parttime", label: "Part-Time" },
    { value: "contractor", label: "Contractor" },
  ],
};

export const EMPLOYEE_STATUS_MAPPER = {
  fulltime: "Full-Time",
  parttime: "Part-Time",
  contractor: "Contractor",
  intern: "Intern",
};

export const TIME_CATEGORIES = {
  name: "timeCategories",
  options: [
    { value: "excellent", label: "Excellent" },
    { value: "satisfactory", label: "Satisfactory" },
    { value: "unsatisfactory", label: "Unsatisfactory" },
  ],
};

export const TIME_CATEGORIES_MAPPER = {
  satisfactory: "Satisfactory",
  unsatisfactory: "Unsatisfactory",
  excellent: "Excellent",
};

export const MONTHS = {
  name: "months",
  options: [
    { value: "jan", label: "January" },
    { value: "feb", label: "February" },
    { value: "mar", label: "March" },
    { value: "apr", label: "April" },
    { value: "may", label: "May" },
    { value: "jun", label: "June" },
    { value: "jul", label: "July" },
    { value: "aug", label: "August" },
    { value: "sep", label: "September" },
    { value: "oct", label: "October" },
    { value: "nov", label: "November" },
    { value: "dec", label: "December" },
  ] as const,
};

export const MONTHS_MAPPER = {
  jan: "January",
  feb: "February",
  mar: "March",
  apr: "April",
  may: "May",
  jun: "June",
  jul: "July",
  aug: "August",
  sep: "September",
  oct: "October",
  nov: "November",
  dec: "December",
};

export const MONTHS_NUM_MAPPER = {
  jan: 1,
  feb: 2,
  mar: 3,
  apr: 4,
  may: 5,
  jun: 6,
  jul: 7,
  aug: 8,
  sep: 9,
  oct: 10,
  nov: 11,
  dec: 12,
};

export const NUM_MONTHS = {
  name: "numMonths",
  options: [
    { value: 1, label: "January" },
    { value: 2, label: "February" },
    { value: 3, label: "March" },
    { value: 4, label: "April" },
    { value: 5, label: "May" },
    { value: 6, label: "June" },
    { value: 7, label: "July" },
    { value: 8, label: "August" },
    { value: 9, label: "September" },
    { value: 10, label: "October" },
    { value: 11, label: "November" },
    { value: 12, label: "December" },
  ],
};

export const NUM_MONTHS_MAPPER = {
  "1": "jan",
  "2": "feb",
  "3": "mar",
  "4": "apr",
  "5": "may",
  "6": "jun",
  "8": "aug",
  "9": "sep",
  "10": "oct",
  "11": "nov",
  "12": "dec",
};

export const PROJECT_STATUS = {
  name: "status",
  options: [
    { value: "initiation", label: "Initiation" },
    { value: "progress", label: "In-Progress" },
    { value: "inactive", label: "Inactive" },
    { value: "completed", label: "Completed" },
  ],
};

export const PROJECT_STATUS_MAPPER = {
  initiation: "Initiation",
  progress: "In-Progress",
  inactive: "Inactive",
  completed: "Completed",
} as const;

export const GENDER = {
  name: "gender",
  options: [
    { label: "Male", value: "Male" },
    { label: "Female", value: "Female" },
  ],
};

export const MAJORS = {
  name: "majors",
  options: [
    { label: "Computer Science", value: "CS" },
    { label: "Software Engineering", value: "SWE" },
    { label: "Data Science", value: "DS" },
    { label: "Information Technology", value: "IT" },
    { label: "Cyber Security", value: "CYS" },
    { label: "Artificial Intelligence", value: "AI" },
    { label: "Machine Learning", value: "ML" },
    { label: "Business Administration", value: "BA" },
    { label: "Accounting", value: "ACC" },
    { label: "Finance", value: "FIN" },
    { label: "Marketing", value: "MKT" },
    { label: "Human Resources", value: "HR" },
    { label: "Management", value: "MGT" },
    { label: "Economics", value: "ECO" },
    { label: "Mathematics", value: "MATH" },
    { label: "Physics", value: "PHY" },
    { label: "Chemistry", value: "CHEM" },
    { label: "Biology", value: "BIO" },
    { label: "Medicine", value: "MED" },
    { label: "Nursing", value: "NUR" },
    { label: "Pharmacy", value: "PHR" },
    { label: "Dentistry", value: "DEN" },
    { label: "Psychology", value: "PSY" },
    { label: "Sociology", value: "SOC" },
    { label: "Anthropology", value: "ANT" },
    { label: "History", value: "HIS" },
    { label: "Geography", value: "GEO" },
    { label: "International Relations", value: "IR" },
    { label: "Philosophy", value: "PHI" },
    { label: "Religious Studies", value: "RS" },
    { label: "Language", value: "LNG" },
  ],
};

export const DEGREES = {
  name: "degrees",
  options: [
    { label: "High School", value: "HighSchool" },
    { label: "Diploma", value: "Diploma" },
    { label: "Bachelor", value: "Bachelors" },
    { label: "Master", value: "Masters" },
    { label: "Doctorate", value: "PhD" },
  ],
};

export const START_WORK_TIME = {
  options: [
    { value: "Any", label: "Any" },
    { value: "7:00 AM", label: "7:00 AM" },
    { value: "8:00 AM", label: "8:00 AM" },
    { value: "9:00 AM", label: "9:00 AM" },
    { value: "10:00 AM", label: "10:00 AM" },
    { value: "11:00 AM", label: "11:00 AM" },
    { value: "12:00 PM", label: "12:00 PM" },
    { value: "1:00 PM", label: "1:00 PM" },
    { value: "2:00 PM", label: "2:00 PM" },
    { value: "3:00 PM", label: "3:00 PM" },
    { value: "4:00 PM", label: "4:00 PM" },
    { value: "5:00 PM", label: "5:00 PM" },
    { value: "6:00 PM", label: "6:00 PM" },
    { value: "7:00 PM", label: "7:00 PM" },
  ],
};
export const END_WORK_TIME = {
  options: [
    { value: "Any", label: "Any" },
    { value: "7:00 AM", label: "7:00 AM" },
    { value: "8:00 AM", label: "8:00 AM" },
    { value: "9:00 AM", label: "9:00 AM" },
    { value: "10:00 AM", label: "10:00 AM" },
    { value: "11:00 AM", label: "11:00 AM" },
    { value: "12:00 PM", label: "12:00 PM" },
    { value: "1:00 PM", label: "1:00 PM" },
    { value: "2:00 PM", label: "2:00 PM" },
    { value: "3:00 PM", label: "3:00 PM" },
    { value: "4:00 PM", label: "4:00 PM" },
    { value: "5:00 PM", label: "5:00 PM" },
    { value: "6:00 PM", label: "6:00 PM" },
    { value: "7:00 PM", label: "7:00 PM" },
    { value: "8:00 PM", label: "8:00 PM" },
    { value: "9:00 PM", label: "9:00 PM" },
    { value: "10:00 PM", label: "10:00 PM" },
    { value: "11:00 PM", label: "11:00 PM" },
  ],
};

export const EMPL_TYPE = {
  options: [
    {
      value: "Any",
      label: "Any",
    },
    {
      value: "Remote",
      label: "Remote",
    },
    {
      value: "Onsite",
      label: "Onsite",
    },
  ],
};
