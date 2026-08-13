// ---------------------------------------------------------------------------
// SITE CONTENT
// Edit this file to update your name, bio, links, and skills.
// ---------------------------------------------------------------------------

export const site = {
  name: "Aarya Chinchmalatpure",
  role: "Data Analyst",
  roleLong: "Data Analyst & Aspiring Data Scientist",

  // Words that rotate/appear under the hero title.
  taglineWords: [
    "Data Analyst",
    "EDA Practitioner",
    "Dashboard Builder",
    "Data Wrangler",
  ],

  email: "aryachinch19@gmail.com",
  phone: "9373031148",
  location: "Nagpur, India",

  // TODO: paste your actual LinkedIn / GitHub URLs here.
  socials: {
    github: "https://github.com/arya19680",
    linkedin: "https://www.linkedin.com/in/aryachinchmalatpure19",
    // twitter: "",
  },

  education: {
    degree: "B.Tech in Computer Science (Data Science)",
    school: "St. Vincent Pallotti College of Engineering and Technology",
    period: "Aug 2023 — Present",
  },

  bioParagraphs: [
    "I'm Aarya, a Data Science student currently sharpening my skills in SQL, Python, and Power BI — turning messy, real-world datasets into dashboards and reports that people can actually act on. I care a lot about the unglamorous part of data work: cleaning it, validating it, and making sure the numbers people trust are actually correct.",
    "During my internship at Omnipotent Software Solutions, I worked on a student ERP system — cleaning inconsistent records and helping design the analytical logic behind a student performance dashboard. Outside of coursework, I like picking apart open datasets on Kaggle, learning the data engineering tools that sit upstream of the dashboards I build (things like Airflow and dbt are next on my list), and slowly getting better at telling clear stories with charts instead of just making them pretty.",
  ],

  // Set to null to hide the photo and show a placeholder instead.
  photo: null, // e.g. "/profile.jpg" — drop your photo in /public and update this.
  photoAlt: "Aarya Chinchmalatpure",

  skills: {
    Languages: ["Python", "SQL"],
    "Data Analysis": [
      "Data Cleaning",
      "Data Validation",
      "Preprocessing",
      "EDA",
      "KPI Reporting",
      "Trend Analysis",
    ],
    Databases: ["MySQL", "SQL (Joins, Grouping, Aggregation)"],
    Visualization: ["Power BI", "DAX", "Data Modeling", "Dashboard Design"],
    Tools: ["Excel", "Google Sheets", "Pandas", "NumPy", "Talend", "Weka"],
  },

  experience: [
    {
      role: "Data Analysis Intern",
      org: "Omnipotent Software Solutions",
      period: "June 2026 — July 2026",
      points: [
        "Cleaned and standardized student records for a Student ERP System, resolving formatting inconsistencies, duplicates, and missing values.",
        "Designed the analytical logic for a student performance dashboard, mapping grades, attendance, department, and year to the right visualizations.",
        "Worked with the development team to choose chart types — line, bar, scatter — for representing performance trends and comparisons.",
        "Structured raw student records into a clean, schema-aligned format ready for dashboard integration.",
      ],
    },
  ],

  certifications: [
    {
      name: "Exploratory Data Analysis with Pandas & Python",
      issuer: "Infosys Springboard",
      link: "", // TODO: add certificate link
    },
    {
      name: "Masterclass on Power BI",
      issuer: "Pantech eLearning",
      link: "", // TODO: add certificate link
    },
  ],
};
