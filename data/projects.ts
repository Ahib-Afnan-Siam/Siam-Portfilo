import type { StaticImageData } from 'next/image'
 
import uttoronImage from '@/assets/images/Uttoron 1-01.png'
import meetosImage from '@/assets/images/meetos.png'
import recruitmentImage from '@/assets/images/Recruitement.jpeg'
import aluminumDefectImage from '@/assets/images/aluminum_defect.png'
import drishtyImage from '@/assets/images/Drishti.png'
import facebookImage from '@/assets/images/facebook.png'
import carImage from '@/assets/images/car.png'
import footballImage from '@/assets/images/football.png'
 
export type DeploymentType = 'public' | 'internal' | 'none'
 
export interface Project {
  _id: string
  title: string
  subtitle?: string
  description: string
  technologies: string[]
  deployment: DeploymentType
  liveUrl?: string
  liveLabel?: string
  githubUrl?: string
  codeText?: string
  imageUrl: string | StaticImageData
  featured: boolean
  order: number
}
 
export const PROJECTS: Project[] = [
  {
    _id: '1',
    title: 'Uttoron — Enterprise NL2SQL Agent',
    subtitle: 'Enterprise NL2SQL & Analytics Assistant',
    description:
      'An enterprise natural-language-to-SQL assistant that lets management and sales teams query 50M+ Oracle records in plain language, cutting report turnaround from 5–6 hours to 2–3 minutes. Schema-aware RAG, agentic SQL generation with security validation, and hybrid LLM routing; 92.3% SQL accuracy on 1,190 test questions. 300+ registered users.',
    technologies: [
      'Python',
      'FastAPI',
      'React',
      'ChromaDB',
      'Oracle',
      'Sentence Transformers',
      'RAG',
      'NL2SQL',
      'Ollama',
      'OpenRouter',
    ],
    deployment: 'internal',
    codeText: 'Private Enterprise Project',
    imageUrl: uttoronImage,
    featured: true,
    order: 1,
  },
 
  {
    _id: '3',
    title: 'Hire360 — PRAN-RFL Group',
    subtitle: 'AI Recruitment Intelligence Platform',
    description:
      'An AI recruitment platform used by a 30+ person HR team to handle 10,000+ CVs per job, cutting screening from 10 days to 3. Hybrid Oracle VECTOR retrieval with MiniLM reranking and explainable 0–100 scores matched HR’s manual shortlist at 95.6% on a live 10,000-CV application, with 100% of HR’s top-10 picks in its top 10. Includes CV extraction (including scanned documents), recruiter review, and shortlisting workflows.',
    technologies: [
      'Python',
      'FastAPI',
      'React',
      'TypeScript',
      'Oracle 26ai',
      'Oracle VECTOR',
      'Sentence Transformers',
      'MiniLM',
      'Semantic Search',
      'Cross-Encoder Reranking',
      'Groq Vision',
      'LLM Review',
      'Async Workers',
    ],
    deployment: 'public',
    liveUrl: 'https://hire360.prangroup.com/',
    liveLabel: 'Visit Hire360',
    codeText: 'Private Enterprise Project',
    imageUrl: recruitmentImage,
    featured: true,
    order: 2,
  },
 
  {
    _id: '2',
    title: 'PRAN-RFL Meeting Assistant — MeetOS',
    subtitle: 'AI Meeting Intelligence Agent',
    description:
      'An AI meeting agent for Google Meet and Microsoft Teams that auto-joins meetings, tracks participants, transcribes with Whisper, and generates structured AI summaries and PDF reports. In active use in sales meetings, with 5,000+ spoken dialogues processed.',
    technologies: [
      'Python',
      'FastAPI',
      'React',
      'TypeScript',
      'Playwright',
      'Whisper',
      'DeepSeek LLM',
      'Oracle 26ai',
      'Redis',
      'DigitalOcean Spaces',
    ],
    deployment: 'internal',
    codeText: 'Private Enterprise Project',
    imageUrl: meetosImage,
    featured: true,
    order: 3,
  },
 
  {
    _id: '5',
    title: 'Drishty — Facial Recognition Attendance System',
    subtitle: 'Enterprise Computer Vision & Identity Monitoring',
    description:
      'An enterprise facial recognition monitoring system with multi-camera tracking, face detection, embedding generation, FAISS search, HRIS-integrated authentication, approval workflows, and attendance reporting.',
    technologies: [
      'Python',
      'FastAPI',
      'YOLOv8',
      'MobileFaceNet',
      'FAISS',
      'Oracle Database',
      'Flask',
      'Docker',
      'OpenCV',
      'HRIS API',
    ],
    deployment: 'none',
    codeText: 'Code available upon request',
    imageUrl: drishtyImage,
    featured: true,
    order: 4,
  },
 
  {
    _id: '6',
    title: 'Facebook AI Reply Automation — Engage360',
    subtitle: 'Enterprise Social Automation Platform',
    description:
      'A Facebook automation platform for page connection, OAuth authorization, approval workflows, webhook subscriptions, post management, JWT authentication, and AI-assisted engagement workflows.',
    technologies: [
      'Flask',
      'Oracle DB',
      'SQLAlchemy',
      'JWT',
      'Facebook OAuth',
      'Pydantic',
      'Uvicorn',
      'python-dotenv',
    ],
    deployment: 'public',
    liveUrl: 'https://uttoron.prangroup.com/fbfnt/',
    liveLabel: 'Visit Platform',
    codeText: 'Code available upon request',
    imageUrl: facebookImage,
    featured: false,
    order: 5,
  },
 
  {
    _id: '4',
    title: 'Aluminum Defect Detection',
    subtitle: 'Personal Project · Industrial Computer Vision System',
    description:
      'A real-time industrial defect detection system using YOLOv8 on 2,000+ labeled samples for cracks, pits, and scratches. It processes dual camera feeds, communicates with a Siemens PLC, and logs detected defects for operators.',
    technologies: [
      'Python',
      'YOLOv8-Seg',
      'EfficientAD',
      'PyTorch',
      'OpenCV',
      'python-snap7',
      'Siemens S7',
      'Roboflow',
    ],
    deployment: 'none',
    codeText: 'Code available upon request',
    imageUrl: aluminumDefectImage,
    featured: false,
    order: 6,
  },
 
  {
    _id: '7',
    title: 'Car Price Prediction',
    subtitle: 'Personal Project · Machine Learning Classification',
    description:
      'A machine learning project that classifies used cars into low, medium, and high price categories using the Kaggle CarDekho dataset (year, fuel type, seller type, transmission, ownership history, and kilometers driven). Compares KNN, Logistic Regression, SVM, and Decision Tree on scaled features, with oversampling to balance the classes.',
    technologies: [
      'Python',
      'Scikit-learn',
      'KNN',
      'Logistic Regression',
      'SVM',
      'Decision Tree',
      'Machine Learning',
      'Classification',
    ],
    deployment: 'none',
    githubUrl:
      'https://github.com/Ahib-Afnan-Siam/Car-Price-Prediction.git',
    imageUrl: carImage,
    featured: false,
    order: 7,
  },
 
  {
    _id: '8',
    title: 'Football Match Result Prediction',
    subtitle: 'Personal Project · Predictive Machine Learning',
    description:
      'A football match outcome classification project that predicts Home Win, Draw, or Away Win from historical match data, betting odds, team statistics, and engineered form features, comparing six classifiers. Gradient Boosting achieved 75.48% accuracy; because it uses same-match statistics, this reflects outcome classification rather than a pre-match forecast.',
    technologies: [
      'Python',
      'Scikit-learn',
      'Gradient Boosting',
      'Random Forest',
      'Decision Tree',
      'SVM',
      'KNN',
      'Logistic Regression',
    ],
    deployment: 'none',
    githubUrl:
      'https://github.com/Ahib-Afnan-Siam/Football-Match-Result-Prediction.git',
    imageUrl: footballImage,
    featured: false,
    order: 8,
  },
]
 