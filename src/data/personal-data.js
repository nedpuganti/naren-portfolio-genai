// No phone number on the public site or in the AI (scraping); email is the contact.
const contactInfo = {
  email: "narenedpuganti@gmail.com",
  website: "www.narenedpuganti.com",
  address: "Atlanta, USA",
  location: "Atlanta, USA",
};

// Total years of experience are counted from here, independently of the dated roles in
// experience-data.js (which intentionally start at Allied Informatics, Mar 2016).
const careerStartYear = 2013;

// Joined Allied Informatics in March 2016 (matches experience-data.js).
const alliedStartYear = 2016;
// Platform engineering (AWS, Kubernetes, CI/CD) has been part of the job since 2018.
const platformStartYear = 2018;

const yearsSince = (year) => new Date().getFullYear() - year;

function personalInfo(count) {
  return {
    fullName: "Naren Edpuganti",
    firstName: "Naren",
    lastName: "Edpuganti",
    dob: "June 1991",
    nationality: "India",
    languages: ["Telugu", "English"],
    professional: {
      role: "Senior Angular, Full-Stack & Platform Engineer",
      availability:
        "Available for frontend, platform UI, and product engineering opportunities.",
    },
    // Personal introduction, in Naren's own voice. Employer is Allied Informatics;
    // name no clients other than Aboveo and put no dates on client work. Aboveo started as
    // a startup and has grown into an enterprise: describe that, but don't name its new form.
    bios: {
      summary: `I'm Naren Edpuganti, a product and platform engineer. I've been building software for ${count}+ years, the last ${yearsSince(alliedStartYear)} at Allied Informatics in Atlanta. My first engagement there was with Aboveo, then a startup in convenience-store technology, where I built mobile and back-office apps like Mercury|One. It has since grown into an enterprise retail platform, and my work grew with it across the whole stack: Angular and mobile apps, the APIs behind them, and, for ${yearsSince(platformStartYear)} years now, the AWS and Kubernetes platform they run on, plus AI tooling more recently. Most of my client work has been in c-store retail, but the platform and AI work applies anywhere.`,
      short: `Product and platform engineer with ${count}+ years building Angular and mobile apps and the cloud platforms they run on.`,
      long: "At Allied Informatics I've shipped five apps to the App Store, the portals and APIs behind them, and the AWS, Kubernetes and GitOps platform and AI tooling underneath. Most of my client work has been in convenience-store retail: I started with Aboveo as a c-store tech startup and grew with it into an enterprise retail platform.",
      story: [
        "I started building websites in college back in 2013, came to the US for my Master's in Computer Science at the University of Tennessee at Chattanooga, and joined Allied Informatics in 2016, where I've been ever since.",
        "My first engagement at Allied was with Aboveo, then a startup in convenience-store technology. Being early meant owning things end to end: I shipped five apps to the App Store and the web portals behind them, from back-office dashboards for sales, pricing and inventory to the Trunow rewards network.",
        `As it grew into an enterprise retail platform, my work grew with it: I rebuilt its product suite as modern monorepos, and platform work has been part of my job for ${yearsSince(platformStartYear)} years. I built a platform on AWS with Kubernetes and GitOps that the whole product suite runs on, with monitoring, security scanning and CI/CD built in, and more recently AI tooling: self-hosted assistants, tracing and evaluation, so teams can use AI safely.`,
        "So while most of my client work has been in convenience-store retail, what I do applies anywhere: taking a product from the first screen to production and keeping it running. Outside client work, I built and maintain ngx-advanced-daterangepicker, an open-source Angular Material date-range picker on npm: 64 releases, rebuilt on Luxon and Angular signals, and about 2,650 downloads a year.",
      ],
    },
    socials: [
      {
        label: "GitHub",
        url: "https://github.com/nedpuganti",
        iconLabel: "GH",
      },
      // {
      //   label: "Instagram",
      //   url: "https://www.instagram.com/itsmenarene/",
      //   iconLabel: "IG",
      // },
    ],
  };
}

// About page stats. Only figures backed by the data here; no client counts (that reads as
// freelancing) and no "awards". "Years experience" must stay first: the site reads it by label.
function funFacts(count) {
  return [
    { name: "Years experience", value: count, suffix: "+" },
    { name: "Years running cloud platforms", value: yearsSince(platformStartYear), suffix: "+" },
    { name: "Apps on the App Store", value: 5, suffix: "" },
    { name: "Commits shipped", value: 18000, suffix: "+" },
  ];
}

module.exports = {
  careerStartYear,
  contactInfo,
  personalInfo,
  funFacts,
};
