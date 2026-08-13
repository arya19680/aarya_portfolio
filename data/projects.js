// ---------------------------------------------------------------------------
// PROJECTS
// Each project powers one full-screen section on the homepage.
// To add project #4 (or #5, #6...), just copy an object below and fill it in.
// - "kpi" is the small stat/number shown next to the project — keep it short.
// - "link" / "linkLabel" — leave link as "" to hide the button until you have one.
// ---------------------------------------------------------------------------

export const projects = [
  {
    slug: "employee-attrition-analysis",
    index: "01",
    title: "Employee Attrition Analysis",
    summary: "An interactive Power BI dashboard that surfaces why employees leave",
    description:
      "Cleaned and processed HR datasets to identify the key factors behind employee attrition, then built an interactive Power BI dashboard with KPI cards and dynamic slicers so HR teams could monitor attrition trends across departments in real time. Reusable DAX measures automated core KPIs — Attrition Rate, Average Income, Average Tenure — and every metric was validated against the source data before it reached the dashboard.",
    stack: ["Power BI", "DAX", "Data Modeling", "Excel"],
    kpi: { value: "3", label: "core KPIs automated with DAX" },
    tags: ["Dashboarding", "HR Analytics"],
    link: "",
    linkLabel: "View project",
  },
  {
    slug: "hospital-patient-flow-analytics",
    index: "02",
    title: "Hospital Patient Flow Analytics",
    summary: "Turning raw hospital records into a clear picture of patient flow",
    description:
      "Cleaned and standardized hospital datasets using Python (Pandas, NumPy) to fix inconsistencies and handle missing values, then ran exploratory data analysis to surface admission trends, peak hours, department workload, and demographic patterns. The resulting reports and visualizations pointed to specific operational bottlenecks — giving hospital staff a data-backed starting point for resource planning.",
    stack: ["Python", "Pandas", "NumPy", "EDA"],
    kpi: { value: "EDA", label: "driven operational insights" },
    tags: ["Healthcare", "Python"],
    link: "",
    linkLabel: "View project",
  },
  {
    slug: "digital-hemoglobin-meter",
    index: "03",
    title: "Digital Hemoglobin Meter",
    summary: "An Android app that screens for anemia from a photo of your eye",
    description:
      "An Android application that estimates hemoglobin levels — and flags possible anemia — by analyzing a photo of the eye's conjunctiva instead of a blood draw. The app processes colour and texture signals from the captured eye image, maps them to an estimated hemoglobin range, and returns a simple, easy-to-read risk indicator. The goal was a faster, non-invasive first screening step that could nudge someone toward a proper clinical test earlier.",
    stack: ["Android", "Image Processing", "Healthcare"],
    kpi: { value: "0", label: "needles required for a first screen" },
    tags: ["Health Tech", "Mobile"],
    link: "",
    linkLabel: "View project",
  },
  {
    slug: "project-four",
    index: "04",
    title: "Your Next Project",
    summary: "Drop your next case study in here whenever it's ready",
    description:
      "Open data/projects.js and replace this entry with your fourth project — title, summary, description, tech stack, and a stat you're proud of. Everything else on the page (layout, animation, spacing) will just work.",
    stack: ["Add", "Your", "Stack"],
    kpi: { value: "—", label: "add a stat you're proud of" },
    tags: ["Coming soon"],
    link: "",
    linkLabel: "View project",
    placeholder: true,
  },
];
