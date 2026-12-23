// All personal content for the site lives here, so updating the portfolio
// usually means editing only this file.

export const profile = {
  name: "Naufal Nujaimin",
  greeting: "Hi, I'm",
  role: "ML Engineer & AI Researcher",
  affiliation: "Master's student in Information Sciences · Tohoku University (東北大学) · Sendai, Japan",
  headline:
    "Master's in Information Sciences | Tohoku University (東北大学) | ML Engineer & AI Researcher | Full-Stack Developer",
  location: "Sendai, Japan",
  email: "naufal.bin.nujaimin.r1@dc.tohoku.ac.jp",
  github: "https://github.com/NFL-Nujaimin",
  linkedin: "https://www.linkedin.com/in/naufalnujaimin/",
  // Put the PDF at public/Naufal_Nujaimin_CV.pdf
  cv: "/Naufal_Nujaimin_CV.pdf",
};

// "About me" card on the home section
export const about = {
  // Optional paragraph above the boxes. Leave empty to show only the boxes.
  intro: [] as string[],
  facts: [
    {
      label: "Now",
      text: "Master's student at the Graduate School of Information Sciences, Tohoku University, in Professor Kuribayashi's Information Security Lab.",
    },
    {
      label: "Research interests",
      text: "Intersection of Explainable AI and Federated Learning for medical diagnosis system",
      tags: ["Explainable AI", "Federated Learning", "Medical AI"],
    },
    {
      label: "Background",
      text: "B.CS Software Engineering (UNITEN). Most recently a Web Developer at Willowglen, building enterprise software with a focus on UI customization and proprietary protocol integration.",
    },
    {
      label: "Open to",
      text: "Internships and research collaborations in medical AI, in Japan, Malaysia or remotely.",
    },
  ] as { label: string; text: string; tags?: string[] }[],
};

export const techStack = [
  { icon: "python", label: "Python" },
  { icon: "pytorch", label: "PyTorch" },
  { icon: "tensorflow", label: "TensorFlow" },
  { icon: "keras", label: "Keras" },
  { icon: "jupyter", label: "Jupyter" },
  { icon: "vue", label: "Vue.js" },
  { icon: "typescript", label: "TypeScript" },
  { icon: "react", label: "React" },
  { icon: "nodejs", label: "Node.js" },
  { icon: "laravel", label: "Laravel" },
  { icon: "php", label: "PHP" },
  { icon: "flutter", label: "Flutter" },
  { icon: "firebase", label: "Firebase" },
  { icon: "mysql", label: "MySQL" },
  { icon: "git", label: "Git" },
  { icon: "linux", label: "Linux" },
];

export interface Job {
  id: string;
  company: string;
  role: string;
  dates: string;
  location: string;
  bullets: string[];
}

export const experience: Job[] = [
  {
    id: "tohoku",
    company: "Tohoku University",
    role: "Graduate Student",
    dates: "Apr 2026 - Present",
    location: "Sendai, Japan",
    bullets: [
      "Research the intersection of Federated Learning and Explainable AI (XAI) for medical industries",
      "Build and benchmark deep learning baselines (ResNet) for image classification in PyTorch",
      "Coursework includes Fundamentals of AI, High Performance Computing and Cryptology",
    ],
  },
  {
    id: "willowglen",
    company: "Willowglen",
    role: "Web Developer",
    dates: "Sep 2024 - Mar 2026",
    location: "Malaysia",
    bullets: [
      "Designed and built new modules, extensions and UI customisations for the WillowLynx and Xentral software products",
      "Integrated proprietary communication protocols into the company's software products",
      "Supported installation, testing, troubleshooting and documentation through to deployment",
    ],
  },
  {
    id: "intellilabs",
    company: "IntelliLabs AI",
    role: "Software Engineer (Freelance)",
    dates: "Jan 2024 - Dec 2025",
    location: "Remote",
    bullets: [
      "Delivered AI-backed software products across the full lifecycle, from requirements and design to deployment",
      "Worked with cross-functional teams to ship features on time and within scope",
      "Optimised code and systems for performance and scalability across platforms",
    ],
  },
  {
    id: "nxp",
    company: "NXP Semiconductors",
    role: "Computer Science Intern",
    dates: "Jul 2023 - Sep 2023",
    location: "Malaysia",
    bullets: [
      "Led development of the Internal Calibration System, a PHP web app for equipment calibration records",
      "Built the Equipment Monitoring System with Power Apps, replacing a paper-based process in the reliability lab",
      "Created Power BI dashboards with teams across multiple NXP sites worldwide",
    ],
  },
];

export interface Project {
  title: string;
  description: string;
  image?: string; // not shown any more; optional
  status: string;
  link?: string;
  demo?: string;
}

export const projects: Project[] = [
  {
    title: "arXiv Paper Recommender",
    description:
      "Two-stage recommender over all 3.28M arXiv papers: semantic and citation-graph retrieval, then a LightGBM ranker with plain-language reasons for each pick. nDCG@10 0.251, 7× semantic search alone, at 28 ms per request. Live demo runs in the browser.",
    status: "Recommender Systems · Information Retrieval",
    link: "https://github.com/NFL-Nujaimin/arxiv-recommender",
    demo: "https://nfl-nujaimin.github.io/arxiv-recommender/",
  },
  {
    title: "Explainable Pneumonia Classifier",
    description:
      "ResNet-18 chest X-ray classifier (test AUC 0.976) that tests its own explanations: a deletion-curve benchmark shows Grad-CAM is far more faithful than Integrated Gradients. Live demo on Hugging Face.",
    image: "/projects/explainable-pneumonia.svg",
    status: "Explainable AI · Medical Imaging",
    link: "https://github.com/NFL-Nujaimin/explainable-pneumonia-classifier",
    demo: "https://huggingface.co/spaces/NFL-Nujaimin/explainable-pneumonia-classifier",
  },
  {
    title: "Federated Learning on MedMNIST",
    description:
      "FedAvg vs FedProx across 10 simulated hospitals on PathMNIST with Flower and PyTorch. Non-IID data cuts accuracy from 85.9% to 81.7%; FedProx recovers 1.3 points and halves the variance.",
    image: "/projects/federated-learning.svg",
    status: "Federated Learning · Medical Imaging",
    link: "https://github.com/NFL-Nujaimin/federated-learning-medmnist",
  },
  {
    title: "ClinicConnect",
    description:
      "Final-year project: a patient app and a clinic web system for private clinics in Malaysia, covering bookings, queues, consultations, prescriptions and billing. Security rules control access to medical records, and transactions prevent double bookings.",
    status: "Full-Stack · Healthcare",
    link: "https://github.com/NFL-Nujaimin/clinicconnect",
  },
  {
    title: "Ridership Forecasting",
    description:
      "Linear regression and neural network models forecasting Klang Valley rail ridership (Rapid KL lines) from Malaysian open data.",
    image: "/projects/forecasting.svg",
    status: "Machine Learning",
    link: "https://github.com/NFL-Nujaimin/Forecasting-using-Machine-Learning-Algorithm",
  },
];

// Education timeline, oldest first. `current: true` marks where you are now.
// `results` show as small badges; `detail` is an optional extra line.
export interface Study {
  stage: string;
  title: string;
  school: string;
  dates: string;
  results?: string[];
  detail?: string;
  current?: boolean;
}

export const education: Study[] = [
  {
    stage: "Primary",
    title: "Primary School",
    school: "Sekolah Kebangsaan Sultan Sulaiman 1",
    dates: "Graduated 2014",
    results: ["UPSR: 5A"],
  },
  {
    stage: "Lower Secondary",
    title: "Junior High School",
    school: "Sekolah Menengah Imtiaz Yayasan Terengganu Kuala Nerus",
    dates: "Graduated 2017",
    results: ["PT3: 13A"],
  },
  {
    stage: "Upper Secondary",
    title: "High School (Pure Science)",
    school: "Sekolah Menengah Imtiaz Yayasan Terengganu Besut",
    dates: "Graduated 2019",
    results: ["SPM: 11A"],
    detail: "Subjects included Physics, Chemistry, Biology and Additional Mathematics.",
  },
  {
    stage: "Foundation",
    title: "Foundation in Computer Science",
    school: "Universiti Tenaga Nasional (UNITEN)",
    dates: "2020 - 2021",
    results: ["CGPA 3.92"],
  },
  {
    stage: "Bachelor's",
    title: "Bachelor of Computer Science (Software Engineering) (Hons)",
    school: "Universiti Tenaga Nasional (UNITEN)",
    dates: "2021 - 2024",
    results: ["CGPA 3.83"],
    detail: "Specialisation in Software Engineering and Data Science.",
  },
  {
    stage: "Master's",
    title: "Master of Information Sciences",
    school: "Tohoku University (東北大学)",
    dates: "Oct 2026 - Sep 2028 (expected)",
    detail: "Graduate School of Information Sciences · Professor Kuribayashi's Information Security Lab",
    current: true,
  },
];

export const awards = [
  {
    title: "MEXT Scholarship (Japanese Government Scholarship)",
    org: "Ministry of Education, Culture, Sports, Science and Technology (MEXT), Japan",
    date: "Mar 2026",
    description:
      "Awarded the fully funded Japanese Government (Monbukagakusho) Scholarship to pursue a Master's degree in Information Sciences at Tohoku University. I was one of 33 Malaysian recipients in the 2026 cohort, chosen through a competitive selection process. The scholarship covers tuition and a monthly stipend for the full study period.",
  },
  {
    title: "Champion, ImagineHack 2024",
    org: "Taylor's University · Gen-AI for Global Goals",
    date: "Jun 2024",
    description:
      "Achieved 1st place in the IMAGINEHACK 2024 hackathon, a competitive event focused on \"Gen-AI for Global Goals\" organized by Agents of Tech, Taylors University in collaboration with Deriv, Webby Group, Double Dot, MyStartup, MDEC, and Cradle. Collaborated with team members to develop the \"Project Management System with AI Assistance,\" an innovative solution that leverages AI for effective enterprise resource planning (ERP). ",
  },
  {
    title: "Yayasan Bank Rakyat Scholarship",
    org: "Yayasan Bank Rakyat",
    date: "Jul 2020",
    description:
      "Awarded the fully funded scholarship to pursue a Foundation in Computer Science and a Bachelor's Degree in Computer Science (Software Engineering) at Universiti Tenaga Nasional (UNITEN). The scholarship covers tuition and a monthly stipend for the full study period.",
  },
];

// ── Publications ─────────────────────────────────────────────────────────────
// The Publications section only appears on the live site once this list has
// at least one entry. While it is empty, `npm run dev` shows an example entry
// so you can see the layout. Your own name is highlighted automatically.
export interface Publication {
  title: string;
  authors: string[];
  venue: string; // e.g. "APSIPA ASC 2027"
  year: number;
  type: "Conference" | "Journal" | "Workshop" | "Preprint" | "Thesis";
  status?: "Accepted" | "Under review" | "In press" | "Award"; // optional badge
  links?: { label: string; url: string }[]; // e.g. PDF, Code, Slides, DOI
}

export const myNames = ["Naufal Nujaimin", "N. Nujaimin", "Naufal bin Nujaimin"];

export const publications: Publication[] = [
  // {
  //   title: "Your paper title",
  //   authors: ["Naufal Nujaimin", "Co-author Name", "Minoru Kuribayashi"],
  //   venue: "APSIPA ASC 2027",
  //   year: 2027,
  //   type: "Conference",
  //   status: "Accepted",
  //   links: [
  //     { label: "PDF", url: "https://..." },
  //     { label: "Code", url: "https://github.com/NFL-Nujaimin/..." },
  //   ],
  // },
];

// ── Album ────────────────────────────────────────────────────────────────────
// Drop photos into src/assets/album/<category>/ and they appear automatically.
//   Folder name  = filter tab, e.g. "programs", "graduation", "life-in-japan"
//   File name    = date + caption, e.g. "2024-06_ImagineHack-final-pitch.jpg"
//                  shows as "ImagineHack final pitch · Jun 2024"
// Photos are resized and compressed at build time, so full-size phone photos are fine.
// The section stays hidden on the live site until the folder has photos.
export const albumIntro =
  "Precious memories created in each footsteps";
