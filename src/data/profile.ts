// All personal content for the site lives here, so updating the portfolio
// usually means editing only this file.

export const profile = {
  name: "Naufal Nujaimin",
  greeting: "Hi, I'm Naufal",
  title: ["ML Engineer &", "AI Researcher"],
  headline:
    "Master's in Information Sciences | Tohoku University (東北大学) | ML Engineer & AI Researcher | Full-Stack Developer",
  location: "Sendai, Japan",
  email: "naufal.bin.nujaimin.r1@dc.tohoku.ac.jp",
  github: "https://github.com/NFL-Nujaimin",
  linkedin: "https://www.linkedin.com/in/naufalnujaimin/",
  // Put the PDF at public/Naufal_Nujaimin_CV.pdf
  cv: "/Naufal_Nujaimin_CV.pdf",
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
  image: string;
  status: string;
  link?: string;
  demo?: string;
}

export const projects: Project[] = [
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
    title: "Ridership Forecasting",
    description:
      "Linear regression and neural network models forecasting Klang Valley rail ridership (Rapid KL lines) from Malaysian open data.",
    image: "/projects/forecasting.svg",
    status: "Machine Learning",
    link: "https://github.com/NFL-Nujaimin/Forecasting-using-Machine-Learning-Algorithm",
  },
  {
    title: "Review Sentiment Analysis",
    description:
      "Scraped thousands of Google reviews with Selenium and classified sentiment with TextBlob and VADER, reported in Power BI.",
    image: "/projects/sentiment.svg",
    status: "NLP",
    link: "https://github.com/NFL-Nujaimin/Sentiment-Analysis-of-IOI-Restaurant-Review",
  }
];

export const education = [
  {
    school: "Tohoku University (東北大学)",
    degree: "Master of Information Sciences",
    detail: "Graduate School of Information Sciences · MEXT Scholarship",
    dates: "Oct 2026 - Sep 2028 (expected)",
  },
  {
    school: "Universiti Tenaga Nasional (UNITEN)",
    degree: "Bachelor of Computer Science (Software Engineering) (Hons)",
    detail: "CGPA 3.83 · Dean's List · Specialisation in Software Engineering and Data Science",
    dates: "2021 - 2024",
  },
];

export const awards = [
  {
    title: "Champion, ImagineHack 2024",
    org: "Taylor's University · Gen-AI for Global Goals",
    date: "Jun 2024",
    description:
      "1st place with an AI-assisted project management system supporting UN Sustainable Development Goals 8, 9 and 12.",
  },
];
