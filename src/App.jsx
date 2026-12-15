import React, { useState, useEffect } from 'react';

export default function App() {
  // 1. Day / Night Theme State
  const [isDark, setIsDark] = useState(() => {
    try {
      const saved = localStorage.getItem('portfolio-theme');
      return saved ? saved === 'dark' : true;
    } catch {
      return true;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  // 2. Profile Image Fallback State
  const [imgError, setImgError] = useState(false);

  // 3. Mouse-Moving Glow Background State
  const [mousePos, setMousePos] = useState({ x: -500, y: -500 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      setIsHovered(true);
    };
    const handleMouseLeave = () => setIsHovered(false);

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  // 4. Interactive Terminal Commands
  const terminalCommands = [
    {
      cmd: 'npx siddhardha --intro',
      output: 'Ready to build scalable web & mobile solutions.',
    },
    {
      cmd: 'cat stack.json',
      output: '["Java DSA", "React", "Node.js", "Express", "MongoDB", "React Native", "AWS S3", "Cloudflare R2"]',
    },
    {
      cmd: 'whoami --status',
      output: 'MCA Graduate • Open to Full-Time Software Engineering & Freelance Roles',
    },
  ];
  const [cmdIndex, setCmdIndex] = useState(0);

  // 5. Projects, Category Filter & Subscreen Modal State
  const categories = ['All', 'Full-Stack', 'Mobile', 'Utilities'];
  const [activeTab, setActiveTab] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeShotIndex, setActiveShotIndex] = useState(0);
  const [brokenShots] = useState({});

  const projects = [
    {
      id: 1,
      number: '01',
      title: 'ATTENDLY — Employee Management System',
      category: 'Mobile',
      type: 'Featured System • 09/2026 – 11/2026',
      tags: ['React Native (Expo)', 'Node.js', 'Express', 'MongoDB Atlas', 'AWS S3', 'Cloudflare R2'],
      desc: 'Full-stack web and React Native (Expo) mobile application automating daily check-ins, leave approvals, and admin tracking for 500+ employees. Engineered modular REST APIs with role-based auth, integrated Amazon S3 presigned URLs (ap-south-1) to offload document uploads, and configured Google Play Store .aab release readiness.',
      highlights: [
        'Daily employee check-in/check-out & leave approval workflows for 500+ staff',
        'Role-based access control & RESTful APIs built with Node.js, Express, and MongoDB',
        'Amazon S3 (ap-south-1) presigned URLs for direct, cost-efficient document uploads',
        'Android .aab build workflow prepared for Google Play Store release',
      ],
      liveUrl: 'https://github.com/Siddhardhaa',
      liveLabel: 'Project Overview ↗',
      link: 'https://github.com/Siddhardhaa',
    },
    {
      id: 2,
      number: '02',
      title: 'MERN BLOG PLATFORM',
      category: 'Full-Stack',
      type: 'Personal Major Project • 03/2025',
      tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Redux Toolkit', 'Cloudinary', 'JWT'],
      desc: 'Full-stack blogging platform featuring CRUD functionality, JWT authentication, protected routes, and centralized state management with Redux Toolkit. Deployed frontend on Vercel and backend on Render.',
      highlights: [
        'Full post creation, editing, reading, and deletion (CRUD) workflows',
        'JWT authentication with protected routes and session state via Redux Toolkit',
        'Media uploads handled via Cloudinary and deployed across Vercel & Render',
      ],
      liveUrl: 'https://blog-site-mern-frontend-ir14btwtg-siddhardhaas-projects.vercel.app/',
      liveLabel: 'Live Deployment ↗',
      link: 'https://github.com/Siddhardhaa',
    },
    {
      id: 3,
      number: '03',
      title: 'JOB FINDING APP',
      category: 'Full-Stack',
      type: 'College Project • 03/2024 – 05/2024',
      tags: ['React', 'Node.js', 'Express', 'MongoDB', 'REST API'],
      desc: 'REST API-powered job board supporting authenticated job seekers and employers. Job seekers can verify eligibility and apply for openings, while employers can create and remove listings. Deployed on Vercel and Render.',
      highlights: [
        'Authenticated user roles separating job seekers and job posters',
        'Eligibility checks and application submission for open positions',
        'Employer job posting creation and listing management via REST APIs',
      ],
      liveUrl: 'https://kbn-job-find-app-frontend-git-main-siddhardhaas-projects.vercel.app/',
      liveLabel: 'Live Deployment ↗',
      link: 'https://github.com/Siddhardhaa',
    },
  ];

  const filteredProjects =
    activeTab === 'All'
      ? projects
      : projects.filter((project) => project.category === activeTab);

  const openProjectSubscreen = (project) => {
    setSelectedProject(project);
    setActiveShotIndex(0);
  };

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  // 6. Skills Grouped
  const skillGroups = [
    {
      label: 'Languages',
      items: ['Java (DSA)', 'C', 'SQL', 'JavaScript'],
    },
    {
      label: 'Web & Mobile',
      items: ['React', 'Node.js', 'ExpressJS', 'React Native (Expo)', 'HTML', 'CSS'],
    },
    {
      label: 'Databases & Cloud',
      items: ['MongoDB', 'MySQL', 'AWS S3', 'Cloudinary', 'Cloudflare R2'],
    },
    {
      label: 'Tools & Deployment',
      items: ['Redux Toolkit', 'Git', 'Vercel', 'Netlify', 'Render'],
    },
  ];

  // 7. Contact & Copy State
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText('iamsiddhardha1@gmail.com').catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const cardSurface = isDark
    ? 'card-bounce bg-slate-900/55 border-white/[0.08] hover:border-teal-400/40 shadow-lg shadow-black/25 hover:shadow-xl hover:shadow-teal-500/10'
    : 'card-bounce bg-white/80 border-slate-200/90 hover:border-teal-500/55 shadow-md shadow-slate-200/70 hover:shadow-xl hover:shadow-cyan-500/15';

  const innerSurface = isDark
    ? 'bg-slate-950/55 border-white/[0.06]'
    : 'bg-slate-50/90 border-slate-200/80';

  const headingText = isDark ? 'text-slate-50 tracking-tight' : 'text-slate-900 tracking-tight';
  const bodyText = isDark ? 'text-slate-400' : 'text-slate-600';
  const subtleText = isDark ? 'text-slate-300' : 'text-slate-700';

  const currentShots = selectedProject?.screenshots || [];
  const activeShot = currentShots[activeShotIndex] || currentShots[0];
  const activeShotKey = activeShot ? `${selectedProject.id}-${activeShotIndex}` : '';
  const isActiveShotBroken = Boolean(brokenShots[activeShotKey]);

  return (
    <div
      className={`relative min-h-screen selection:bg-teal-400 selection:text-slate-950 overflow-x-hidden pb-24 sm:pb-16 transition-colors duration-300 ${
        isDark ? 'text-slate-200' : 'text-slate-800'
      }`}
    >
      {/* Vibrant Mouse-Moving Glow Background */}
      <div
        className={`pointer-events-none fixed inset-0 z-0 overflow-hidden transition-colors duration-300 ${
          isDark ? 'bg-[#070a12]' : 'bg-[#f3f7fc]'
        }`}
      >
        <div
          className="hidden md:block absolute rounded-full blur-[110px] transition-opacity duration-300 ease-out"
          style={{
            transform: `translate3d(${mousePos.x - 260}px, ${mousePos.y - 260}px, 0)`,
            width: '520px',
            height: '520px',
            background: isDark
              ? 'radial-gradient(circle, rgba(45, 212, 191, 0.36) 0%, rgba(129, 140, 248, 0.24) 42%, rgba(236, 72, 153, 0.10) 68%, transparent 80%)'
              : 'radial-gradient(circle, rgba(6, 182, 212, 0.42) 0%, rgba(139, 92, 246, 0.26) 44%, rgba(244, 114, 182, 0.16) 68%, transparent 82%)',
            opacity: isHovered ? 1 : 0,
            willChange: 'transform',
          }}
        />

        <div
          className="hidden md:block absolute rounded-full blur-[135px] transition-transform duration-500 ease-out"
          style={{
            transform: `translate3d(${mousePos.x - 165}px, ${mousePos.y - 165}px, 0)`,
            width: '330px',
            height: '330px',
            background: isDark
              ? 'radial-gradient(circle, rgba(56, 189, 248, 0.26) 0%, rgba(168, 85, 247, 0.16) 55%, transparent 78%)'
              : 'radial-gradient(circle, rgba(20, 184, 166, 0.32) 0%, rgba(59, 130, 246, 0.22) 55%, transparent 80%)',
            opacity: isHovered ? 0.95 : 0,
            willChange: 'transform',
          }}
        />

        <div
          className={`absolute -top-44 -left-44 w-[520px] h-[520px] rounded-full blur-[145px] ${
            isDark ? 'bg-teal-500/[0.08]' : 'bg-cyan-400/[0.18]'
          }`}
        />
        <div
          className={`absolute bottom-0 right-0 w-[520px] h-[520px] rounded-full blur-[145px] ${
            isDark ? 'bg-indigo-500/[0.08]' : 'bg-violet-400/[0.16]'
          }`}
        />

        <div
          className={`absolute inset-0 ${isDark ? 'opacity-[0.035]' : 'opacity-[0.07]'}`}
          style={{
            backgroundImage: isDark
              ? 'radial-gradient(#ffffff 1px, transparent 1px)'
              : 'radial-gradient(#0f172a 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-4 sm:pt-6">
        {/* Top Navbar */}
        <header
          className={`flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3.5 md:gap-4 py-3.5 sm:py-4 px-4 sm:px-6 rounded-2xl backdrop-blur-xl border mb-6 sm:mb-8 transition-colors duration-300 ${
            isDark
              ? 'bg-slate-900/55 border-white/[0.08]'
              : 'bg-white/85 border-slate-200/90 shadow-sm shadow-slate-200/60'
          }`}
        >
          <div className="flex items-center justify-between md:justify-start gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl p-[2px] bg-gradient-to-tr from-amber-600 via-yellow-300 to-amber-500 shrink-0">
                <div
                  className={`w-full h-full rounded-[10px] flex items-center justify-center overflow-hidden ${
                    isDark ? 'bg-slate-950' : 'bg-white'
                  }`}
                >
                  {!imgError ? (
                    <img
                      src="/profile.jpg"
                      alt="Siddhardha Bathula"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <span className="text-xs font-extrabold text-slate-950 bg-gradient-to-tr from-amber-600 via-yellow-300 to-amber-500 w-full h-full flex items-center justify-center">
                      SB
                    </span>
                  )}
                </div>
              </div>
              <div className="min-w-0">
                <h1 className={`font-bold text-sm sm:text-[15px] leading-snug truncate ${headingText}`}>
                  SIDDHARDHA BATHULA
                </h1>
                <p
                  className={`text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase truncate ${
                    isDark ? 'text-teal-400' : 'text-teal-600'
                  }`}
                >
                  Software Engineer &amp; Full-Stack Developer
                </p>
              </div>
            </div>

            {/* Mobile-only Theme Toggle in Header Top Row */}
            <button
              type="button"
              onClick={() => setIsDark((prev) => !prev)}
              className={`md:hidden shrink-0 px-3 py-1.5 rounded-xl border text-[11px] font-semibold transition-all duration-200 cursor-pointer ${
                isDark
                  ? 'bg-slate-800/80 hover:bg-slate-800 text-amber-300 border-white/10'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300/80'
              }`}
            >
              {isDark ? 'Day' : 'Night'}
            </button>
          </div>

          <nav
            className={`hidden md:flex flex-wrap items-center gap-6 text-[13px] font-medium ${bodyText}`}
          >
            <a href="#projects" className="hover:text-teal-400 transition-colors">
              Projects
            </a>
            <a href="#experience" className="hover:text-teal-400 transition-colors">
              Experience
            </a>
            <a href="#skills" className="hover:text-teal-400 transition-colors">
              Skills
            </a>
            <a href="#contact" className="hover:text-teal-400 transition-colors">
              Contact
            </a>
          </nav>

          {/* Mobile Quick Jump Links */}
          <nav
            aria-label="Mobile sections"
            className={`grid grid-cols-4 gap-1.5 md:hidden text-center text-[11px] font-semibold ${bodyText}`}
          >
            <a
              href="#projects"
              className={`py-2 px-2 rounded-xl border transition-colors ${innerSurface} hover:text-teal-400`}
            >
              Projects
            </a>
            <a
              href="#experience"
              className={`py-2 px-2 rounded-xl border transition-colors ${innerSurface} hover:text-teal-400`}
            >
              Experience
            </a>
            <a
              href="#skills"
              className={`py-2 px-2 rounded-xl border transition-colors ${innerSurface} hover:text-teal-400`}
            >
              Skills
            </a>
            <a
              href="#contact"
              className={`py-2 px-2 rounded-xl border transition-colors ${innerSurface} hover:text-teal-400`}
            >
              Contact
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-2.5 text-xs font-medium">
            <span
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[11px] font-medium ${
                isDark
                  ? 'bg-teal-500/10 text-teal-300 border-teal-500/25'
                  : 'bg-teal-50 text-teal-700 border-teal-200'
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-teal-400 animate-pulse" />
              Open to Opportunities
            </span>

            <button
              type="button"
              onClick={() => setIsDark((prev) => !prev)}
              className={`px-3 py-1.5 rounded-xl border text-[11px] font-semibold transition-all duration-200 cursor-pointer ${
                isDark
                  ? 'bg-slate-800/80 hover:bg-slate-800 text-amber-300 border-white/10'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300/80'
              }`}
            >
              {isDark ? 'Day Mode' : 'Night Mode'}
            </button>

            <a
              href="#contact"
              className={`transition-all duration-300 px-4 py-1.5 rounded-xl text-[11px] font-semibold ${
                isDark
                  ? 'bg-white text-slate-950 hover:bg-teal-400'
                  : 'bg-slate-900 text-white hover:bg-teal-600'
              }`}
            >
              Get in Touch
            </a>
          </div>
        </header>

        <div className="space-y-5 sm:space-y-6">
          {/* Hero Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
            {/* Hero Intro Card */}
            <div
              className={`lg:col-span-8 flex flex-col justify-between p-5 sm:p-8 rounded-3xl backdrop-blur-xl border transition-colors duration-300 ${cardSurface}`}
            >
              <div className="space-y-3.5 sm:space-y-4">
                <div
                  className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[11px] font-semibold tracking-wide uppercase ${
                    isDark
                      ? 'bg-indigo-500/10 text-indigo-300 border-indigo-500/25'
                      : 'bg-indigo-50 text-indigo-700 border-indigo-200'
                  }`}
                >
                  Hello, I&apos;m Siddhardha Bathula
                </div>
                <h2
                  className={`text-2xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.16] ${headingText}`}
                >
                  Building Impactful{' '}
                  <span
                    className={`bg-clip-text text-transparent bg-gradient-to-r ${
                      isDark
                        ? 'from-teal-300 via-cyan-300 to-indigo-400'
                        : 'from-teal-600 via-cyan-600 to-indigo-600'
                    }`}
                  >
                    Full-Stack Applications
                  </span>{' '}
                  &amp; Software Solutions
                </h2>
                <p className={`text-[13px] sm:text-[14px] max-w-2xl leading-relaxed ${bodyText}`}>
                  MCA graduate specializing in Computer Science with hands-on experience in Java DSA, C, SQL, MERN stack, React Native (Expo), and Windows system administration. Focused on building reliable, scalable web and mobile applications.
                </p>
              </div>

              <div className="mt-6 sm:mt-7 space-y-4">
                <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3">
                  <a
                    href="#projects"
                    className="col-span-2 sm:col-span-auto flex items-center justify-center gap-2 bg-teal-500 hover:bg-teal-400 text-slate-950 font-semibold px-4 py-2.5 rounded-xl text-xs transition-all duration-200"
                  >
                    View Selected Projects ↓
                  </a>
                  <a
                    href="/SIDDHARDHA_BATHULA_FlowCV_Resume_2026-12-14.pdf"
                    download
                    className={`col-span-2 sm:col-span-auto flex items-center justify-center gap-2 font-semibold px-4 py-2.5 rounded-xl text-xs transition-all duration-200 border ${
                      isDark
                        ? 'bg-indigo-500/15 hover:bg-indigo-500/25 text-indigo-200 border-indigo-400/30'
                        : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border-indigo-200'
                    }`}
                  >
                    Download Resume ↓
                  </a>
                  <a
                    href="https://github.com/Siddhardhaa"
                    target="_blank"
                    rel="noreferrer"
                    className={`flex items-center justify-center gap-2 font-medium px-4 py-2.5 rounded-xl text-xs transition-all duration-200 border ${
                      isDark
                        ? 'bg-white/[0.04] hover:bg-white/[0.08] text-white border-white/10'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-900 border-slate-200'
                    }`}
                  >
                    GitHub ↗
                  </a>
                  <a
                    href="https://www.linkedin.com/in/siddhardha-bathula-039842160/"
                    target="_blank"
                    rel="noreferrer"
                    className={`flex items-center justify-center gap-2 font-medium px-4 py-2.5 rounded-xl text-xs transition-all duration-200 border ${
                      isDark
                        ? 'bg-white/[0.04] hover:bg-white/[0.08] text-white border-white/10'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-900 border-slate-200'
                    }`}
                  >
                    LinkedIn ↗
                  </a>
                </div>

                {/* Interactive Terminal Bar */}
                <button
                  type="button"
                  onClick={() => setCmdIndex((prev) => (prev + 1) % terminalCommands.length)}
                  title="Click to cycle terminal command"
                  className={`w-full text-left p-3 sm:p-3.5 rounded-xl border font-mono text-[11px] sm:text-xs flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2 transition-all cursor-pointer ${
                    isDark
                      ? 'bg-slate-950/80 hover:bg-slate-950 border-white/10 hover:border-teal-400/35'
                      : 'bg-slate-900 hover:bg-slate-950 border-slate-800 text-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2 text-teal-300 shrink-0">
                    <span className="text-slate-500">$</span>
                    <span>{terminalCommands[cmdIndex].cmd}</span>
                  </div>
                  <span className="text-slate-400 sm:ml-auto break-words sm:truncate">
                    &quot;{terminalCommands[cmdIndex].output}&quot;
                  </span>
                </button>
              </div>
            </div>

            {/* Profile Card */}
            <div
              className={`lg:col-span-4 p-5 sm:p-6 rounded-3xl backdrop-blur-xl border transition-colors duration-300 flex flex-col items-center justify-center text-center relative overflow-hidden ${cardSurface}`}
            >
              <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full p-[3px] bg-gradient-to-tr from-amber-600 via-yellow-300 to-amber-500 shadow-lg shadow-amber-500/20">
                <div
                  className={`w-full h-full rounded-full flex items-center justify-center overflow-hidden ${
                    isDark ? 'bg-slate-950' : 'bg-white'
                  }`}
                >
                  {!imgError ? (
                    <img
                      src="/profile.jpg"
                      alt="Siddhardha Bathula"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <span
                      className={`text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r ${
                        isDark ? 'from-amber-300 to-yellow-200' : 'from-amber-600 to-yellow-500'
                      }`}
                    >
                      SB
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-4 space-y-1">
                <h3 className={`text-base sm:text-lg font-bold ${headingText}`}>
                  Siddhardha Bathula
                </h3>
                <p className={`text-xs font-semibold ${isDark ? 'text-teal-400' : 'text-teal-600'}`}>
                  MCA — Computer Science
                </p>
                <p className={`text-[11px] ${bodyText}`}>
                  Mangalagiri, Guntur Dst / Vijayawada, India
                </p>
              </div>
            </div>
          </div>

          {/* Lower Bento Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
            {/* Projects Column */}
            <div
              id="projects"
              className={`lg:col-span-7 p-5 sm:p-6 rounded-3xl backdrop-blur-xl border transition-colors duration-300 space-y-5 sm:space-y-6 ${cardSurface}`}
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4">
                <div>
                  <h3 className={`text-sm sm:text-base font-bold uppercase tracking-wide ${headingText}`}>
                    Featured Projects
                  </h3>
                  <p className={`text-xs mt-0.5 ${bodyText}`}>
                    Tap any project to open details &amp; live links
                  </p>
                </div>
                <div
                  className={`w-full sm:w-auto grid grid-cols-4 sm:flex sm:flex-wrap gap-1 p-1 rounded-xl border ${
                    isDark
                      ? 'bg-slate-950/75 border-white/10'
                      : 'bg-slate-100 border-slate-200'
                  }`}
                >
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setActiveTab(cat)}
                      className={`px-2.5 sm:px-3 py-1.5 sm:py-1 rounded-lg text-[11px] sm:text-xs font-medium transition-all duration-200 cursor-pointer text-center ${
                        activeTab === cat
                          ? 'bg-teal-500 text-slate-950 font-semibold'
                          : isDark
                          ? 'text-slate-400 hover:text-white'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                {filteredProjects.map((project) => (
                  <div
                    key={project.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => openProjectSubscreen(project)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openProjectSubscreen(project);
                      }
                    }}
                    className={`p-4 sm:p-5 rounded-2xl border transition-all duration-200 hover:-translate-y-0.5 space-y-2.5 group cursor-pointer ${
                      isDark
                        ? 'bg-slate-950/55 border-white/[0.06] hover:border-teal-400/35'
                        : 'bg-slate-50/90 border-slate-200/80 hover:border-teal-500/50'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5 sm:gap-3">
                      <div className="min-w-0">
                        <span
                          className={`text-[10px] font-semibold tracking-wider uppercase block ${
                            isDark ? 'text-teal-400' : 'text-teal-600'
                          }`}
                        >
                          {project.number} / {project.type}
                        </span>
                        <h4
                          className={`text-sm sm:text-[15px] font-bold transition-colors mt-0.5 ${
                            isDark
                              ? 'text-white group-hover:text-teal-300'
                              : 'text-slate-900 group-hover:text-teal-700'
                          }`}
                        >
                          {project.title}
                        </h4>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span
                          className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-lg border transition-colors ${
                            isDark
                              ? 'text-teal-300 bg-teal-500/10 border-teal-500/25'
                              : 'text-teal-700 bg-teal-50 border-teal-200'
                          }`}
                        >
                          Details →
                        </span>
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className={`inline-flex items-center gap-1 text-[11px] sm:text-xs px-2.5 py-1 rounded-lg border transition-colors ${
                            isDark
                              ? 'text-slate-400 hover:text-teal-300 bg-white/[0.04] border-white/10'
                              : 'text-slate-600 hover:text-teal-700 bg-white border-slate-200'
                          }`}
                        >
                          GitHub ↗
                        </a>
                      </div>
                    </div>
                    <p className={`text-xs sm:text-[13px] leading-relaxed ${bodyText}`}>{project.desc}</p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`px-2 py-0.5 sm:px-2.5 rounded-md text-[10px] sm:text-[11px] font-medium border ${
                            isDark
                              ? 'bg-white/[0.04] text-slate-300 border-white/[0.06]'
                              : 'bg-white text-slate-700 border-slate-200/80'
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Experience, Education, Skills & Contact */}
            <div className="lg:col-span-5 space-y-5 sm:space-y-6">
              {/* Experience & Education Card */}
              <div
                id="experience"
                className={`p-5 sm:p-6 rounded-3xl backdrop-blur-xl border transition-colors duration-300 space-y-5 ${cardSurface}`}
              >
                {/* Professional Experience */}
                <div className="space-y-2.5">
                  <div
                    className={`text-[11px] font-bold uppercase tracking-wider ${
                      isDark ? 'text-teal-300' : 'text-teal-700'
                    }`}
                  >
                    Professional Experience
                  </div>

                  <div className="space-y-3">
                    <div className={`p-3.5 sm:p-4 rounded-2xl border space-y-2 ${innerSurface}`}>
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1.5 sm:gap-3">
                        <div className="min-w-0">
                          <h4 className={`text-xs sm:text-sm font-bold leading-snug ${headingText}`}>
                            Full-Stack &amp; Mobile Developer (Freelance)
                          </h4>
                          <p className="text-[11px] text-slate-500 mt-0.5">
                            Independent / Client Projects • Vijayawada
                          </p>
                        </div>
                        <span
                          className={`text-[10px] sm:text-[11px] font-medium px-2 py-0.5 rounded-md border self-start shrink-0 whitespace-nowrap ${
                            isDark
                              ? 'text-teal-300 bg-teal-500/10 border-teal-500/20'
                              : 'text-teal-700 bg-teal-50 border-teal-200'
                          }`}
                        >
                          01/2026 – Present
                        </span>
                      </div>
                      <ul className={`text-xs space-y-1 list-disc list-inside leading-relaxed ${bodyText}`}>
                        <li>Built React, React Native (Expo), Node.js, and MongoDB applications</li>
                        <li>Implemented REST APIs, role-based access, and S3 presigned uploads</li>
                        <li>Deployed web and mobile builds across Vercel, Render, and Play Store</li>
                      </ul>
                    </div>

                    <div className={`p-3.5 sm:p-4 rounded-2xl border space-y-2 ${innerSurface}`}>
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1.5 sm:gap-3">
                        <div className="min-w-0">
                          <h4 className={`text-xs sm:text-sm font-bold leading-snug ${headingText}`}>
                            System Administrator — Sinzer Solutions
                          </h4>
                          <p className="text-[11px] text-slate-500 mt-0.5">Vijayawada</p>
                        </div>
                        <span
                          className={`text-[10px] sm:text-[11px] font-medium px-2 py-0.5 rounded-md border self-start shrink-0 whitespace-nowrap ${
                            isDark
                              ? 'text-teal-300 bg-teal-500/10 border-teal-500/20'
                              : 'text-teal-700 bg-teal-50 border-teal-200'
                          }`}
                        >
                          01/2025 – 12/2025
                        </span>
                      </div>
                      <ul className={`text-xs space-y-1 list-disc list-inside leading-relaxed ${bodyText}`}>
                        <li>Operating System installation &amp; configuration</li>
                        <li>Hardware, software &amp; network connectivity troubleshooting</li>
                        <li>System maintenance, monitoring, driver setup &amp; root-cause analysis</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Education & Certification */}
                <div className="space-y-2.5">
                  <div
                    className={`text-[11px] font-bold uppercase tracking-wider ${
                      isDark ? 'text-indigo-300' : 'text-indigo-700'
                    }`}
                  >
                    Education &amp; Certification
                  </div>
                  <div className={`p-3.5 sm:p-4 rounded-2xl border space-y-3 text-xs ${innerSurface}`}>
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1 sm:gap-3">
                      <div className="min-w-0">
                        <p className={`font-semibold leading-snug ${headingText}`}>
                          Master of Computer Applications (MCA)
                        </p>
                        <p className="text-[11px] text-slate-500 mt-0.5">
                          DBMS, Operating Systems, Computer Networks
                        </p>
                      </div>
                      <span className={`${bodyText} text-[11px] shrink-0 whitespace-nowrap`}>
                        10/2022 – 06/2024
                      </span>
                    </div>

                    <div
                      className={`border-t pt-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-3 ${
                        isDark ? 'border-white/[0.06]' : 'border-slate-200/80'
                      }`}
                    >
                      <p className={`font-semibold leading-snug ${headingText}`}>
                        Bachelor of Computer Science
                      </p>
                      <span className={`${bodyText} text-[11px] shrink-0 whitespace-nowrap`}>
                        06/2019 – 05/2022
                      </span>
                    </div>

                    <div
                      className={`border-t pt-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-3 ${
                        isDark
                          ? 'border-white/[0.06] text-teal-300'
                          : 'border-slate-200/80 text-teal-700'
                      }`}
                    >
                      <span className="font-medium leading-snug">
                        Certificate: Programming in JAVA
                      </span>
                      <span className={`text-[11px] shrink-0 whitespace-nowrap ${bodyText}`}>
                        09/2026 – 11/2026
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Skills & Toolkit Card */}
              <div
                id="skills"
                className={`p-5 sm:p-6 rounded-3xl backdrop-blur-xl border transition-colors duration-300 space-y-4 ${cardSurface}`}
              >
                <h3 className={`text-xs font-bold uppercase tracking-wider ${headingText}`}>
                  Skills &amp; Toolkit
                </h3>
                <div className="space-y-3">
                  {skillGroups.map((group) => (
                    <div key={group.label} className="space-y-1.5">
                      <p className={`text-[11px] font-semibold uppercase tracking-wider ${bodyText}`}>
                        {group.label}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {group.items.map((item) => (
                          <span
                            key={item}
                            className={`px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-medium border transition-colors ${
                              isDark
                                ? 'bg-slate-950/60 text-slate-200 border-white/[0.06] hover:border-teal-400/35'
                                : 'bg-slate-50 text-slate-800 border-slate-200/80 hover:border-teal-500/50'
                            }`}
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact Card */}
              <div
                id="contact"
                className={`p-5 sm:p-6 rounded-3xl backdrop-blur-xl border transition-colors duration-300 space-y-4 ${cardSurface}`}
              >
                <div>
                  <h3 className={`text-xs font-bold uppercase tracking-wider ${headingText}`}>
                    Let&apos;s Collaborate
                  </h3>
                  <p className={`text-xs mt-1 ${bodyText}`}>
                    Reach out directly via email, phone, or WhatsApp for roles and project inquiries.
                  </p>
                </div>

                <div className={`space-y-2 text-xs ${subtleText}`}>
                  <div
                    className={`flex items-center justify-between gap-2 p-2.5 rounded-xl border ${innerSurface}`}
                  >
                    <a
                      href="mailto:iamsiddhardha1@gmail.com?subject=Portfolio%20Inquiry"
                      className="truncate hover:text-teal-400 transition-colors"
                    >
                      iamsiddhardha1@gmail.com
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className={`text-[11px] shrink-0 cursor-pointer font-semibold ${
                        isDark
                          ? 'text-teal-300 hover:text-teal-200'
                          : 'text-teal-700 hover:text-teal-600'
                      }`}
                    >
                      {copied ? 'Copied!' : 'Copy'}
                    </button>
                  </div>

                  <a
                    href="tel:+919666518444"
                    className={`flex items-center justify-between gap-2 p-2.5 rounded-xl border transition-colors hover:border-teal-400/40 ${innerSurface}`}
                  >
                    <span>+91 9666518444</span>
                    <span
                      className={`text-[11px] font-semibold ${
                        isDark ? 'text-teal-300' : 'text-teal-700'
                      }`}
                    >
                      Call ↗
                    </span>
                  </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  <a
                    href="mailto:iamsiddhardha1@gmail.com?subject=Portfolio%20Inquiry"
                    className="flex items-center justify-center gap-1.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-semibold py-2.5 px-3 rounded-xl text-xs transition-all"
                  >
                    Send Email ↗
                  </a>
                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=iamsiddhardha1@gmail.com&su=Portfolio%20Inquiry"
                    target="_blank"
                    rel="noreferrer"
                    className={`flex items-center justify-center gap-1.5 font-semibold py-2.5 px-3 rounded-xl text-xs border transition-all ${
                      isDark
                        ? 'bg-white/[0.04] hover:bg-white/[0.08] text-white border-white/10'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-900 border-slate-200'
                    }`}
                  >
                    Open in Gmail ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer
          className={`mt-8 sm:mt-10 pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left text-xs text-slate-500 ${
            isDark ? 'border-white/[0.06]' : 'border-slate-200'
          }`}
        >
          <p>© {new Date().getFullYear()} Siddhardha Bathula. Built with React &amp; Tailwind CSS.</p>
          <p>Mangalagiri / Vijayawada, Andhra Pradesh, India</p>
        </footer>
      </div>

      {/* Project Subscreen Modal (Details + Live Link + GitHub) */}
      {selectedProject && (
        <div
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-3 sm:p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl border p-5 sm:p-7 space-y-5 sm:space-y-6 my-auto transition-colors ${
              isDark
                ? 'bg-slate-900/95 border-white/15 text-slate-200 shadow-2xl shadow-black/50'
                : 'bg-white border-slate-200 text-slate-800 shadow-2xl shadow-slate-400/30'
            }`}
          >
            {/* Subscreen Header */}
            <div className="flex items-start justify-between gap-3 sm:gap-4">
              <div className="min-w-0">
                <span
                  className={`text-[10px] sm:text-[11px] font-bold uppercase tracking-wider block ${
                    isDark ? 'text-teal-400' : 'text-teal-600'
                  }`}
                >
                  {selectedProject.number} / {selectedProject.type}
                </span>
                <h3 className={`text-lg sm:text-xl font-extrabold mt-0.5 ${headingText}`}>
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className={`px-3 py-1.5 rounded-xl border text-xs font-semibold shrink-0 cursor-pointer transition-colors ${
                  isDark
                    ? 'bg-white/5 hover:bg-white/10 text-slate-200 border-white/10'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-200'
                }`}
              >
                Close ✕
              </button>
            </div>

            {/* Project Summary & Key Highlights */}
            <div className="space-y-3.5">
              <p className={`text-xs sm:text-[13px] leading-relaxed ${bodyText}`}>
                {selectedProject.desc}
              </p>

              <div className={`p-3.5 sm:p-4 rounded-2xl border space-y-2 ${innerSurface}`}>
                <p
                  className={`text-[11px] font-bold uppercase tracking-wider ${
                    isDark ? 'text-teal-300' : 'text-teal-700'
                  }`}
                >
                  Key Highlights
                </p>
                <ul className={`text-xs space-y-1.5 list-disc list-inside ${subtleText}`}>
                  {selectedProject.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`px-2.5 py-0.5 rounded-md text-[10px] sm:text-[11px] font-medium border ${
                      isDark
                        ? 'bg-white/[0.04] text-slate-300 border-white/10'
                        : 'bg-slate-100 text-slate-700 border-slate-200'
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Live Link & GitHub Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2.5 sm:gap-3 pt-2">
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-semibold px-4 py-2.5 rounded-xl text-xs transition-colors"
                >
                  {selectedProject.liveLabel || 'Open Live Link ↗'}
                </a>
              )}
              <a
                href={selectedProject.link}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center justify-center gap-1.5 font-semibold px-4 py-2.5 rounded-xl text-xs border transition-colors ${
                  isDark
                    ? 'bg-white/5 hover:bg-white/10 text-white border-white/15'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-900 border-slate-200'
                }`}
              >
                GitHub Repository ↗
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Floating WhatsApp Button (Fixed Bottom-Right) */}
      <a
        href="https://wa.me/919666518444?text=Hi%20Siddhardha%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect."
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp (+91 9666518444)"
        title="Chat on WhatsApp (+91 9666518444)"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 group flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-slate-950 font-semibold p-3.5 sm:px-4 sm:py-3.5 rounded-full shadow-lg shadow-emerald-500/30 hover:scale-105 active:scale-95 transition-all duration-200"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          className="w-6 h-6 fill-current shrink-0"
          aria-hidden="true"
        >
          <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.59 4.458 1.71 6.398L3.09 28.8l6.58-1.726a12.74 12.74 0 0 0 6.334 1.686h.006c7.058 0 12.796-5.74 12.796-12.8 0-3.42-1.332-6.636-3.75-9.054A12.715 12.715 0 0 0 16.004 3.2zm0 23.394h-.004a10.6 10.6 0 0 1-5.404-1.48l-.388-.23-3.904 1.024 1.042-3.806-.252-.402a10.575 10.575 0 0 1-1.622-5.64c0-5.858 4.766-10.624 10.628-10.624 2.838 0 5.506 1.106 7.512 3.114a10.556 10.556 0 0 1 3.11 7.514c0 5.86-4.768 10.63-10.622 10.63zm5.828-7.958c-.32-.16-1.89-.932-2.182-1.038-.292-.106-.506-.16-.718.16-.214.32-.824 1.038-1.01 1.252-.186.212-.372.24-.692.08-.32-.16-1.35-.498-2.572-1.588-.95-.848-1.592-1.894-1.778-2.214-.186-.32-.02-.492.14-.652.144-.142.32-.372.48-.558.16-.186.212-.32.32-.532.106-.214.052-.4-.026-.558-.08-.16-.718-1.732-.984-2.372-.26-.622-.524-.538-.718-.548l-.612-.01c-.214 0-.558.08-.85.4-.292.32-1.116 1.09-1.116 2.66s1.142 3.086 1.302 3.298c.16.214 2.248 3.432 5.446 4.812.76.328 1.354.524 1.818.672.764.242 1.46.208 2.01.126.614-.092 1.89-.772 2.156-1.518.266-.746.266-1.384.186-1.518-.08-.134-.292-.214-.612-.372z" />
        </svg>
        <span className="hidden sm:inline text-xs font-bold tracking-tight">
          WhatsApp
        </span>
      </a>
    </div>
  );
}