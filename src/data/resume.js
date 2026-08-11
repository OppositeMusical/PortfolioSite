export const profile = {
  name: 'Christepher Irving',
  title: 'Software Engineer & AI Researcher',
  tagline:
    'Computer Science graduate building AI-powered tools — from RAG systems and desktop apps to enterprise inventory platforms.',
  location: 'Wilmington, DE',
  phone: '239-240-3072',
  email: 'ChristepherIrving11@gmail.com',
  github: 'https://github.com/OppositeMusical',
  githubLabel: 'github.com/OppositeMusical',
  resumeUrl: `${import.meta.env.BASE_URL}Christepher_Irving_Resume.pdf`,
}

export const education = [
  {
    school: 'Delaware State University',
    degree: 'Bachelor of Science in Computer Science',
    location: 'Dover, DE',
  },
]

export const skills = [
  {
    category: 'Languages',
    items: ['Python', 'JavaScript', 'Java', 'C++', 'SQL (SQLite)'],
  },
  {
    category: 'Frameworks & Tools',
    items: [
      'React JS',
      'Streamlit',
      'Flask',
      'FastAPI',
      'ReactFlow',
      'ReportLab',
      'REST APIs',
      'Electron.js',
      'Ollama',
    ],
  },
  {
    category: 'Developer Tools',
    items: ['Git', 'GitHub', 'VS Code', 'Antigravity', 'Claude Code'],
  },
]

export const experience = [
  {
    company: 'Ferguson Solutions',
    role: 'Freelance Software Engineer',
    period: 'June 2026 – Present',
    location: 'Wilmington, DE',
    highlights: [
      'Architected and deployed a secure enterprise order and inventory management tool for Desserts by Dana Bakery using Python, Streamlit, and SQLite3.',
      'Implemented Role-Based Access Control (RBAC) utilizing cryptography to restrict user permissions across executive, managerial, and staff roles.',
      'Automated printable document workflows using ReportLab to dynamically generate order receipts and inter-branch requisition forms.',
    ],
  },
  {
    company: 'Inspiroz',
    role: 'IT Repair Technician Contractor',
    period: 'June 2026 – August 2026',
    location: 'Chadds Ford, PA',
    highlights: [
      'Diagnosed, repaired, and reconfigured hardware for over 1,000 HP G8, G9, and G10 Chromebook models.',
      'Reconciled database mismatches in collaboration with management to resolve mislabeled enterprise inventory records before school redistribution.',
    ],
  },
  {
    company: 'NASA / Delaware Space Grant Consortium',
    role: 'AI Research Intern',
    period: 'June 2025 – June 2026',
    location: 'Newark, DE',
    highlights: [
      'Engineered a Retrieval-Augmented Generation (RAG) model in Python to power an interactive, AI-enhanced Learning Management System (LMS).',
      'Developed a drag-and-drop workflow editor using ReactFlow and Streamlit, enabling educators to create custom RAG agents within minutes.',
      'Partnered with local schools to gather usability feedback, iteratively refining UX and presenting research findings at the University of Delaware Symposium.',
    ],
  },
  {
    company: 'Delaware State University',
    role: 'Ag/Bio AI Research Intern',
    period: 'May 2025 – August 2025',
    location: 'Dover, DE',
    highlights: [
      'Built a mobile-friendly application leveraging Python, a RAG pipeline, and the PlantID API to analyze plant health from user-uploaded images.',
      "Integrated an interactive conversational chatbot to address follow-up botanical queries, presenting final findings at DSU's Summer Research Symposium.",
    ],
  },
  {
    company: 'Extern / Snap Inc.',
    role: 'Snap Frames Research Extern',
    period: 'September 2024 – November 2024',
    location: 'Remote',
    highlights: [
      "Researched user interaction patterns with augmented reality (AR) Snap Frames using Snapchat's Lens Studio development environment.",
      'Presented findings and interactive prototypes to project stakeholders, researchers, and company leadership.',
    ],
  },
  {
    company: 'Wawa',
    role: 'Customer Service Associate',
    period: 'November 2022 – Present',
    location: 'New Castle, DE',
    highlights: [
      'Managed multi-department operations across food, beverage, and register stations while overseeing employee shift breaks.',
    ],
  },
]

export const projects = [
  {
    name: 'MMA Assist',
    role: 'Software Engineer',
    period: 'August 2026',
    location: 'Wilmington, DE',
    stack: [
      'Python',
      'Flask',
      'Electron',
      'React',
      'Vite',
      'ChromaDB',
      'Ollama',
      'Railway',
    ],
    highlights: [
      'Engineered a comprehensive, multi-tiered application ecosystem consisting of an AI-powered Python/Flask backend, an Electron-based desktop application, and a React/Vite marketing website.',
      'Developed a Retrieval-Augmented Generation (RAG) system using ChromaDB to ground AI-driven MMA predictions in real-world fighter statistics.',
      'Integrated flexible LLM support, allowing users to run completely offline models via Ollama (Llama 3.1) or connect to cloud providers (OpenAI, Gemini, Claude, Deepseek) via API keys.',
      'Built an ethical data scraping pipeline to compile and maintain a local database of over 6,700 UFC fighters, rigorously adhering to rate limits and terms of service.',
      'Architected a portable Windows desktop release by wrapping the Flask backend in an Electron shell and orchestrating the build process using PyInstaller and Electron Builder.',
      'Designed a custom dependency-free Node.js static server deployed on Railway to serve the React marketing site, implementing strict cache-control policies for update manifests and immutable assets.',
    ],
  },
]

export const leadership = [
  {
    organization: 'National Society of Black Engineers (NSBE)',
    role: 'Executive Board Member',
    period: 'August 2025 – May 2026',
    highlights: [
      'Coordinated academic and career development workshops for collegiate engineering students in the chapter.',
    ],
  },
  {
    organization: 'Computer Science Student Association',
    role: 'Executive Board Member',
    period: 'August 2022 – June 2025',
    highlights: [
      'Organized technical seminars, coding challenges, and peer mentorship initiatives for CS undergrads.',
    ],
  },
]

export const sections = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'contact', label: 'Contact' },
]
