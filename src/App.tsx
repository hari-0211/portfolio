import { useState, useEffect, useRef } from 'react';
import {
  Mail, Phone, Linkedin, Download, ChevronDown,
  Code2, Smartphone, Brain, Wrench, Star,
  GraduationCap, Briefcase, Trophy, ExternalLink,
  Menu, X, ArrowUpRight,
  Github
} from 'lucide-react';

const NAV_LINKS = ['About', 'Skills', 'Projects', 'Experience', 'Education', 'Contact'];

const SKILLS = [
  {
    category: 'Programming',
    icon: <Code2 size={20} />,
    color: 'from-blue-500 to-cyan-400',
    items: ['Java', 'Kotlin', 'C', 'Python (Basics)'],
  },
  {
    category: 'Android Development',
    icon: <Smartphone size={20} />,
    color: 'from-emerald-500 to-teal-400',
    items: ['Jetpack Compose', 'MVVM', 'Room', 'Hilt', 'Ktor', 'Coroutines', 'Flow'],
  },
  {
    category: 'Web Development',
    icon: <Code2 size={20} />,
    color: 'from-orange-500 to-amber-400',
    items: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    category: 'AI & Computer Vision',
    icon: <Brain size={20} />,
    color: 'from-pink-500 to-rose-400',
    items: ['YOLO', 'Groq AI', 'LLM Integration', 'Real-time Object Detection'],
  },
  {
    category: 'Tools & Technologies',
    icon: <Wrench size={20} />,
    color: 'from-violet-500 to-purple-400',
    items: ['Android Studio', 'Git', 'GitHub', 'SQLite', 'Vico Charts'],
  },
  {
    category: 'Core Strengths',
    icon: <Star size={20} />,
    color: 'from-yellow-500 to-orange-400',
    items: ['Problem Solving', 'Debugging', 'Analytical Thinking', 'Team Collaboration'],
  },
];

const PROJECTS = [
  {
    title: 'Vision Based Elephant Detection System',
    subtitle: 'AI-Powered Wildlife Safety',
    tech: ['YOLO', 'Computer Vision', 'Real-time Detection', 'SMS Alerts'],
    color: 'from-emerald-600/20 to-teal-600/10',
    accent: 'text-emerald-400',
    border: 'border-emerald-500/20',
    glow: 'hover:shadow-emerald-500/10',
    description: [
      'Built the detection logic using the YOLO AI object-detection model to identify elephants in real time from live camera feeds.',
      'Developed the automated alert pipeline that triggers SMS and in-app notifications to residents and forest officials immediately upon detection.',
    ],
  },
  {
    title: 'PFOS — Personal Finance Optimization System',
    subtitle: 'AI-Driven Android Finance App',
    tech: ['Kotlin', 'Jetpack Compose', 'Room DB', 'MVVM', 'Groq AI', 'Llama 3.1'],
    color: 'from-blue-600/20 to-cyan-600/10',
    accent: 'text-cyan-400',
    border: 'border-cyan-500/20',
    glow: 'hover:shadow-cyan-500/10',
    description: [
      'Built a full-stack Android application using Kotlin, Jetpack Compose, Room, and MVVM for personal finance management including expense tracking, budgeting, debt, and investment monitoring.',
      'Integrated Llama 3.1 (Groq AI) to deliver personalized financial insights and developed interactive dashboards for real-time expense analysis and wealth forecasting.',
    ],
  },
  {
  title: 'AI-Based Smart Crop Pest and Disease Detection System',
  subtitle: 'AI-Powered Agricultural Monitoring',
  tech: ['Python', 'OpenCV', 'YOLO', 'Deep Learning', 'Computer Vision'],
  color: 'from-green-600/20 to-emerald-600/10',
  accent: 'text-emerald-400',
  border: 'border-emerald-500/20',
  glow: 'hover:shadow-emerald-500/10',
  description: [
    'Developed an AI-powered crop monitoring system using computer vision and deep learning to detect pests and plant diseases from crop images at an early stage.',
    'Implemented an intelligent detection pipeline that enables timely preventive actions, helping reduce crop damage and improve agricultural productivity.',
  ],
},
];

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

function FadeIn({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
    setActiveSection(id);
  };

  return (
    <div className="min-h-screen bg-slate-950 overflow-x-hidden">

      {/* Background blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-cyan-500/8 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -right-40 w-80 h-80 bg-blue-500/8 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-teal-500/6 rounded-full blur-3xl" />
      </div>

      {/* Navbar */}
      <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'bg-slate-950/90 backdrop-blur-md border-b border-white/5 shadow-xl shadow-black/20' : ''}`}>
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <button onClick={() => scrollTo('about')} className="font-display text-lg font-700 tracking-tight text-white hover:text-cyan-400 transition-colors" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700 }}>
            HAV<span className="text-cyan-400">.</span>
          </button>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(link => (
              <button
                key={link}
                onClick={() => scrollTo(link)}
                className={`text-sm font-medium transition-colors ${activeSection === link ? 'text-cyan-400' : 'text-slate-400 hover:text-white'}`}
              >
                {link}
              </button>
            ))}
            <a
              href={`${import.meta.env.BASE_URL}Hariharan_AV_Resume_IT.pdf`}
              download
              className="flex items-center gap-1.5 px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-sm font-600 rounded-lg transition-colors font-semibold"
            >
              <Download size={14} /> Resume
            </a>
          </div>

          {/* Mobile hamburger */}
          <button className="md:hidden text-slate-300 hover:text-white" onClick={() => setMenuOpen(v => !v)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-slate-950/95 backdrop-blur-md border-b border-white/5 px-6 pb-6 space-y-4">
            {NAV_LINKS.map(link => (
              <button
                key={link}
                onClick={() => scrollTo(link)}
                className="block w-full text-left text-slate-300 hover:text-cyan-400 text-sm font-medium py-1 transition-colors"
              >
                {link}
              </button>
            ))}
            <a
              href={`${import.meta.env.BASE_URL}Hariharan_AV_Resume_IT.pdf`}
              download
              className="flex items-center gap-1.5 w-fit px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-sm font-semibold rounded-lg transition-colors"
            >
              <Download size={14} /> Resume
            </a>
          </div>
        )}
      </nav>

      {/* ───────────── HERO ───────────── */}
      <section id="about" className="relative min-h-screen flex flex-col justify-center px-6 pt-16">
        <div className="max-w-6xl mx-auto w-full">
          <div className="grid gap-12 lg:grid-cols-[1.3fr_0.9fr] items-center">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-cyan-400 text-xs font-medium mb-8 animate-pulse">
                <span className="w-2 h-2 bg-cyan-400 rounded-full" />
                Open to entry-level opportunities
              </div>

              <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 leading-tight" style={{ fontFamily: 'Syne, sans-serif' }}>
                HARIHARAN A V
              </h1>

              <p className="text-xl md:text-2xl text-slate-400 font-light mb-6">
                ECE Student &amp; Software Developer
              </p>

              <p className="text-slate-400 text-base md:text-lg leading-relaxed max-w-2xl mb-10">
                Final-year Electronics and Communication Engineering student skilled in Android development,
                AI-based systems, and web technologies. Passionate about building intelligent, data-driven
                applications that solve real-world problems.
              </p>

              <div className="flex flex-wrap gap-4 mb-14">
                <button
                  onClick={() => scrollTo('Projects')}
                  className="flex items-center gap-2 px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold rounded-xl transition-all hover:scale-105 active:scale-95"
                >
                  View Projects <ArrowUpRight size={16} />
                </button>
                <button
                  onClick={() => scrollTo('Contact')}
                  className="flex items-center gap-2 px-6 py-3 glass text-white hover:bg-white/10 rounded-xl transition-all hover:scale-105 active:scale-95 font-medium"
                >
                  Get In Touch
                </button>
              </div>

              {/* Contact chips */}
              <div className="flex flex-wrap gap-3">
                <a href="tel:+919843325345" className="flex items-center gap-2 px-3 py-1.5 glass rounded-full text-slate-400 hover:text-white text-xs transition-colors">
                  <Phone size={12} className="text-cyan-400" /> +91 98433 25345
                </a>
                <a href="mailto:hariharanav102006@gmail.com" className="flex items-center gap-2 px-3 py-1.5 glass rounded-full text-slate-400 hover:text-white text-xs transition-colors">
                  <Mail size={12} className="text-cyan-400" /> hariharanav102006@gmail.com
                </a>
                <a href="https://www.linkedin.com/in/hariharan-arthanaraneeswaran-479b682a2/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-3 py-1.5 glass rounded-full text-slate-400 hover:text-white text-xs transition-colors">
                  <Linkedin size={12} className="text-cyan-400" /> LinkedIn
                </a>
                <a href="https://github.com/hari-0211" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-3 py-1.5 glass rounded-full text-slate-400 hover:text-white text-xs transition-colors">
                  <Github size={12} className="text-cyan-400" /> GitHub
                </a>
                <a
                  href="https://leetcode.com/u/hariharan_0211/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3 py-1.5 glass rounded-full text-slate-400 hover:text-white text-xs transition-colors"
                >
                  <Code2 size={12} className="text-cyan-400" /> LeetCode
                </a>
              </div>
            </div>

            <div className="relative rounded-[2rem] overflow-hidden border border-white/10 bg-slate-900/70 shadow-2xl shadow-cyan-500/10 h-[480px]">
              <img
                src={`${import.meta.env.BASE_URL}profile.jpg`}
                alt="Hariharan A V"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/20" />
              <div className="absolute bottom-6 left-6 right-6 rounded-3xl border border-white/10 bg-slate-950/75 p-5 backdrop-blur-xl">
                <p className="text-xs uppercase tracking-[0.3em] text-cyan-400 mb-2">Profile</p>
                <h2 className="text-3xl font-bold text-white">HARIHARAN A V</h2>
                <p className="mt-2 text-sm text-slate-300">ECE Student &amp; Software Developer</p>
              </div>
            </div>
          </div>

          {/* Scroll hint */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-600 animate-bounce">
            <span className="text-xs tracking-widest uppercase">Scroll</span>
            <ChevronDown size={16} />
          </div>
        </div>
      </section>
      {/* ───────────── SKILLS ───────────── */}
      <section id="skills" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <p className="text-cyan-400 text-sm font-semibold tracking-widest uppercase mb-2">Expertise</p>
            <h2 className="section-heading">Technical Skills</h2>
            <div className="w-12 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 mb-12" />
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SKILLS.map((skill, i) => (
              <FadeIn key={skill.category} delay={i * 60}>
                <div className="glass rounded-2xl p-6 hover:bg-white/[0.07] transition-all duration-300 hover:-translate-y-1 h-full">
                  <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r ${skill.color} bg-opacity-10 text-white text-xs font-medium mb-4`}>
                    <span className={`bg-gradient-to-r ${skill.color} bg-clip-text text-transparent`}>{skill.icon}</span>
                    <span>{skill.category}</span>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {skill.items.map(item => (
                      <span key={item} className="px-2.5 py-1 bg-white/5 border border-white/8 rounded-lg text-slate-300 text-xs">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── PROJECTS ───────────── */}
      <section id="projects" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <p className="text-cyan-400 text-sm font-semibold tracking-widest uppercase mb-2">Work</p>
            <h2 className="section-heading">Featured Projects</h2>
            <div className="w-12 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 mb-12" />
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-6">
            {PROJECTS.map((project, i) => (
              <FadeIn key={project.title} delay={i * 100}>
                <div className={`glass rounded-2xl overflow-hidden hover:shadow-2xl ${project.glow} transition-all duration-500 hover:-translate-y-1.5 h-full flex flex-col`}>
                  {/* Card header */}
                  <div className={`bg-gradient-to-br ${project.color} px-6 pt-6 pb-4 border-b ${project.border}`}>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className={`text-xs font-medium ${project.accent} mb-1 uppercase tracking-wider`}>{project.subtitle}</p>
                        <h3 className="text-lg font-bold text-white leading-snug">{project.title}</h3>
                      </div>
                      <ExternalLink size={18} className={`${project.accent} mt-1 flex-shrink-0`} />
                    </div>
                  </div>

                  {/* Body */}
                  <div className="px-6 py-5 flex flex-col gap-4 flex-1">
                    <ul className="space-y-3">
                      {project.description.map((point, j) => (
                        <li key={j} className="flex gap-2.5 text-sm text-slate-400 leading-relaxed">
                          <span className={`mt-1 w-1.5 h-1.5 rounded-full bg-gradient-to-br flex-shrink-0 ${project.accent} opacity-70`} style={{ background: 'currentColor' }} />
                          {point}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2 mt-auto pt-2">
                      {project.tech.map(t => (
                        <span key={t} className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${project.border} ${project.accent} bg-white/3`}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── EXPERIENCE ───────────── */}
      <section id="experience" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <p className="text-cyan-400 text-sm font-semibold tracking-widest uppercase mb-2">Journey</p>
            <h2 className="section-heading">Experience</h2>
            <div className="w-12 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 mb-12" />
          </FadeIn>
          

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/50 via-blue-500/30 to-transparent hidden md:block" />

            <FadeIn delay={100}>
              <div className="md:pl-16 relative">
                {/* Dot */}
                <div className="hidden md:flex absolute left-0 top-6 w-12 h-12 rounded-full glass border border-cyan-500/30 items-center justify-center">
                  <Briefcase size={18} className="text-cyan-400" />
                </div>
<div className="glass rounded-2xl p-6 md:p-8 mt-5 hover:bg-white/[0.07] transition-all duration-300">
  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
    <div>
      <h3 className="text-xl font-bold text-white">Code Bind Technologies</h3>
      <p className="text-cyan-400 text-sm font-medium mt-0.5">
        Web Development Internship
      </p>
    </div>
    <span className="flex items-center gap-1.5 px-3 py-1.5 glass rounded-full text-slate-400 text-xs whitespace-nowrap self-start">
      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
      December 2024 – January 2025
    </span>
  </div>

  <ul className="space-y-3">
    <li className="flex gap-3 text-slate-400 text-sm leading-relaxed">
      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
      Developed responsive and user-friendly web applications using HTML, CSS,
      JavaScript, and Bootstrap while following modern web development
      practices.
    </li>
    <li className="flex gap-3 text-slate-400 text-sm leading-relaxed">
      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
      Collaborated with the development team to implement new features, debug
      applications, and optimize website performance for an improved user
      experience.
    </li>
  </ul>
</div>
                <div className="glass rounded-2xl p-6 md:p-8 mt-5 hover:bg-white/[0.07] transition-all duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
                    <div>
                      <h3 className="text-xl font-bold text-white">NLC India Limited</h3>
                      <p className="text-cyan-400 text-sm font-medium mt-0.5">Industrial Internship</p>
                    </div>
                    <span className="flex items-center gap-1.5 px-3 py-1.5 glass rounded-full text-slate-400 text-xs whitespace-nowrap self-start">
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
                      June 2025 – July 2025
                    </span>
                  </div>


                  <ul className="space-y-3">
                    <li className="flex gap-3 text-slate-400 text-sm leading-relaxed">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
                      Observed the operation and maintenance of industrial control systems and electrical equipment in a real-time environment.
                    </li>
                    <li className="flex gap-3 text-slate-400 text-sm leading-relaxed">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
                      Strengthened practical knowledge of instrumentation, system monitoring, and industrial engineering workflows through hands-on training.
                    </li>
                  </ul>
                </div>
                
                {/* <div className="glass rounded-2xl p-6 md:p-8 mt-5 hover:bg-white/[0.07] transition-all duration-300">
  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
    <div>
      <h3 className="text-xl font-bold text-white">Code Bind Technologies</h3>
      <p className="text-cyan-400 text-sm font-medium mt-0.5">
        Web Development Internship
      </p>
    </div>
    <span className="flex items-center gap-1.5 px-3 py-1.5 glass rounded-full text-slate-400 text-xs whitespace-nowrap self-start">
      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
      December 2023 – January 2024
    </span>
  </div>

  <ul className="space-y-3">
    <li className="flex gap-3 text-slate-400 text-sm leading-relaxed">
      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
      Developed responsive and user-friendly web applications using HTML, CSS,
      JavaScript, and Bootstrap while following modern web development
      practices.
    </li>
    <li className="flex gap-3 text-slate-400 text-sm leading-relaxed">
      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
      Collaborated with the development team to implement new features, debug
      applications, and optimize website performance for an improved user
      experience.
    </li>
  </ul>
</div> */}
<div className="glass rounded-2xl p-6 md:p-8 mt-5 hover:bg-white/[0.07] transition-all duration-300">
  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
    <div>
      <h3 className="text-xl font-bold text-white">SBS Technologies</h3>
      <p className="text-cyan-400 text-sm font-medium mt-0.5">
        App Development Internship
      </p>
    </div>
    <span className="flex items-center gap-1.5 px-3 py-1.5 glass rounded-full text-slate-400 text-xs whitespace-nowrap self-start">
      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
      December 2025 – January 2026
    </span>
  </div>

  <ul className="space-y-3">
    <li className="flex gap-3 text-slate-400 text-sm leading-relaxed">
      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
      Developed Android applications using Kotlin and Android Studio, focusing on intuitive user interfaces, efficient navigation, and responsive performance.
    </li>
    <li className="flex gap-3 text-slate-400 text-sm leading-relaxed">
      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
      Collaborated with the development team to implement new features, integrate APIs, debug applications, and follow industry-standard mobile development practices.
    </li>
  </ul>
</div>
                
              </div>
            </FadeIn>
          </div>

          {/* Award */}
          <FadeIn delay={200} className="mt-8">
            <div className="glass rounded-2xl p-6 md:p-8 border border-yellow-500/20 hover:bg-white/[0.07] transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-yellow-500/10 border border-yellow-500/30 flex items-center justify-center">
                  <Trophy size={20} className="text-yellow-400" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-yellow-400 text-xs font-semibold uppercase tracking-wider">Achievement</p>
                  </div>
                  <h3 className="text-white font-bold text-lg mb-2">Third Prize — REGENHACK VR 2.0</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Awarded at a 36-hour national-level hackathon organized by SRM Institute of Science and Technology, Kattankulathur, for developing an innovative technology solution.
                  </p>
                  <br />
                  <h3 className="text-white font-bold text-lg mb-2">Third Prize — HACKATHON'25</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Awarded at a 24-hour national-level hackathon organized by Nandha Engineering College, Erode, for developing an innovative technology solution.
                  </p>
                </div>
              </div>
            </div>
            
          </FadeIn>
        </div>
      </section>

      {/* ───────────── EDUCATION ───────────── */}
      <section id="education" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <p className="text-cyan-400 text-sm font-semibold tracking-widest uppercase mb-2">Academic</p>
            <h2 className="section-heading">Education</h2>
            <div className="w-12 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 mb-12" />
          </FadeIn>

          <div className="space-y-5">
            {[
              {
                degree: 'B.E. Electronics & Communication Engineering',
                institution: 'Nandha Engineering College',
                score: 'CGPA 7.6',
                year: '2027 (Expected)',
                color: 'border-blue-500/20',
                badge: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
              },
              {
                degree: 'Higher Secondary Certificate (HSC)',
                institution: 'Holy Angel Matric Hr. Sec. School',
                score: '75.6%',
                year: '2023',
                color: 'border-teal-500/20',
                badge: 'bg-teal-500/10 text-teal-400 border-teal-500/20',
              },
            ].map((edu, i) => (
              <FadeIn key={edu.institution} delay={i * 100}>
                <div className={`glass rounded-2xl p-6 md:p-8 border ${edu.color} hover:bg-white/[0.07] transition-all duration-300`}>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl glass border border-white/10 flex items-center justify-center flex-shrink-0">
                        <GraduationCap size={18} className="text-cyan-400" />
                      </div>
                      <div>
                        <h3 className="text-white font-bold text-base md:text-lg">{edu.degree}</h3>
                        <p className="text-slate-400 text-sm mt-0.5">{edu.institution}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 flex-shrink-0">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${edu.badge}`}>
                        {edu.score}
                      </span>
                      <span className="text-slate-500 text-sm">{edu.year}</span>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── CONTACT ───────────── */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <p className="text-cyan-400 text-sm font-semibold tracking-widest uppercase mb-2">Reach Out</p>
            <h2 className="section-heading">Get In Touch</h2>
            <div className="w-12 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 mb-12" />
          </FadeIn>

          <FadeIn delay={100}>
            <div className="glass rounded-3xl p-8 md:p-12 max-w-2xl">
              <p className="text-slate-400 text-base leading-relaxed mb-8">
                I'm actively looking for entry-level Software Developer opportunities. Whether you have a role in mind,
                a project to collaborate on, or just want to connect — I'd love to hear from you.
              </p>

              <div className="space-y-4 mb-8">
                <a
                  href="mailto:hariharanav102006@gmail.com"
                  className="flex items-center gap-4 p-4 glass rounded-xl hover:bg-white/10 transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center flex-shrink-0">
                    <Mail size={18} className="text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-0.5">Email</p>
                    <p className="text-white text-sm font-medium group-hover:text-cyan-400 transition-colors">hariharanav102006@gmail.com</p>
                  </div>
                  <ArrowUpRight size={14} className="ml-auto text-slate-600 group-hover:text-cyan-400 transition-colors" />
                </a>

                <a
                  href="tel:+919843325345"
                  className="flex items-center gap-4 p-4 glass rounded-xl hover:bg-white/10 transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0">
                    <Phone size={18} className="text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-0.5">Phone</p>
                    <p className="text-white text-sm font-medium group-hover:text-emerald-400 transition-colors">+91 98433 25345</p>
                  </div>
                  <ArrowUpRight size={14} className="ml-auto text-slate-600 group-hover:text-emerald-400 transition-colors" />
                </a>

                <a
                  href="https://linkedin.com/in/hari-haran-479b682a2"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 glass rounded-xl hover:bg-white/10 transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0">
                    <Linkedin size={18} className="text-blue-400" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-0.5">LinkedIn</p>
                    <p className="text-white text-sm font-medium group-hover:text-blue-400 transition-colors">hari-haran-479b682a2</p>
                  </div>
                  <ArrowUpRight size={14} className="ml-auto text-slate-600 group-hover:text-blue-400 transition-colors" />
                </a>
              </div>

              <a
                href="/Hariharan_AV_Resume_IT.pdf"
                download
                className="inline-flex items-center gap-2 px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold rounded-xl transition-all hover:scale-105 active:scale-95 text-sm"
              >
                <Download size={16} /> Download Resume
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-600 text-sm">
          <p style={{ fontFamily: 'Syne, sans-serif' }} className="font-bold text-slate-500">
            HAV<span className="text-cyan-500/50">.</span>
          </p>
          <p>HARIHARAN A V &mdash; Tiruchengode, Tamil Nadu</p>
        </div>
      </footer>
    </div>
  );
}
