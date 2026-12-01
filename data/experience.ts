import type { Experience } from '@/types'
 
export const EXPERIENCES: Experience[] = [
  {
    _id: '1',
    company: 'PRAN-RFL Group',
    role: 'AI Software Engineer (Sub-Assistant Manager) — MIS',
    description:
      'Building and deploying LLM systems end to end for internal business users across management, sales, and HR: enterprise analytics, recruitment intelligence, meeting automation, and computer vision workflows.',
    responsibilities: [
      'Shipped Uttoron, an NL2SQL AI assistant that lets management and sales teams query 50M+ Oracle records in plain language, cutting report turnaround from 5–6 hours to 2–3 minutes; 300+ registered users and 1,000+ queries per week.',
      'Architected a schema-aware RAG layer (ChromaDB) over Oracle metadata, business context, and example queries, feeding an agentic pipeline: intent analysis, schema mapping, SQL generation, security validation, execution, and charting.',
      'Implemented hybrid LLM routing (Ollama + OpenRouter) with fallbacks and query validation; measured 92.3% SQL accuracy on 1,190 test questions.',
      'Developed Hire360, an AI recruitment platform used by a 30+ person HR team; handles 10,000+ CVs per job, cutting turnaround from 10 days to 3 days and manual screening effort by 60%.',
      'Designed an explainable 0–100 hybrid candidate ranking system combining Oracle VECTOR search and MiniLM reranking; on a live 10,000-CV application it matched HR’s manual shortlist at 95.6% (500 shortlisted), with 100% of HR’s top-10 picks in its top 10.',
      'Created MeetOS, an AI meeting agent for Google Meet and Microsoft Teams using Playwright and Whisper for auto-join, participant tracking, transcription, AI summaries, and PDF report generation; in active use in sales meetings, with 5,000+ spoken dialogues processed.',
      'Developed a real-time facial recognition attendance system using YOLOv8n-Face, MobileFaceNet, HRIS authentication, and live multi-camera monitoring dashboards.',
    ],
    technologies: [
      'Python',
      'FastAPI',
      'React',
      'ChromaDB',
      'Oracle',
      'Oracle VECTOR',
      'Sentence Transformers',
      'MiniLM',
      'Ollama',
      'OpenRouter',
      'Playwright',
      'Whisper',
      'YOLOv8n-Face',
      'MobileFaceNet',
      'LLM APIs',
      'Docker',
    ],
    startDate: '2025-11',
    current: true,
    order: 1,
  },
 
  {
    _id: '2',
    company: 'PRAN-RFL Group',
    role: 'AI Software Engineer Intern — MIS',
    description:
      'Contributed to enterprise AI assistant development, focusing on schema-aware NL2SQL generation, RAG optimization, query validation, and on-premise deployment support.',
    responsibilities: [
      'Implemented schema-aware query generation and validation logic for an NL2SQL AI assistant, improving query accuracy and reliability.',
      'Optimized RAG pipeline performance to reduce report generation time and improve system responsiveness.',
      'Supported on-premise deployment and reliability improvements for internal enterprise AI workflows.',
      'Worked with Oracle-backed enterprise data systems to make reporting and analytics more accessible to business users.',
    ],
    technologies: [
      'Python',
      'FastAPI',
      'Oracle',
      'ChromaDB',
      'RAG',
      'NL2SQL',
      'Sentence Transformers',
      'LLM APIs',
      'React',
    ],
    startDate: '2025-06',
    endDate: '2025-11',
    current: false,
    order: 2,
  },
 
  {
    _id: '3',
    company: 'Universe IT Institute (UITI)',
    role: 'Machine Learning Engineer Intern',
    description:
      'Built and deployed a machine learning model for customer churn prediction, from model development and evaluation to a tested, containerized API service.',
    responsibilities: [
      'Developed a churn-prediction model (LightGBM, scikit-learn) that raised AUC from a 0.70 baseline to 0.83.',
      'Deployed the model as a Dockerized FastAPI service with tests and documentation.',
      'Exposed model predictions through REST APIs so other applications could consume them.',
    ],
    technologies: [
      'Python',
      'LightGBM',
      'Scikit-learn',
      'FastAPI',
      'Docker',
      'REST APIs',
    ],
    startDate: '2024-12',
    endDate: '2025-05',
    current: false,
    order: 3,
  },
]
 