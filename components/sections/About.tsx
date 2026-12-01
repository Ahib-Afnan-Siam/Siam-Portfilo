'use client'
 
import { motion } from 'framer-motion'
import {
  BrainCircuit,
  Rocket,
  Code2,
  Trophy,
  FileText,
  Cpu,
  Eye,
  GraduationCap,
  CalendarDays,
  MapPin,
} from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
 
const stats = [
  { value: '50M+', label: 'Oracle Records Queried' },
  { value: '300+', label: 'Registered Users on Uttoron' },
  { value: '92.3%', label: 'SQL Accuracy (1,190 Tests)' },
  { value: '2–3 min', label: 'Report Time, Down from 5–6 hrs' },
]
 
const traits = [
  {
    icon: BrainCircuit,
    title: 'LLM & RAG Engineering',
    desc: 'Schema-aware RAG, NL2SQL agents, hybrid LLM routing, Oracle VECTOR search, cross-encoder reranking, and evaluation of LLM-powered enterprise tools.',
  },
  {
    icon: Cpu,
    title: 'Machine Learning',
    desc: 'Classification, feature engineering, and model evaluation with scikit-learn, LightGBM, and PyTorch; a churn model raised AUC from 0.70 to 0.83.',
  },
  {
    icon: Eye,
    title: 'Computer Vision & Research',
    desc: 'Vision systems with YOLOv8, OpenCV, and MobileFaceNet for defect detection and facial recognition, plus first-author research on involutional networks and federated learning.',
  },
  {
    icon: Rocket,
    title: 'Full-Stack AI Systems',
    desc: 'End-to-end AI products with FastAPI, React, async workers, dashboards, authentication, REST APIs, and Docker deployment.',
  },
]
 
const education = [
  {
    degree: 'Bachelor of Science in Computer Science and Engineering · CGPA 3.67 / 4.00',
    institution: 'BRAC University',
    duration: 'July 2020 – January 2025',
    location: 'Dhaka, Bangladesh',
  },
  {
    degree: 'Higher Secondary School Certificate (HSC) · GPA 5.00 / 5.00',
    institution: 'Notre Dame College',
    duration: 'July 2017 – July 2019',
    location: 'Dhaka, Bangladesh',
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    institution: "Bindubashini Govt. Boys' High School",
    duration: 'January 2012 – March 2017',
    location: 'Tangail, Bangladesh',
  },
]
 
export default function About() {
  return (
    <section id="about" className="section-padding container-wide">
      <SectionHeader
        label="01 / About"
        title="About Me"
        subtitle="I build and deploy practical AI systems, from LLM agents and semantic search to computer vision, that turn complex enterprise data into tools people use every day."
      />
 
      <div className="grid lg:grid-cols-2 gap-16 items-start">
        {/* Left — zooms in from left */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88, x: -50 }}
          whileInView={{ opacity: 1, scale: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6"
        >
          <p className="text-slate-700 dark:text-slate-300 text-lg leading-relaxed text-left">
            Hey! I&apos;m{' '}
            <span className="text-cyan-600 dark:text-cyan-400 font-semibold">
              Ahib Afnan Siam
            </span>
            , an AI Software Engineer who builds and deploys systems at the
            intersection of{' '}
            <span className="text-purple-600 dark:text-purple-400 font-semibold">
              LLMs, machine learning, computer vision, semantic search
            </span>
            , and enterprise automation.
          </p>
 
          <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-left">
            I work in the MIS department at PRAN-RFL Group, where I joined as
            an intern in June 2025 and was promoted to Sub-Assistant Manager.
            I build and deploy AI systems for real business users, including
            Uttoron, a natural-language-to-SQL agent used by management and
            sales; Hire360, an AI recruitment platform used by our HR team;
            MeetOS, a meeting agent used in sales meetings; and Drishty, a
            facial recognition attendance system.
          </p>
 
          <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-left">
            Alongside enterprise work, I have built machine learning and
            computer vision projects such as car price prediction, football
            match result prediction, and aluminum defect detection. My
            research interests include federated learning, plant disease
            classification, CNNs, and Involutional Neural Networks, and I am
            first author of a paper under review at Computers and Electronics
            in Agriculture.
          </p>
 
          <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-left">
            I enjoy designing AI products end to end — from data processing,
            vector search, reranking, and LLM integration to backend APIs,
            dashboards, authentication, and user-facing workflows. I like to
            evaluate them against real data, such as a labeled question set
            for SQL accuracy and HR&apos;s manual shortlists for candidate
            ranking.
          </p>
 
          <div className="flex flex-wrap gap-2 pt-2">
            {[
              'Python',
              'TypeScript',
              'JavaScript',
              'SQL',
              'FastAPI',
              'React',
              'Next.js',
              'Node.js',
              'Tailwind CSS',
              'Machine Learning',
              'Feature Engineering',
              'Model Evaluation',
              'Scikit-learn',
              'LightGBM',
              'PyTorch',
              'OpenCV',
              'YOLOv8',
              'CNNs',
              'Federated Learning',
              'LLMs',
              'Prompt Engineering',
              'LLMOps',
              'RAG',
              'NL2SQL',
              'AI Agents',
              'Semantic Search',
              'Vector Search',
              'Oracle VECTOR',
              'ChromaDB',
              'FAISS',
              'Sentence Transformers',
              'MiniLM',
              'Ollama',
              'Docker',
              'REST APIs',
            ].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-full text-xs font-mono text-cyan-600 dark:text-cyan-300 border border-cyan-500/20 bg-cyan-500/5"
              >
                {tech}
              </span>
            ))}
          </div>
 
          {/* Profile buttons */}
          <div className="pt-4 grid grid-cols-1 sm:flex sm:flex-wrap gap-3">
            <a
              href="/Ahib_Afnan_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-6 py-3 rounded-lg border border-cyan-500/40 text-cyan-600 dark:text-cyan-400 hover:bg-cyan-500/10 hover:scale-105 transition-all text-sm font-medium"
            >
              <FileText size={16} />
              View Resume
            </a>
 
            <a
              href="https://leetcode.com/u/Ahib_Afnan_Siam/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-6 py-3 rounded-lg border border-amber-400/40 text-amber-600 dark:text-amber-400 bg-amber-400/5 hover:bg-amber-400/10 hover:border-amber-400/60 hover:scale-105 transition-all text-sm font-medium shadow-lg shadow-amber-400/5"
            >
              <Code2 size={16} />
              View My LeetCode Profile
            </a>
 
            <a
              href="https://www.hackerrank.com/profile/ahibafnan99"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-6 py-3 rounded-lg border border-emerald-500/40 text-emerald-600 dark:text-emerald-400 bg-emerald-500/5 hover:bg-emerald-500/10 hover:border-emerald-500/60 hover:scale-105 transition-all text-sm font-medium shadow-lg shadow-emerald-500/5"
            >
              <Trophy size={16} />
              View My HackerRank Profile
            </a>
          </div>
        </motion.div>
 
        {/* Right — zooms in from right */}
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.88, x: 50 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.7 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="glass rounded-2xl p-4 sm:p-6 text-center border-gradient"
              >
                <p className="text-3xl font-bold text-gradient mb-1">
                  {stat.value}
                </p>
 
                <p className="text-slate-500 dark:text-slate-400 text-xs leading-snug max-w-[130px] mx-auto">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
 
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {traits.map((trait, i) => (
              <motion.div
                key={trait.title}
                initial={{ opacity: 0, scale: 0.82, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.55,
                  delay: i * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="glass rounded-xl p-5 group hover:border-cyan-500/30 transition-all"
              >
                <trait.icon
                  size={22}
                  className="text-cyan-500 mb-3 group-hover:scale-110 transition-transform"
                />
                <h3 className="text-slate-900 dark:text-white font-semibold text-sm mb-1">
                  {trait.title}
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">
                  {trait.desc}
                </p>
              </motion.div>
            ))}
          </div>
 
          {/* Education Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="glass relative overflow-hidden rounded-2xl p-6 border border-cyan-500/15 hover:border-cyan-500/30 hover:shadow-xl hover:shadow-cyan-500/10 transition-all"
          >
            <div className="absolute -right-16 -top-16 w-40 h-40 rounded-full bg-cyan-500/10 blur-3xl" />
            <div className="absolute -left-16 -bottom-16 w-40 h-40 rounded-full bg-purple-500/10 blur-3xl" />
 
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                  <GraduationCap size={22} className="text-cyan-500" />
                </div>
 
                <div>
                  <p className="text-xs font-mono uppercase tracking-[0.24em] text-cyan-600 dark:text-cyan-400">
                    Education
                  </p>
                  <h3 className="text-slate-900 dark:text-white font-bold text-lg">
                    Academic Background
                  </h3>
                </div>
              </div>
 
              <div className="relative pl-5">
                <div className="absolute left-[5px] top-2 bottom-2 w-px bg-gradient-to-b from-cyan-500/60 via-purple-500/40 to-transparent" />
 
                <div className="space-y-5">
                  {education.map((edu, index) => (
                    <motion.div
                      key={edu.institution}
                      initial={{ opacity: 0, x: 18 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.45,
                        delay: index * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="relative"
                    >
                      <span className="absolute -left-[22px] top-1.5 w-3 h-3 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 shadow-lg shadow-cyan-500/20" />
 
                      <div className="rounded-xl border border-black/5 dark:border-white/5 bg-white/35 dark:bg-white/[0.025] px-4 py-4 hover:border-cyan-500/20 transition-colors">
                        <h4 className="text-slate-900 dark:text-white font-semibold text-sm leading-snug">
                          {edu.institution}
                        </h4>
 
                        <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed mt-1">
                          {edu.degree}
                        </p>
 
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-3 text-[11px] font-mono text-slate-400">
                          <span className="inline-flex items-center gap-1.5">
                            <CalendarDays size={12} className="text-cyan-500" />
                            {edu.duration}
                          </span>
 
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin size={12} className="text-purple-500" />
                            {edu.location}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}