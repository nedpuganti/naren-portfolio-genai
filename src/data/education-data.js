// Checked against the certificates (diploma, provisional and course-completion certificates,
// board certificates). Publish facts only: no marks, ID or roll numbers, or date of birth.
const education = [
  {
    when: "2014 - 2015",
    where: "Chattanooga, TN, USA",
    name: "Master of Science, Computer Science",
    subName: "(Graduate)",
    description: "University of Tennessee at Chattanooga",
    url: "https://www.utc.edu/",
    // Fall 2014 – Fall 2015 per the official transcript; diploma conferred 12 Dec 2015.
    // Keep these dates matching it.
    roles: ["Graduate Research Assistant", "Graduate Teaching Assistant"],
    highlights: [
      "Research assistant work on a Z-Wave project and on trust propagation and zero-knowledge identification (Feige-Fiat-Shamir).",
      "Teaching assistant for labs and classes in two courses; papers on access control in HTML5 and on database vulnerabilities and encryption.",
      "Degree conferred by the University of Tennessee, December 2015.",
    ],
    focusAreas: [
      "Algorithm Analysis",
      "Programming Languages",
      "Client-Server Systems",
      "Computer Architecture",
      "System Software",
      "System Vulnerability",
      "Database Security & Auditing",
      "Computer Forensics",
      "Safety & Risk Management",
    ],
  },
  {
    when: "2009 - 2013",
    where: "Vijayawada, India",
    name: "Bachelor of Technology, Computer Science & Engineering",
    subName: "(Undergraduate)",
    description: "S.R.K. Institute of Technology (JNTU Kakinada)",
    url: "https://srkit.edu.in/",
    highlights: [
      "Four-year B.Tech awarded by Jawaharlal Nehru Technological University, Kakinada (May 2013).",
      "Final-year project: SPIA, a complaint-registration and case-reporting portal built with .NET (C#) and SQL Server.",
      "Built the college website and the TECHELON-2K13 national tech-fest site while studying.",
    ],
    focusAreas: [
      "Data Structures",
      "Design & Analysis of Algorithms",
      "Object-Oriented Programming",
      "Database Management Systems",
      "Operating Systems",
      "Computer Networks",
      "Compiler Design",
      "Software Engineering",
      "Web Technologies",
      "Mobile Computing",
      "Information Security",
      "Data Warehousing & Mining",
      "AI & Neural Networks",
      "Human-Computer Interaction",
    ],
  },
  {
    when: "2007 - 2009",
    where: "Kondapalli, India",
    name: "Intermediate (Mathematics, Physics, Chemistry)",
    subName: "(Pre-university)",
    description: "Sri Chaitanya Junior College",
    url: "https://srichaitanya.net/",
    highlights: ["Board of Intermediate Education, Andhra Pradesh (March 2009)."],
  },
  {
    when: "2007",
    where: "Gannavaram, India",
    name: "Secondary School (CBSE, Class X)",
    subName: "(School)",
    description: "V.S. St. John's Higher Secondary School",
    url: "http://www.stjohnsgvm.org/",
    highlights: ["All India Secondary School Examination, Central Board of Secondary Education (March 2007)."],
  },
];

// Activities and awards outside the classroom, newest first.
const activities = [
  {
    year: "2013",
    kind: "Sport",
    title: "Bodybuilding: 2nd place, +80 kg",
    detail: "N.S.R. Memorial Krishna District Bodybuilding Championship, Pamarru. Also team runner-up at the Krishna District Bodybuilding Championship, Gudivada.",
  },
  {
    year: "2005",
    kind: "NCC",
    title: "NCC Air Wing cadet: 'A' Certificate",
    detail: "8 Andhra Air Squadron NCC, Vijayawada. Passed the 'A' Certificate exam under the Ministry of Defence and attended the Group Combined Annual Training Camp (2004).",
  },
  {
    year: "2004",
    kind: "Martial arts",
    title: "Karate: Green-I belt (Go Kyu)",
    detail: "Sanku-Kai Karate-Do Training School, Vijayawada.",
  },
];

module.exports = {
  education,
  activities,
};
