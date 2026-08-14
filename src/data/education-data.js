const education = [
  {
    when: "2014 - 2015",
    where: "USA",
    name: "Master of Computer Science",
    subName: "(Masters)",
    description: "University of Tennessee at Chattanooga",
    url: "https://www.utc.edu/",
    // Fall 2014 – Fall 2015 per the official transcript (Dec 2015). Keep these dates matching it.
    roles: ["Graduate Research Assistant", "Graduate Teaching Assistant"],
    highlights: [
      "Capstone project (CPSC 5900): an automotive instrument-cluster interface on the QNX real-time OS, built in QML, with a gas gauge, warning lights and a check-engine indicator.",
      "Client-server systems projects: two instant-messaging apps, a sliding-window protocol, a packet analyzer and a secure-transaction system.",
      "Research assistant work on a Z-Wave project and on trust propagation and zero-knowledge identification (Feige-Fiat-Shamir).",
      "Teaching assistant for labs and classes in two courses; papers on access control in HTML5 and on database vulnerabilities and encryption.",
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
    where: "India",
    name: "Bachelor's Computer Science",
    subName: "(Engineering)",
    description: "SRKIT",
    url: "http://srkit.in/",
  },
  {
    when: "2007 - 2009",
    where: "India",
    name: "Secondary Education",
    subName: "(Intermediate)",
    description: "Sri Chaitanya College",
    url: "https://srichaitanya.net/",
  },
  {
    when: "2007",
    where: "India",
    name: "Primary Education",
    subName: "(School: LKG - 10TH)",
    description: "St. John's High School",
    url: "http://www.stjohnsgvm.org/",
  },
];

module.exports = {
  education,
};
