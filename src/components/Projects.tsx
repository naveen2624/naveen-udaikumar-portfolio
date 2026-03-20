"use client";
import React, { useState, useRef } from "react";
import { motion, useInView } from "motion/react";
import { Cover } from "./ui/cover";
import Image from "next/image";

const projects = [
  {
    id: 6,
    category: "E-commerce",
    title: "KayCandles Website",
    subtitle: "Online Store with Payments",
    duration: "2025",
    badge: "Live",
    badgeColor: "bg-green-500/20 text-green-400 border-green-500/30",
    accent: "from-pink-500 to-rose-500",
    description:
      "Built a complete e-commerce platform for KayCandles with secure payment integration, product management, and order tracking for a seamless shopping experience.",
    techStack: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Supabase",
      "Razorpay",
      "Vercel",
    ],
    highlights: [
      "Integrated secure online payments using Razorpay",
      "Dynamic product listing with categories and pricing",
      "Order management system with real-time tracking",
      "Responsive UI optimized for mobile and desktop",
      "Admin-friendly product and order handling",
    ],
    screenshots: [
      { src: "/projects/kaycandles/landingpage.png", caption: "Landing Page" },
    ],
    coverSrc: "/projects/kaycandles/landingpage.png",
    liveUrl: "https://kay-candles.vercel.app",
    githubUrl: "https://github.com/naveen2624/kay-candles",
  },
  {
    id: 1,
    category: "Research · IEEE Publication",
    title: "HyPerRouteNet–MoST",
    subtitle: "Urban Mobility Prediction System",
    duration: "Nov 2025 – Present",
    badge: "In Progress",
    badgeColor: "bg-green-500/20 text-green-400 border-green-500/30",
    accent: "from-blue-500 to-cyan-500",
    description:
      "Hypergraph-based spatio-temporal model predicting urban travel demand with 95% accuracy. Published at IEEE ICISS 2026.",
    techStack: [
      "Python",
      "MATLAB",
      "Hypergraph NN",
      "HRL",
      "Evolutionary Algorithms",
    ],
    highlights: [
      "95% OD travel demand prediction accuracy",
      "23% reduction in average travel time",
      "43% congestion reduction via MoST-ROUTE",
      "Accepted at IEEE ICISS 2026",
    ],
    screenshots: [
      { src: "/projects/hyperroutenet/map.png", caption: "Network Topology" },
      {
        src: "/projects/hyperroutenet/analyze.png",
        caption: "Route Visualization",
      },
      { src: "/projects/hyperroutenet/bestroute.png", caption: "Optimal Path" },
      { src: "/projects/hyperroutenet/report.png", caption: "Routing Table" },
    ],
    coverSrc: "/projects/hyperroutenet/HyperRouteNet-MOST.jpg",
  },
  {
    id: 2,
    category: "Industrial · Apollo Tyres",
    title: "Rubber Compound Predictor",
    subtitle: "ML-Powered R&D Tool",
    duration: "Feb 2025 – Jul 2025",
    badge: "Completed",
    badgeColor: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    accent: "from-orange-500 to-red-500",
    description:
      "Web-based ML system achieving 88% accuracy for rubber compound test prediction. Reduced manual data processing time by 50%.",
    techStack: [
      "Python",
      "FastAPI",
      "Next.js",
      "Random Forest",
      "Gradient Boosting",
      "Scikit-learn",
    ],
    highlights: [
      "88% ML prediction accuracy",
      "50% reduction in manual data processing",
      "30% faster material formulation cycles",
      "Self-learning pipeline with auto-retraining",
    ],
    screenshots: [
      {
        src: "/projects/rubbercompound/selection.png",
        caption: "Workflow Selection",
      },
      {
        src: "/projects/rubbercompound/compoundselection.png",
        caption: "Input Module",
      },
      {
        src: "/projects/rubbercompound/recipemodification.png",
        caption: "Recipe Optimization",
      },
      {
        src: "/projects/rubbercompound/result.png",
        caption: "Prediction Results",
      },
    ],
    coverSrc: "/projects/rubbercompound/apollo.png",
  },
  {
    id: 3,
    category: "Community Platform",
    title: "Campus Connect",
    subtitle: "Student Collaboration Hub",
    duration: "Jul 2024 – Oct 2024",
    badge: "Live",
    badgeColor: "bg-purple-500/20 text-purple-400 border-purple-500/30",
    accent: "from-purple-500 to-pink-500",
    description:
      "A student community platform bridging collaboration gaps — find hackathon teammates, share events, and connect with peers.",
    techStack: [
      "Next.js 14",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "NextAuth.js",
      "Tailwind CSS",
    ],
    highlights: [
      "Real-time messaging via WebSockets",
      "Skill-based partner matching",
      "OAuth via Google & GitHub",
      "Responsive PWA — works offline",
    ],
    screenshots: [],
    coverSrc: "",
    liveUrl: "https://campus-connect.vercel.app",
    githubUrl: "https://github.com/yourusername/campus-connect",
  },
  {
    id: 4,
    category: "EdTech",
    title: "IELTS Student Progress Tracker",
    subtitle: "Smart Learning Platform",
    duration: "Nov 2024 – Feb 2025",
    badge: "Completed",
    badgeColor: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    accent: "from-teal-500 to-green-500",
    description:
      "ML-powered student progress monitoring platform. Identifies weak areas, suggests curated resources, and enables adaptive learning.",
    techStack: [
      "React",
      "Python",
      "FastAPI",
      "scikit-learn",
      "MongoDB",
      "D3.js",
      "Docker",
    ],
    highlights: [
      "ML-based weak topic identification",
      "Personalized resource recommendations",
      "Teacher dashboard with heatmaps",
      "Gamification for engagement",
    ],
    screenshots: [
      { src: "/projects/ielts/landingpage.png", caption: "Landing Page" },
    ],
    coverSrc: "/projects/ielts/landingpage.png",
    liveUrl: "https://www.getfirstknowledgehub-ielts.com",
    githubUrl: "https://github.com/yourusername/edu-track",
  },
  {
    id: 5,
    category: "EdTech Platform",
    title: "GetFirstKnowledge Hub",
    subtitle: "Portfolio + Management Dashboard",
    duration: "2025",
    badge: "Completed",
    badgeColor: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    accent: "from-blue-500 to-indigo-500",
    description:
      "Developed a comprehensive platform combining a portfolio website with a student, staff, and classroom management dashboard for streamlined academic operations.",
    techStack: [
      "Next.js",
      "React",
      "Supabase",
      "Tailwind CSS",
      "Dashboard Systems",
      "Vercel",
    ],
    highlights: [
      "Built a modern portfolio website for institutional presence",
      "Implemented student and staff management system",
      "Designed classroom management with structured data handling",
      "Role-based access for admins, staff, and students",
      "End-to-end development from UI design to deployment",
    ],
    screenshots: [
      { src: "/projects/getfirstacademy/landing.png", caption: "Landing Page" },
    ],
    coverSrc: "/projects/getfirstacademy/landing.png",
    githubUrl: "https://github.com/naveen2624",
  },
];

export function Projects() {
  const [activeProject, setActiveProject] = useState<number | null>(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="Projects"
      className="py-24 bg-gray-50 dark:bg-neutral-950 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-blue-500 dark:text-blue-400 font-semibold text-sm tracking-widest uppercase mb-3 block">
            Portfolio
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white mb-4">
            <Cover>Featured Projects</Cover>
          </h2>
          <p className="text-gray-500 dark:text-neutral-500 text-lg max-w-2xl mx-auto">
            From research publications to industrial deployments — real
            problems, real solutions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <ProjectCard
                project={project}
                onClick={() => setActiveProject(project.id)}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {activeProject !== null && (
        <ProjectModal
          project={projects.find((p) => p.id === activeProject)!}
          onClose={() => setActiveProject(null)}
        />
      )}
    </section>
  );
}

function ProjectCard({
  project,
  onClick,
}: {
  project: (typeof projects)[0];
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="group w-full text-left rounded-3xl overflow-hidden border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10 hover:-translate-y-1"
    >
      {/* Cover Image */}
      <div className="relative h-44 overflow-hidden">
        <Image
          src={project.coverSrc}
          alt={project.title}
          height={420}
          width={420}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div
          className={`absolute inset-0 bg-gradient-to-br ${project.accent} opacity-30`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <span
          className={`absolute top-3 right-3 text-xs font-semibold px-3 py-1 rounded-full border backdrop-blur-sm ${project.badgeColor}`}
        >
          {project.badge}
        </span>
      </div>

      {/* Content */}
      <div className="p-5">
        <span className="text-xs text-blue-500 dark:text-blue-400 font-semibold uppercase tracking-wider">
          {project.category}
        </span>
        <h3 className="text-lg font-bold text-black dark:text-white mt-1 mb-1">
          {project.title}
        </h3>
        <p className="text-sm text-gray-500 dark:text-neutral-500 mb-3">
          {project.subtitle} · {project.duration}
        </p>
        <p className="text-sm text-gray-600 dark:text-neutral-400 line-clamp-2 mb-4">
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 4).map((t) => (
            <span
              key={t}
              className="text-xs px-2 py-1 rounded-lg bg-gray-100 dark:bg-neutral-800 text-gray-600 dark:text-neutral-400 font-medium"
            >
              {t}
            </span>
          ))}
          {project.techStack.length > 4 && (
            <span className="text-xs px-2 py-1 rounded-lg bg-gray-100 dark:bg-neutral-800 text-gray-400 dark:text-neutral-500 font-medium">
              +{project.techStack.length - 4}
            </span>
          )}
        </div>

        <div className="mt-4 flex items-center text-blue-500 dark:text-blue-400 text-sm font-semibold group-hover:gap-2 gap-1 transition-all duration-200">
          View Details{" "}
          <span className="group-hover:translate-x-1 transition-transform duration-200">
            →
          </span>
        </div>
      </div>
    </button>
  );
}

function ProjectModal({
  project,
  onClose,
}: {
  project: (typeof projects)[0];
  onClose: () => void;
}) {
  const [activeShot, setActiveShot] = useState(0);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="bg-white dark:bg-neutral-900 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-gray-200 dark:border-neutral-800 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative h-56 overflow-hidden rounded-t-3xl">
          <Image
            src={project.coverSrc}
            alt={project.title}
            height={420}
            width={420}
            className="w-full h-full object-cover"
          />
          <div
            className={`absolute inset-0 bg-gradient-to-br ${project.accent} opacity-40`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 bg-black/50 hover:bg-black/80 text-white rounded-full flex items-center justify-center transition-colors"
          >
            ✕
          </button>
          <div className="absolute bottom-4 left-6">
            <span className="text-xs text-blue-300 font-semibold uppercase tracking-wider">
              {project.category}
            </span>
            <h3 className="text-2xl font-black text-white">{project.title}</h3>
            <p className="text-sm text-white/70">
              {project.subtitle} · {project.duration}
            </p>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          <p className="text-gray-600 dark:text-neutral-300 leading-relaxed">
            {project.description}
          </p>

          {/* Screenshots */}
          {project.screenshots.length > 0 && (
            <div>
              <h4 className="text-xs font-bold text-gray-400 dark:text-neutral-500 uppercase tracking-widest mb-3">
                Screenshots
              </h4>
              <div className="rounded-2xl overflow-hidden border border-gray-200 dark:border-neutral-700 mb-2 aspect-video bg-neutral-100 dark:bg-neutral-800">
                <Image
                  src={project.screenshots[activeShot].src}
                  alt={project.screenshots[activeShot].caption}
                  height={420}
                  width={420}
                  className="w-full h-full object-cover"
                />
              </div>
              {project.screenshots.length > 1 && (
                <div className="flex gap-2">
                  {project.screenshots.map((s, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveShot(i)}
                      className={`flex-1 h-14 rounded-xl overflow-hidden border-2 transition-all ${i === activeShot ? "border-blue-500" : "border-transparent opacity-60"}`}
                    >
                      <Image
                        src={s.src}
                        alt={s.caption}
                        height={420}
                        width={420}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Highlights */}
          <div>
            <h4 className="text-xs font-bold text-gray-400 dark:text-neutral-500 uppercase tracking-widest mb-3">
              Key Highlights
            </h4>
            <div className="grid sm:grid-cols-2 gap-2">
              {project.highlights.map((h, i) => (
                <div
                  key={i}
                  className="flex items-start gap-2 text-sm text-gray-600 dark:text-neutral-300"
                >
                  <span className="text-green-500 font-bold mt-0.5">✓</span> {h}
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div>
            <h4 className="text-xs font-bold text-gray-400 dark:text-neutral-500 uppercase tracking-widest mb-3">
              Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((t) => (
                <span
                  key={t}
                  className="text-sm px-3 py-1.5 rounded-xl bg-gray-100 dark:bg-neutral-800 text-gray-700 dark:text-neutral-300 font-medium border border-gray-200 dark:border-neutral-700"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Links */}
          {(project.liveUrl || project.githubUrl) && (
            <div className="flex gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors"
                >
                  🌐 Live Demo
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 bg-neutral-800 hover:bg-neutral-700 text-white text-sm font-semibold rounded-xl transition-colors"
                >
                  🐙 GitHub
                </a>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
