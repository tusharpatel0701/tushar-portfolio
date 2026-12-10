// Single source of truth for content. Edit here, UI updates everywhere.
export const profile = {
  firstName: "Tushar",
  lastName: "Patel",
  tagline: ["I build backend systems, full-stack products,", "and AI tools that people can actually use."],
  location: "Greater Noida, India",
  email: "tusharpat0701@gmail.com",
  links: {
    github: "https://github.com/tusharpatel0701",
    linkedin: "https://www.linkedin.com/in/tushar-patel-778464275/",
    leetcode: "https://leetcode.com/u/TusharPatel0701/",
    codechef: "https://www.codechef.com/users/tusharpat0701",
  },
};

export const nav = [
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About" },
  { id: "achievements", label: "Wins" },
  { id: "contact", label: "Contact" },
];

export const principles = [
  {
    label: "Backend & APIs",
    title: "Build it to hold up.",
    text: "Clean REST APIs, proper auth, and caching where it matters. GetPlaced went from 420 ms to 180 ms responses with Redis.",
    tags: ["Java", "Spring Boot", "Spring Security", "JWT", "Redis"],
  },
  {
    label: "AI & Data",
    title: "Make search understand code.",
    text: "Chunk, embed, retrieve, and always cite the source. DevPilot answers questions about a repo with file-level references.",
    tags: ["Spring AI", "RAG", "PGVector", "Ollama", "Python"],
  },
  {
    label: "Frontend",
    title: "Keep the interface simple.",
    text: "A clear UI on top of a solid backend, so people can use the product without a manual.",
    tags: ["React", "Next.js", "HTML/CSS", "Bootstrap"],
  },
];

export const wins = [
  { title: "Winner", where: "First AI Global Summit Hackathon 2026", note: "Organised by GLA University, Greater Noida" },
  { title: "Grand Finalist", where: "Smart India Hackathon 2025", note: "National-level finals" },
  { title: "Student Volunteer", where: "ICDPN-2025", note: "Coordinated global research sessions and met international delegates" },
];

export const timeline = [
  { when: "2023", title: "Started two degrees.", text: "B.Tech in CSE (Data Science) at Galgotia’s, and a BSc in Data Science from IIT Madras alongside it." },
  { when: "2025", title: "Hackathons and a first big project.", text: "Smart India Hackathon Grand Finalist, then DevPilot in December." },
  { when: "2026", title: "Won and shipped.", text: "Winner at the AI Global Summit Hackathon, and GetPlaced went live." },
  { when: "Next", title: "Looking for an SDE role.", text: "Internships and SDE roles where I can work on backend and full-stack products." },
];

export const about = {
  headline: ["Code is how I start.", "Real users are the point."],
  lead: "I build backend-heavy, full-stack products and AI tools.",
  body: "Computer Science (Data Science) undergrad at Galgotia’s, plus a BSc in Data Science from IIT Madras. I work mostly in Java and Spring Boot, with React on the front.",
  tabs: [
    { key: "Build", text: "REST APIs, auth, caching and databases first. Then a clean interface on top. DevPilot and GetPlaced both started from a real workflow, not a tutorial." },
    { key: "Learn", text: "Currently going deep on RAG, vector databases and semantic search, using Spring AI, PGVector and Ollama." },
    { key: "Compete", text: "300+ LeetCode problems solved, CodeChef 2★, Smart India Hackathon 2025 Grand Finalist, and winner of the First AI Global Summit Hackathon 2026." },
  ],
  stats: [
    { value: "300+", label: "LeetCode problems" },
    { value: "2", label: "Hackathon podiums" },
    { value: "2027", label: "Graduating" },
  ],
};

export const projects = [
  {
    id: "devpilot",
    kind: "AI · Full-stack",
    title: "DevPilot",
    sub: "AI codebase assistant",
    desc: "Chat with any GitHub repository in plain language and get answers with file-level citations. Code is chunked, embedded with Ollama and stored in PGVector.",
    stack: ["Spring Boot", "Spring AI", "PGVector", "Next.js", "Ollama", "Docker"],
    url: "https://devpilot-bice.vercel.app",
    year: "Dec 2025",
  },
    {
    id: "flight-price",
    kind: "ML · Data",
    title: "Flight Price Prediction",
    sub: "Kaggle regression project",
    desc: "Predicts Indian domestic flight ticket prices from airline, route, class, stops and days left. Compared 9 regression models, from a Linear Regression baseline (R² 0.908) to a feature-engineered LightGBM with 5-fold CV R² of 0.974.",
    stack: ["Python", "scikit-learn", "LightGBM", "pandas", "Matplotlib"],
    url: "https://github.com/tusharpatel0701/flight-price-prediction",
    cta: "View on GitHub",
    year: "Nov 2026",
    video: "/flight-price-demo.mp4",
    poster: "/flight-price-poster.jpg"
  },

  {
  id: "customer-churn",
  kind: "ML · Classification",
  title: "Customer Churn Prediction",
  sub: "Kaggle binary classification project",
  desc: "Predicts whether a bank customer will exit a financial institution using customer demographics, credit score, account balance, product usage and activity. Compared 12 classification model configurations and achieved an F1 Score of 0.64610 using a hyperparameter-tuned Gradient Boosting classifier with an optimized probability threshold of 0.34.",
  stack: ["Python", "scikit-learn", "XGBoost", "LightGBM", "CatBoost", "pandas"],
  url: "https://github.com/tusharpatel0701/Customer-Churn-Prediction",
  cta: "View on GitHub",
  year: "Dec 2026",
  video: "/customer-churn-demo.mp4",
  poster: "/customer-churn-poster.jpg"
},

  {
    id: "getplaced",
    kind: "Full-stack",
    title: "GetPlaced",
    sub: "Placement portal",
    desc: "Role-based placement system for Admin, Company and Student. JWT auth, and Redis caching that cut API response time from 420 ms to 180 ms.",
    stack: ["Flask", "MySQL", "Redis", "JWT", "REST"],
    url: "https://getplaced-placement-portal.onrender.com",
    year: "Jun 2026",
  },
    {
    id: "devdhampath",
    kind: "AI · Hackathon",
    title: "DevDhamPath",
    sub: "Smart India Hackathon 2025 · Grand Finalist",
    desc: "A Smart system to manage crowds, parking and pilgrim experience at large temples. Pilgrims book darshan, parking or Aarti slots and enter with QR codes after Aadhaar and OTP verification. Admins can Monitor live entry and exit using QR-based access. Add, schedule, and manage Aarti sessions with limited capacity. View real-time crowd heatmaps from camera and drone feeds.",
    stack: ["Vue", "Flask", "Capacitor", "Twilio", "QR codes", "IoT"],
    url: "https://github.com/The-New-Kid/Codecatalysts",   
    cta: "View on GitHub",
    year: "2025",
  },
];

export const skills = [
  { group: "Languages", items: ["Java", "Python", "SQL"] },
  { group: "Backend", items: ["Spring Boot", "Spring Data JPA", "Spring Security", "JWT", "REST APIs", "Flask", "SQLAlchemy"] },
  { group: "Frontend", items: ["React.js", "Next.js", "HTML", "CSS", "Bootstrap"] },
  { group: "Databases", items: ["MySQL", "PostgreSQL", "PGVector", "Redis", "SQLite3"] },
  { group: "AI", items: ["Spring AI", "RAG", "Ollama", "Groq", "Semantic search"] },
  { group: "ML & Data", items: ["scikit-learn", "pandas", "NumPy", "Seaborn", "Matplotlib"] },
  { group: "Tools", items: ["Git", "GitHub", "Docker", "Postman", "Maven"] },
  { group: "Core CS", items: ["Data Structures & Algorithms", "DBMS", "OOP"] },
];