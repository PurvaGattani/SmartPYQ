// Demonstration records only — NOT actual uploaded RBU question papers.
// Real university papers will replace these once imported via the Admin repository pipeline.

export const COURSES = [
  {
    id: "B.Tech",
    name: "B.Tech",
    fullName: "Bachelor of Technology",
    description: "Undergraduate engineering programmes across 7 core departments",
    departments: [
      "Computer Science and Engineering",
      "Information Technology",
      "Electronics and Communication Engineering",
      "Electrical Engineering",
      "Mechanical Engineering",
      "Civil Engineering",
      "Chemical Engineering"
    ]
  },
  {
    id: "BCA",
    name: "BCA",
    fullName: "Bachelor of Computer Applications",
    description: "Undergraduate computer applications & software foundations",
    departments: ["Computer Applications (BCA)"]
  },
  {
    id: "MCA",
    name: "MCA",
    fullName: "Master of Computer Applications",
    description: "Postgraduate computer applications & AI specializations",
    departments: ["Master of Computer Applications (MCA)"]
  },
  {
    id: "MBA",
    name: "MBA",
    fullName: "Master of Business Administration",
    description: "Postgraduate management & fintech programmes",
    departments: ["School of Management (MBA)"]
  },
  {
    id: "M.Tech",
    name: "M.Tech",
    fullName: "Master of Technology",
    description: "Postgraduate engineering specializations",
    departments: ["Master of Technology (M.Tech)"]
  }
];

export const DEMO_DEPARTMENTS = COURSES.flatMap((course) => course.departments);

export const DEMO_PAPERS = [
  {
    id: "demo-cs501-2025",
    course: "B.Tech",
    department: "Computer Science and Engineering",
    subject: "Machine Learning",
    code: "CS501",
    semester: "5",
    exam: "End Semester",
    isRegular: true,
    year: "2025",
    type: "PDF",
    pages: 2,
    pdfUrl: "/demo-papers/cs501-ml-endsem-2025.pdf",
    keywords: [
      "SVM",
      "Support Vector Machine",
      "Kernel",
      "Decision Trees",
      "Gini",
      "PCA",
      "Bagging",
      "Boosting",
      "K-Means",
      "Bias Variance",
      "ROC AUC"
    ],
    source: "SmartPYQ Demo Archive (Sample Only)",
    isDemo: true
  },
  {
    id: "demo-cs502-2025",
    course: "B.Tech",
    department: "Computer Science and Engineering",
    subject: "Software Engineering",
    code: "CS502",
    semester: "5",
    exam: "Mid Semester",
    isRegular: false,
    year: "2025",
    type: "PDF",
    pages: 2,
    pdfUrl: "/demo-papers/cs502-se-midsem-2025.pdf",
    keywords: [
      "Waterfall",
      "Agile",
      "Scrum",
      "SRS",
      "DFD",
      "Cohesion",
      "Coupling"
    ],
    source: "SmartPYQ Demo Archive (Sample Only)",
    isDemo: true
  },
  {
    id: "demo-cs503-2024",
    course: "B.Tech",
    department: "Computer Science and Engineering",
    subject: "Computer Networks",
    code: "CS503",
    semester: "5",
    exam: "End Semester",
    isRegular: true,
    year: "2024",
    type: "PDF",
    pages: 2,
    pdfUrl: "/demo-papers/cs503-cn-endsem-2024.pdf",
    keywords: [
      "OSI Model",
      "TCP/IP",
      "Subnetting",
      "IPv4",
      "RIP",
      "OSPF",
      "TCP Handshake",
      "Congestion Control"
    ],
    source: "SmartPYQ Demo Archive (Sample Only)",
    isDemo: true
  },
  {
    id: "demo-cs401-2024",
    course: "B.Tech",
    department: "Computer Science and Engineering",
    subject: "Database Management Systems",
    code: "CS401",
    semester: "4",
    exam: "End Semester",
    isRegular: true,
    year: "2024",
    type: "PDF",
    pages: 2,
    pdfUrl: "/demo-papers/cs401-dbms-endsem-2024.pdf",
    keywords: [
      "Normalization",
      "BCNF",
      "ER Diagram",
      "ACID",
      "Serializability",
      "B-Tree",
      "B+ Tree"
    ],
    source: "SmartPYQ Demo Archive (Sample Only)",
    isDemo: true
  },
  {
    id: "demo-cs402-2025",
    course: "B.Tech",
    department: "Computer Science and Engineering",
    subject: "Operating Systems",
    code: "CS402",
    semester: "4",
    exam: "Mid Semester",
    isRegular: false,
    year: "2025",
    type: "PDF",
    pages: 2,
    pdfUrl: "/demo-papers/cs402-os-midsem-2025.pdf",
    keywords: [
      "CPU Scheduling",
      "FCFS",
      "SJF",
      "Round Robin",
      "Semaphores",
      "Deadlock",
      "Banker Algorithm",
      "Paging",
      "Segmentation"
    ],
    source: "SmartPYQ Demo Archive (Sample Only)",
    isDemo: true
  },
  {
    id: "demo-cs301-2023",
    course: "B.Tech",
    department: "Computer Science and Engineering",
    subject: "Data Structures",
    code: "CS301",
    semester: "3",
    exam: "End Semester",
    isRegular: true,
    year: "2023",
    type: "PDF",
    pages: 2,
    pdfUrl: "/demo-papers/cs301-ds-endsem-2023.pdf",
    keywords: [
      "Stack",
      "Infix to Postfix",
      "AVL Tree",
      "BFS",
      "DFS",
      "Quick Sort",
      "Merge Sort"
    ],
    source: "SmartPYQ Demo Archive (Sample Only)",
    isDemo: true
  }
];
