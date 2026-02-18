"use client";
import React, { useState } from "react";
import { Carousel, Card } from "@/components/ui/apple-cards-carousel";
import { Cover } from "./ui/cover";

export function Projects() {
  const cards = data.map((card, index) => (
    <Card key={card.src} card={card} index={index} />
  ));

  return (
    <div className="w-full h-full py-20">
      <h2 className="flex items-center justify-center max-w-7xl pl-4 mx-auto text-xl md:text-5xl font-bold text-neutral-800 dark:text-neutral-200 font-sans">
        <Cover>Projects</Cover>
      </h2>
      <Carousel items={cards} />
    </div>
  );
}

/* ─── Reusable detail card ─── */
function ProjectDetail({
  title,
  category,
  duration,
  description,
  techStack,
  highlights,
  screenshots,
  liveUrl,
  githubUrl,
}: {
  title: string;
  category: string;
  duration: string;
  description: string;
  techStack: string[];
  highlights: string[];
  screenshots: { src: string; caption: string }[];
  liveUrl?: string;
  githubUrl?: string;
}) {
  const [activeScreenshot, setActiveScreenshot] = useState(0);

  return (
    <div className="bg-[#F5F5F7] dark:bg-neutral-800 p-6 md:p-10 rounded-3xl mb-4 font-sans">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-6">
        <div>
          <span className="inline-block bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
            {category}
          </span>
          <h3 className="text-2xl md:text-3xl font-bold text-neutral-800 dark:text-neutral-100">
            {title}
          </h3>
        </div>

        {/* Duration badge */}
        <div className="flex items-center gap-2 bg-white dark:bg-neutral-700 border border-neutral-200 dark:border-neutral-600 rounded-2xl px-4 py-2 w-fit">
          <span className="text-lg">📅</span>
          <div>
            <p className="text-[10px] text-neutral-400 dark:text-neutral-500 uppercase tracking-wide font-semibold">
              Duration
            </p>
            <p className="text-sm font-bold text-neutral-700 dark:text-neutral-200">
              {duration}
            </p>
          </div>
        </div>
      </div>

      {/* Description */}
      <p className="text-neutral-600 dark:text-neutral-300 text-base md:text-lg leading-relaxed mb-8">
        {description}
      </p>

      {/* Screenshots */}
      {screenshots.length > 0 && (
        <div className="mb-8">
          <h4 className="text-sm font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-widest mb-3">
            Screenshots
          </h4>
          {/* Main screenshot */}
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-600 shadow-lg mb-3 bg-neutral-100 dark:bg-neutral-700">
            <img
              src={screenshots[activeScreenshot].src}
              alt={screenshots[activeScreenshot].caption}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent px-4 py-3">
              <p className="text-white text-sm font-medium">
                {screenshots[activeScreenshot].caption}
              </p>
            </div>
          </div>
          {/* Thumbnail strip */}
          {screenshots.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-1">
              {screenshots.map((ss, i) => (
                <button
                  key={i}
                  onClick={() => setActiveScreenshot(i)}
                  className={`flex-shrink-0 w-20 h-14 rounded-xl overflow-hidden border-2 transition-all duration-200 ${
                    i === activeScreenshot
                      ? "border-blue-500 scale-105 shadow-md"
                      : "border-transparent opacity-60 hover:opacity-90"
                  }`}
                >
                  <img
                    src={ss.src}
                    alt={ss.caption}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tech Stack */}
      <div className="mb-6">
        <h4 className="text-sm font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-widest mb-3">
          Tech Stack
        </h4>
        <div className="flex flex-wrap gap-2">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="bg-white dark:bg-neutral-700 border border-neutral-200 dark:border-neutral-600 text-neutral-700 dark:text-neutral-300 text-xs font-semibold px-3 py-1.5 rounded-xl shadow-sm"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Key Highlights */}
      <div className="mb-6">
        <h4 className="text-sm font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-widest mb-3">
          Key Highlights
        </h4>
        <ul className="space-y-2">
          {highlights.map((item, i) => (
            <li
              key={i}
              className="flex items-start gap-2 text-neutral-600 dark:text-neutral-300 text-sm md:text-base"
            >
              <span className="mt-1 text-green-500 font-bold">✓</span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* CTA buttons */}
      {(liveUrl || githubUrl) && (
        <div className="flex gap-3 flex-wrap mt-6">
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors"
            >
              🌐 Live Demo
            </a>
          )}
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-neutral-800 hover:bg-neutral-900 dark:bg-neutral-600 dark:hover:bg-neutral-500 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors"
            >
              🐙 GitHub
            </a>
          )}
        </div>
      )}
    </div>
  );
}

/* ─── Project Data ─── */
const data = [
  {
    category: "Research Project",
    title: "HyPerRouteNet-MoST(Urban Mobility Prediction System)",
    src: "/projects/hyperroutenet/HyperRouteNet-MOST.jpg",
    content: (
      <ProjectDetail
        title="HyPerRouteNet–MoST(Urban Mobility Prediction System)"
        category="Research Project"
        duration="Nov 2025– Current (In Progress)"
        description="Developed an advanced spatio-temporal urban mobility prediction and optimization system using a hypergraph-based modeling approach to forecast origin-destination travel demand with 95% accuracy.
Designed MoST-ROUTE, a multi-objective route optimization framework leveraging Hierarchical Reinforcement Learning and Evolutionary Algorithms to dynamically optimize city traffic flow.
Built a scalable smart-city mobility architecture integrating heterogeneous urban datasets (traffic sensors, public transport feeds, ride-hailing data, pedestrian flow, and synthetic disruption simulations) to enable real-time decision-making and congestion reduction."
        techStack={[
          "Python",
          "MatLab",
          "Hypergraph Neural Network",
          "Hierarchical Reinforcement Learning (HRL)",
        ]}
        highlights={[
          "Achieved 95% prediction accuracy in origin-destination urban travel demand modeling.",
          "Outperformed traditional statistical models and standard GNN architectures.",
          "Designed a Hierarchical Reinforcement Learning framework for scalable city-wide traffic optimization.",
          "Integrated multi-modal urban datasets to build a unified smart mobility platform.",
          "Designed the architecture to scale across large metropolitan transportation networks.",
        ]}
        screenshots={[
          {
            src: "/projects/hyperroutenet/map.png",
            caption: "Initial Network Topology – Graph Representation",
          },
          {
            src: "/projects/hyperroutenet/analyze.png",
            caption: "Route Propagation and Multi-Path Visualization",
          },
          {
            src: "/projects/hyperroutenet/bestroute.png",
            caption: "Computed Shortest Path from Source to Destination",
          },
          {
            src: "/projects/hyperroutenet/report.png",
            caption: "Routing Table Simulation – Distributed Node State View",
          },
        ]}
        // githubUrl="https://github.com/yourusername/todo-app"
      />
    ),
  },
  {
    category: "Industrial Project - Apollo Tyres",
    title: "Rubber Compound Test Result Prediction using Machine Learning",
    src: "/projects/rubbercompound/apollo.png",
    content: (
      <ProjectDetail
        title="Rubber Compound Test Result Prediction using Machine Learning"
        category="Industrial Project - Apollo Tyres"
        duration="Feb 2025 – Jul 2025 (5 months)"
        description="Developed a web-based machine learning system to predict rubber compound test results based on raw material compositions with an accuracy of 88%.
The system enables R&D teams to make data-driven decisions by forecasting mechanical and physical test properties before physical lab testing. It automates model selection, retraining, and evaluation using performance metrics such as R², MAE, and MSE, significantly reducing manual data processing and formulation development time.
Implemented a self-learning pipeline that retrains models with newly uploaded data to continuously improve prediction reliability and optimize compound development cycles."
        techStack={[
          "Python",
          "FastAPI / Flask",
          "Next.js",
          "Random Forest Regressor",
          "Gradient Boosting",
          "Linear Regression",
          "Numpy / Pandas",
        ]}
        highlights={[
          "Real-time stock updates with WebSocket integration",
          "Role-based access: Admin, Manager, and Staff roles",
          "Low-stock alerts via email notification system",
          "Interactive dashboard with charts for stock trends",
          "Barcode scanner integration for quick item lookup",
          "Export reports to PDF and CSV",
        ]}
        screenshots={[
          {
            src: "/projects/rubbercompound/selection.png",
            caption:
              "AI-Based Compound Prediction – Workflow Selection Interface",
          },
          {
            src: "/projects/rubbercompound/compoundselection.png",
            caption: "New Compound Formulation Input Module",
          },
          {
            src: "/projects/rubbercompound/recipemodification.png",
            caption: "Existing Recipe Modification & Optimization Interface",
          },
          {
            src: "/projects/rubbercompound/result.png",
            caption: "AI-Powered Material Property Prediction Results",
          },
        ]}
        // liveUrl="https://inventory-demo.vercel.app"
        // githubUrl="https://github.com/yourusername/inventory-management"
      />
    ),
  },
  {
    category: "Community Platform",
    title: "Campus Connect",
    src: "https://images.unsplash.com/photo-1531324370597-8596c1f458d4?q=80&w=3000&auto=format&fit=crop",
    content: (
      <ProjectDetail
        title="Campus Connect"
        category="Community Platform"
        duration="Jul 2024 – Oct 2024 (4 months)"
        description="A student community platform built with Next.js that bridges the gap between students looking to collaborate. Whether it's finding teammates for a hackathon, sharing campus events, or posting project ideas — Campus Connect is the one-stop hub for student networking and collaboration."
        techStack={[
          "Next.js 14",
          "TypeScript",
          "Prisma",
          "PostgreSQL",
          "NextAuth.js",
          "Tailwind CSS",
          "Cloudinary",
        ]}
        highlights={[
          "Post and discover hackathon teams, projects, and campus events",
          "Real-time messaging between students using WebSockets",
          "Skill-based matching to find the right project partner",
          "OAuth login via Google and GitHub",
          "Event RSVP system with calendar integration",
          "Responsive PWA — works offline on mobile",
        ]}
        screenshots={[
          {
            src: "https://images.unsplash.com/photo-1531324370597-8596c1f458d4?q=80&w=1200&auto=format&fit=crop",
            caption: "Home feed – events and project listings",
          },
          {
            src: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1200&auto=format&fit=crop",
            caption: "Team finder – hackathon collaboration",
          },
          {
            src: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop",
            caption: "Messaging & profiles",
          },
        ]}
        liveUrl="https://campus-connect.vercel.app"
        githubUrl="https://github.com/yourusername/campus-connect"
      />
    ),
  },
  {
    category: "EdTech",
    title: "Edu Track",
    src: "https://images.unsplash.com/photo-1603570417488-380c7d6d8268?q=80&w=3000&auto=format&fit=crop",
    content: (
      <ProjectDetail
        title="Edu Track"
        category="EdTech"
        duration="Nov 2024 – Feb 2025 (4 months)"
        description="A smart student progress monitoring and personalized learning platform that uses machine learning to analyze student performance. Edu Track identifies weak areas, suggests curated resources, and gives teachers a bird's-eye view of classroom progress — making adaptive learning accessible to everyone."
        techStack={[
          "React",
          "Python",
          "FastAPI",
          "scikit-learn",
          "MongoDB",
          "D3.js",
          "Docker",
        ]}
        highlights={[
          "ML model that identifies weak topics based on quiz performance",
          "Personalized resource recommendations for each student",
          "Teacher dashboard with class-wide performance heatmaps",
          "Progress streaks and gamification to boost engagement",
          "Parent portal for tracking child's learning journey",
          "Automated weekly performance reports via email",
        ]}
        screenshots={[
          {
            src: "https://images.unsplash.com/photo-1603570417488-380c7d6d8268?q=80&w=1200&auto=format&fit=crop",
            caption: "Student dashboard – performance overview",
          },
          {
            src: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=1200&auto=format&fit=crop",
            caption: "Weak area analysis & suggestions",
          },
          {
            src: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?q=80&w=1200&auto=format&fit=crop",
            caption: "Teacher view – class progress heatmap",
          },
        ]}
        liveUrl="https://edu-track-demo.vercel.app"
        githubUrl="https://github.com/yourusername/edu-track"
      />
    ),
  },
  {
    category: "Freelance",
    title: "Client Projects",
    src: "https://images.unsplash.com/photo-1556761175-4b46a572b786?q=80&w=3000&auto=format&fit=crop",
    content: (
      <ProjectDetail
        title="Freelance Client Projects"
        category="Freelance"
        duration="Jun 2023 – Present (Ongoing)"
        description="A collection of real-world freelance engagements for small businesses and startups. Delivered automation tools, custom dashboards, and fully responsive marketing websites. Each project was handled end-to-end — from requirement gathering and design to deployment and client handoff."
        techStack={[
          "Next.js",
          "React",
          "WordPress",
          "Python",
          "Automation Scripts",
          "Figma",
          "Vercel",
        ]}
        highlights={[
          "Built 5+ responsive landing pages and business websites",
          "Developed automation scripts saving clients 10+ hrs/week",
          "Delivered custom admin dashboards for business analytics",
          "End-to-end ownership: design → develop → deploy",
          "Maintained 100% client satisfaction with on-time delivery",
          "Worked with clients across India",
        ]}
        screenshots={[
          {
            src: "https://images.unsplash.com/photo-1556761175-4b46a572b786?q=80&w=1200&auto=format&fit=crop",
            caption: "Business landing page – client A",
          },
          {
            src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
            caption: "Custom analytics dashboard – client B",
          },
          {
            src: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=1200&auto=format&fit=crop",
            caption: "Automation workflow – client C",
          },
        ]}
        githubUrl="https://github.com/yourusername"
      />
    ),
  },
];
