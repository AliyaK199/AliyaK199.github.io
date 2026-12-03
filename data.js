// ============================================================
//  All the content on the site lives here.
//  To update your portfolio, edit this file. No other changes are needed.
// ============================================================

const PROFILE = {
  name: "Aliya Khan",
  roles: ["Data Science", "Machine Learning", "Robotics", "Backend & LLM apps", "Web Development"],
  tagline:
    "Computer Science student at UT Arlington, passionate about data science, with hands-on Python, machine learning and real-world data experience.",
  about: [
    "I'm a Computer Science student at the University of Texas at Arlington (graduating May 2027, GPA 3.879), working towards the Fundamentals of Artificial Intelligence certificate.",
    "I like taking messy, real-world data and turning it into something people can use: a model that forecasts animal shelter intake, a dashboard that helps choose a data center location, or an LLM feature in an enterprise app. I've also published research on gesture-controlled surgical robotics and am working on adversarial attacks against intrusion-detection systems.",
    "Outside class I build websites for my student association and small JavaScript apps for fun.",
  ],
  email: "aliya.khan592003@gmail.com",
  github: "https://github.com/AliyaK199",
  githubUser: "AliyaK199",
  linkedin: "https://www.linkedin.com/in/aliyakhan2003",
  stats: [
    { value: 3.879, decimals: 3, label: "GPA at UTA" },
    { value: 2, label: "Research papers" },
    { value: 4, label: "Roles & internships" },
    { value: 20, suffix: "+", label: "Projects built" },
  ],
};

// Categories used by the project filter buttons
const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "ml", label: "ML & AI" },
  { id: "robotics", label: "Robotics" },
  { id: "data", label: "Data Analytics" },
  { id: "web", label: "Web" },
  { id: "mobile", label: "Mobile" },
  { id: "research", label: "Research" },
];

const PROJECTS = [
  {
    title: "Shelter Data Dashboard for HSNT",
    subtitle: "Senior Design Project · Humane Society of North Texas",
    date: "08/2026 – Present",
    categories: ["ml", "data", "web"],
    featured: true,
    icon: "🐾",
    summary:
      "A six-person team building a data dashboard for shelter staff: adoption trends, surgery scheduling and animal-care forecasting.",
    points: [
      "Developing the Python backend and its machine learning models, including forecasts of shelter intake, adoptions, transfers and capacity from the shelter's historical data.",
      "Designing the UI/UX of a dashboard that helps staff explore 10–15 years of shelter records exported from PetPoint.",
      "Creating dashboard views for the surgery-scheduling feature, which matches animals to surgeons based on animal attributes and surgeon availability.",
      "Designing interfaces for animal-care forecasting to help staff anticipate care needs and plan resources.",
    ],
    tech: ["Python", "Machine Learning", "Forecasting", "Data Visualization", "UI/UX"],
    links: [],
  },
  {
    title: "Gesture-Controlled Robotic Arm",
    subtitle: "Published at IEEE ICPC2T 2025 · Second author",
    date: "2025",
    categories: ["robotics", "ml", "research"],
    featured: true,
    icon: "🦾",
    summary:
      "Real-time surgical tool assistance: a robot arm that hands over surgical tools in response to hand gestures.",
    points: [
      "Built the YOLOv5 surgical-tool detection model in Python.",
      "Used an Intel RealSense depth camera, with MediaPipe hand-gesture control of a UFactory Lite 6 arm.",
      "Wrote the paper's literature review.",
    ],
    tech: ["Python", "YOLOv5", "Computer Vision", "MediaPipe", "Intel RealSense"],
    links: [{ label: "Read the paper", url: "https://doi.org/10.1109/ICPC2T63847.2025.10958621" }],
  },
  {
    title: "Adversarial Attacks on Intrusion Detection",
    subtitle: "Research paper in progress",
    date: "2026",
    categories: ["ml", "research"],
    featured: true,
    icon: "🛡️",
    summary:
      "Targeted black-box adversarial attacks on deep-learning network intrusion detection systems: a comparative study of C&W and JSMA on the CICDDoS2019 dataset.",
    points: [
      "Comparing the Carlini & Wagner (C&W) and JSMA attack methods against deep-learning intrusion detectors.",
      "Evaluated on the CICDDoS2019 network traffic dataset.",
    ],
    tech: ["Python", "Deep Learning", "Adversarial ML", "Cybersecurity"],
    links: [],
  },
  {
    title: "Customer Churn Prediction",
    subtitle: "CSE 4309 Machine Learning",
    date: "Fall 2026",
    categories: ["ml", "data"],
    icon: "📉",
    summary: "Predicting which customers are likely to leave, in a four-person team.",
    points: [
      "Built the team's gradient boosting model in Python.",
      "Compared its performance against teammates' models.",
    ],
    tech: ["Python", "Gradient Boosting", "Machine Learning"],
    links: [],
  },
  {
    title: "Fire-Alarm Robot",
    subtitle: "CSE 4360 Autonomous Robot Design & Programming",
    date: "Fall 2026",
    categories: ["robotics"],
    icon: "🔥",
    summary:
      "A behavior-based LEGO robot that explores an unknown maze, finds a candle \"fire\", raises an alarm and tries to blow it out.",
    points: [
      "Programmed a LEGO Spike Prime mobile robot in Python (PyBricks).",
      "Wrote wander/search, wall-following, fire-detection and extinguish behaviors, coordinated through behavior arbitration.",
      "Attempts to extinguish the fire with a fan once found.",
    ],
    tech: ["Python", "PyBricks", "LEGO Spike Prime", "Behavior-based robotics"],
    links: [],
  },
  {
    title: "Visual Servoing Arm",
    subtitle: "CSE 4360 Autonomous Robot Design & Programming",
    date: "Fall 2026",
    categories: ["robotics", "ml"],
    icon: "🎯",
    summary: "An SO-101 robot arm that follows a colored object with its wrist camera.",
    points: [
      "Detects the object in the camera image and measures its offset from the image center.",
      "Uses the arm's kinematics to move and keep the object centered.",
    ],
    tech: ["Python", "Computer Vision", "Kinematics", "SO-101"],
    links: [],
  },
  {
    title: "Robot Arm Motion Planning",
    subtitle: "CSE 4360 Autonomous Robot Design & Programming",
    date: "Fall 2026",
    categories: ["robotics"],
    icon: "🧭",
    summary: "Planning a robot arm's path to pick up an object, carry it around obstacles and place it at a target.",
    points: ["Group project with four people.", "Pick, avoid obstacles, place."],
    tech: ["Python", "Motion Planning"],
    links: [],
  },
  {
    title: "FitNest",
    subtitle: "Personal health monitoring Android app",
    date: "2025",
    categories: ["mobile"],
    icon: "💪",
    summary: "An Android app for tracking daily activity and wellness trends in real time.",
    points: [
      "Built with Kotlin, Jetpack Compose and Firebase in Android Studio.",
      "Real-time data updates for accurate health monitoring.",
      "10+ data visualization components for daily activity and wellness trends.",
    ],
    tech: ["Kotlin", "Jetpack Compose", "Firebase", "Android Studio"],
    links: [{ label: "GitHub", url: "https://github.com/AliyaK199/FitNest" }],
  },
  {
    title: "Quarantine Deal",
    subtitle: "Multiplayer browser card game",
    date: "2026",
    categories: ["web"],
    icon: "🃏",
    summary:
      "A lockdown-themed set-collecting card game for 2–5 players, built as a single HTML file with shared online game state.",
    points: [
      "Everything (rules, board, turns, rent and bills) runs in one index.html.",
      "Game state is stored in a shared database, so there's no server to run.",
    ],
    tech: ["HTML", "CSS", "JavaScript"],
    links: [{ label: "GitHub", url: "https://github.com/AliyaK199/covidopoly" }],
  },
  {
    title: "Intel Energy Data Center Analysis",
    subtitle: "Data analytics project",
    date: "",
    categories: ["data"],
    icon: "⚡",
    summary: "Recommending the best U.S. region for a new data center, based on energy production, demand and renewables.",
    points: [
      "Analyzed regional U.S. energy production and demand data to find net energy-producing regions.",
      "Built interactive Tableau dashboards with calculated fields, parameters and filters to compare renewable energy usage and generation.",
      "Evaluated energy availability, stability and renewable percentage to recommend an optimal region.",
    ],
    tech: ["Tableau", "Data Visualization", "Data Analysis"],
    links: [],
  },
  {
    title: "The Grammys Website Analytics",
    subtitle: "Data analytics project",
    date: "",
    categories: ["data"],
    icon: "🎵",
    summary: "How did Grammy.com and RecordingAcademy.com perform after their 2022 website split?",
    points: [
      "Calculated user engagement KPIs and mobile visitor rates.",
      "Compared the two sites' performance after the split.",
      "Assessed business impact and wrote actionable recommendations.",
    ],
    tech: ["Excel", "PivotTables", "XLOOKUP", "A/B Testing"],
    links: [],
  },
  {
    title: "Excel Analytics Projects",
    subtitle: "6+ projects",
    date: "",
    categories: ["data"],
    icon: "📊",
    summary: "Trend, ridership, delivery and Google data analyses, plus A/B tests and customer surveys.",
    points: [
      "Analyzed trends, ridership, delivery and Google data to generate actionable insights.",
      "Led A/B tests on emails and landing pages to improve engagement.",
      "Analyzed customer surveys with PivotTables to identify key drivers.",
    ],
    tech: ["Excel", "PivotTables", "A/B Testing", "Hypothesis Testing"],
    links: [],
  },
  {
    title: "Tableau Analytics Projects",
    subtitle: "7+ projects",
    date: "",
    categories: ["data"],
    icon: "🗺️",
    summary: "Interactive dashboards on UNESCO, Forbes, Spotify, NYC taxi and Super Bowl data.",
    points: [
      "Built dashboards with calculated fields, maps and charts showing patterns in heritage sites, taxi fares and more.",
      "Uncovered insights on Super Bowl advertising trends, music popularity and Hollywood pay disparities.",
    ],
    tech: ["Tableau", "Data Visualization"],
    links: [],
  },
  {
    title: "JavaScript Mini-Apps",
    subtitle: "Small browser tools",
    date: "2025",
    categories: ["web"],
    icon: "🧩",
    summary: "A set of small browser apps: temperature converter, password generator, number guessing game, dice roller and more.",
    points: [
      "Temperature converter, password generator, random number generator.",
      "Number guessing game, dice roller and a counter.",
    ],
    tech: ["HTML", "CSS", "JavaScript"],
    links: [
      { label: "Temp converter", url: "https://github.com/AliyaK199/tempConvertor" },
      { label: "Password generator", url: "https://github.com/AliyaK199/passwrordGenerator" },
      { label: "Guessing game", url: "https://github.com/AliyaK199/numGuessGame" },
      { label: "Dice roller", url: "https://github.com/AliyaK199/basicDiceRoller" },
    ],
  },
];

const EXPERIENCE = [
  {
    role: "Software Engineering Intern",
    org: "Facile Consulting Private Limited",
    date: "05/2026 – 07/2026",
    type: "Internship",
    points: [
      "Worked on the large language model (LLM) parts of AI-powered enterprise applications using Python and FastAPI.",
      "Debugged a resume parser that returned profiles with empty fields by tracing where information was lost between the uploaded document and the final output, and fixed it so fields were extracted reliably.",
      "Contributed to multilingual voice features (speech-to-text and text-to-speech) and REST APIs integrating OpenAI, AssemblyAI and ElevenLabs.",
      "Contributed to PDF generation and backend features in an Agile team using Git and Docker.",
    ],
    tech: ["Python", "FastAPI", "OpenAI API", "AssemblyAI", "ElevenLabs", "Docker", "Git"],
  },
  {
    role: "Web Developer",
    org: "MSA (Student Association)",
    date: "09/2025 – Present",
    type: "Part-time",
    points: [
      "Maintain and update event information across the organization's website.",
      "Develop new webpages using HTML, CSS and JavaScript.",
      "Design and improve UI/UX to make the site more engaging and accessible.",
    ],
    tech: ["HTML", "CSS", "JavaScript"],
  },
  {
    role: "HR Intern",
    org: "KOI Technologies",
    date: "06/2024 – 07/2024",
    type: "Internship",
    points: [
      "Assisted the Director of Human Resources with recruitment, including candidate screening.",
      "Supported onboarding for new hires.",
      "Managed legal documentation and maintained employee records.",
    ],
    tech: [],
  },
  {
    role: "Web Developer Intern",
    org: "Affreej E-Learning Solutions",
    date: "10/2022 – 05/2023",
    type: "Internship",
    points: [
      "Created and published website content, blog posts and digital materials.",
      "Managed and developed webpages using WordPress.",
      "Kept website layouts accurate, visually appealing and user-friendly.",
    ],
    tech: ["WordPress"],
  },
];

const SKILLS = [
  {
    group: "Languages & Frameworks",
    items: ["Python", "SQL", "C", "Java", "Kotlin", "JavaScript", "HTML", "CSS", "FastAPI", "React"],
  },
  {
    group: "Machine Learning & Data",
    items: [
      "Machine Learning", "Gradient Boosting", "YOLOv5", "Computer Vision", "Deep Learning",
      "Data Visualization", "Data Analysis", "A/B Testing", "Hypothesis Testing", "LLMs",
    ],
  },
  {
    group: "Tools",
    items: [
      "Git", "Docker", "PostgreSQL", "SQLAlchemy", "Tableau", "Excel", "OpenAI API",
      "AssemblyAI", "ElevenLabs", "Firebase", "Android Studio", "Jetpack Compose", "WordPress",
    ],
  },
  {
    group: "People skills",
    items: ["Communication", "Leadership", "Teamwork", "Analytical Thinking", "Problem-Solving", "Time Management"],
  },
];

const EDUCATION = {
  school: "University of Texas at Arlington",
  degree: "Bachelor's in Computer Science",
  date: "Graduating 05/2027",
  gpa: "3.879",
  extra: "Fundamentals of Artificial Intelligence Certificate (in progress)",
  // Course areas shown as tabs.
  areas: [
    { id: "ai", label: "AI & Data" },
    { id: "sys", label: "Software & Systems" },
    { id: "math", label: "Math & Theory" },
    { id: "next", label: "Up next · Spring 2027" },
  ],
  courses: [
    { code: "CSE 4308", name: "Artificial Intelligence", area: "ai" },
    { code: "CSE 4309", name: "Fundamentals of Machine Learning", area: "ai" },
    { code: "CSE 4360", name: "Autonomous Robot Design/Programming", area: "ai" },
    { code: "CSE 3330", name: "Database Systems & File Structures", area: "ai" },
    { code: "CSE 4331", name: "Database Implementation/Theory", area: "ai" },
    { code: "IE 3301", name: "Engineering Probability", area: "ai" },

    { code: "CSE 1310", name: "Intro to Computers & Programming", area: "sys" },
    { code: "CSE 1320", name: "Intermediate Programming", area: "sys" },
    { code: "CSE 1325", name: "Object-Oriented Programming", area: "sys" },
    { code: "CSE 2312", name: "Computer Organization & Assembly", area: "sys" },
    { code: "CSE 3318", name: "Algorithms & Data Structures", area: "sys" },
    { code: "CSE 3302", name: "Programming Languages", area: "sys" },
    { code: "CSE 3310", name: "Fundamentals of Software Engineering", area: "sys" },
    { code: "CSE 3320", name: "Operating Systems", area: "sys" },
    { code: "CSE 4344", name: "Computer Network Organization", area: "sys" },
    { code: "CSE 4382", name: "Secure Programming", area: "sys" },
    { code: "CSE 3314", name: "Professional Practices", area: "sys" },
    { code: "CSE 4316", name: "Senior Design Project I", area: "sys" },

    { code: "MATH 1426", name: "Calculus I", area: "math" },
    { code: "MATH 2425", name: "Calculus II", area: "math" },
    { code: "MATH 2326", name: "Calculus III", area: "math" },
    { code: "CSE 3380", name: "Linear Algebra for CSE", area: "math" },
    { code: "CSE 2315", name: "Discrete Structures", area: "math" },
    { code: "CSE 3315", name: "Theoretical Concepts of CSE", area: "math" },
    { code: "PHYS 1443", name: "Technical Physics I", area: "math" },
    { code: "PHYS 1444", name: "Technical Physics II", area: "math" },

    { code: "CSE 4311", name: "Neural Networks & Deep Learning", area: "next" },
    { code: "CSE 4310", name: "Fundamentals of Computer Vision", area: "next" },
    { code: "CSE 4334", name: "Data Mining", area: "next" },
    { code: "CSE 4317", name: "Senior Design Project II", area: "next" },
  ],
};

const ACHIEVEMENTS = [
  { title: "Maverick Academic Scholarship", date: "2023 – 2027", icon: "🎓" },
  { title: "NSTM Foundation InSTEM Scholar", date: "2023 – 2026", icon: "🔬" },
  { title: "Honors Dean's Roll, College of Engineering", date: "UTA", icon: "🏅" },
  { title: "President's List", date: "Fall 2025, Spring 2026", icon: "⭐" },
  { title: "Honor Roll", date: "Spring 2024 – Spring 2025", icon: "📜" },
  { title: "Freshman Distinction Roll", date: "Fall 2023", icon: "🌟" },
  { title: "Upsilon Pi Epsilon (UPE) Honor Society for CS", date: "Inducted 2025", icon: "🏛️" },
];

const CERTIFICATIONS = [
  { issuer: "Intel", program: "Global Career Accelerator", topic: "Data Analysis", date: "03/2026",
    note: "Excel, PivotTables, XLOOKUP, A/B and hypothesis testing", color: "#0ea5e9", icon: "📊" },
  { issuer: "Intel", program: "Global Career Accelerator", topic: "Data Visualization", date: "04/2026",
    note: "Interactive Tableau dashboards and data storytelling", color: "#0ea5e9", icon: "📈" },
  { issuer: "OpenAI", program: "Global Career Accelerator", topic: "AI Professional Skills", date: "04/2026",
    note: "Applying AI tools to real projects and workflows", color: "#10b981", icon: "🤖" },
  { issuer: "UNESCO", program: "Global Career Accelerator", topic: "Intercultural Skills", date: "04/2026",
    note: "Collaborating in diverse, global teams", color: "#f59e0b", icon: "🌍" },
];
