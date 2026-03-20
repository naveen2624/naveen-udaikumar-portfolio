"use client";
import React, { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Cover } from "./ui/cover";
import { ShootingStars } from "@/components/ui/shooting-stars";
import { StarsBackground } from "@/components/ui/stars-background";

const timelineData = [
  {
    year: "2025–Now",
    type: "Work",
    icon: "💼",
    title: "Software Developer Trainee",
    org: "Capgemini, Chennai",
    color: "blue",
    details: [
      "Core Java, OOP, DSA — Collections, Streams, Multi-threading, Exception Handling, JUnit",
      "Spring Boot REST APIs, JPA/Hibernate, Microservices, Jackson-based Spring Security",
      "AWS Cloud (EC2, S3, RDS, IAM, VPC), Docker, Kubernetes, Jenkins CI/CD",
    ],
    tags: ["Java", "Spring Boot", "AWS", "Docker", "Kubernetes"],
  },
  {
    year: "Feb–Jul 2025",
    type: "Internship",
    icon: "🔬",
    title: "Industrial Project Intern",
    org: "Apollo Tyres Ltd., Chennai",
    color: "orange",
    details: [
      "88% accurate ML system for rubber compound test prediction",
      "50% reduction in manual data processing via automated model selection (R², MAE, MSE)",
      "30% faster material formulation with self-learning retraining pipeline",
    ],
    tags: ["Python", "FastAPI", "Next.js", "Scikit-learn"],
  },
  {
    year: "May–Jul 2024",
    type: "Internship",
    icon: "🧪",
    title: "Testing Automation Intern",
    org: "Granite River Labs Technologies Pvt. Ltd., Bangalore",
    color: "green",
    details: [
      "Automated web testing framework using Python and Selenium",
      "PyYAML config management, reducing manual intervention by 40%",
      "Implemented logging & debugging mechanisms for streamlined issue detection",
    ],
    tags: ["Python", "Selenium", "BeautifulSoup", "PyYAML"],
  },
  {
    year: "2022–2026",
    type: "Education",
    icon: "🎓",
    title: "B.Tech Computer Science & Engineering",
    org: "SRM Institute of Science and Technology, Kattankulathur",
    color: "purple",
    details: [
      "CGPA: 8.97 / 10 (7th Semester)",
      "Coursework: DSA, OOPs, Machine Learning, Cloud & DevOps, Computer Networks, DBMS",
      "Active research contributor — IEEE ICISS 2026 publication accepted",
    ],
    tags: ["CGPA 8.97", "IEEE Publication"],
  },
  {
    year: "2021–2022",
    type: "Education",
    icon: "📚",
    title: "Grade 12, CBSE",
    org: "GRD Public School, Coimbatore",
    color: "slate",
    details: ["Percentage: 74%"],
    tags: [],
  },
  {
    year: "2019–2021",
    type: "Education",
    icon: "📖",
    title: "Grade 10, CBSE",
    org: "Ideal Mount Litera Zee School, Coimbatore",
    color: "slate",
    details: ["Percentage: 85.8%"],
    tags: [],
  },
];

const colorMap: Record<string, string> = {
  blue: "border-blue-500 text-blue-500 bg-blue-500/10",
  orange: "border-orange-500 text-orange-500 bg-orange-500/10",
  green: "border-green-500 text-green-500 bg-green-500/10",
  purple: "border-purple-500 text-purple-500 bg-purple-500/10",
  slate: "border-gray-400 text-gray-400 bg-gray-400/10",
};

const dotColorMap: Record<string, string> = {
  blue: "bg-blue-500 shadow-blue-500/50",
  orange: "bg-orange-500 shadow-orange-500/50",
  green: "bg-green-500 shadow-green-500/50",
  purple: "bg-purple-500 shadow-purple-500/50",
  slate: "bg-gray-400 shadow-gray-400/50",
};

function TimelineItem({
  item,
  idx,
}: {
  item: (typeof timelineData)[0];
  idx: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: idx % 2 === 0 ? -40 : 40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`flex ${idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-0 md:gap-8 relative`}
    >
      {/* Content */}
      <div className="flex-1 md:max-w-[calc(50%-2rem)]">
        <div
          className={`rounded-2xl border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300 ${idx % 2 !== 0 ? "md:ml-auto" : ""}`}
        >
          <div className="flex items-start gap-3 mb-3">
            <span className="text-2xl">{item.icon}</span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <span
                  className={`text-xs font-bold px-2 py-0.5 rounded-full border ${colorMap[item.color]}`}
                >
                  {item.type}
                </span>
                <span className="text-xs text-gray-400 dark:text-neutral-500 font-mono">
                  {item.year}
                </span>
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white text-base leading-tight">
                {item.title}
              </h3>
              <p className="text-sm text-gray-500 dark:text-neutral-400 mt-0.5">
                {item.org}
              </p>
            </div>
          </div>

          <ul className="space-y-1.5 mb-3">
            {item.details.map((d, i) => (
              <li
                key={i}
                className="text-sm text-gray-600 dark:text-neutral-400 flex items-start gap-2"
              >
                <span className="text-blue-400 mt-1 flex-shrink-0">›</span>
                {d}
              </li>
            ))}
          </ul>

          {item.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {item.tags.map((t) => (
                <span
                  key={t}
                  className="text-xs px-2 py-0.5 rounded-md bg-gray-100 dark:bg-neutral-800 text-gray-600 dark:text-neutral-400 font-medium"
                >
                  {t}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Center dot (desktop) */}
      <div className="hidden md:flex flex-col items-center justify-start pt-4 w-8 flex-shrink-0">
        <div
          className={`w-4 h-4 rounded-full shadow-md flex-shrink-0 ${dotColorMap[item.color]}`}
        />
        {idx < timelineData.length - 1 && (
          <div className="w-px flex-1 bg-gradient-to-b from-gray-300 dark:from-neutral-700 to-transparent mt-2" />
        )}
      </div>

      {/* Empty space for alternating layout */}
      <div className="flex-1 hidden md:block" />
    </motion.div>
  );
}

export function Resume() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="Resume"
      className="py-24 bg-gray-50 dark:bg-neutral-950 relative overflow-hidden"
    >
      <ShootingStars className="z-[1] opacity-30" />
      <StarsBackground className="z-[1] opacity-20 dark:block hidden" />

      <div
        className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8"
        ref={ref}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-blue-500 dark:text-blue-400 font-semibold text-sm tracking-widest uppercase mb-3 block">
            Background
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white mb-6">
            <Cover>Experience & Education</Cover>
          </h2>

          {/* Resume Download Button */}
          <a
            href="/Naveen_Udaikumar_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/30 text-sm"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            Download Resume PDF
          </a>
        </motion.div>

        {/* Skills Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-16"
        >
          {[
            {
              label: "Languages",
              items: ["Python", "Java", "SQL", "TypeScript", "JavaScript"],
              icon: "⌨️",
            },
            {
              label: "Tools & Cloud",
              items: [
                "AWS",
                "Docker",
                "Kubernetes",
                "MySQL",
                "Power BI",
                "Git",
              ],
              icon: "☁️",
            },
            {
              label: "Frameworks",
              items: [
                "Spring Boot",
                "FastAPI",
                "Next.js",
                "React",
                "Scikit-learn",
                "Pandas",
              ],
              icon: "🛠️",
            },
          ].map((group) => (
            <div
              key={group.label}
              className="rounded-2xl border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">{group.icon}</span>
                <h4 className="font-bold text-gray-700 dark:text-neutral-300 text-sm uppercase tracking-wider">
                  {group.label}
                </h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="text-xs px-2.5 py-1 rounded-lg bg-gray-100 dark:bg-neutral-800 text-gray-700 dark:text-neutral-300 font-medium border border-gray-200 dark:border-neutral-700"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Timeline */}
        <div className="space-y-6">
          {timelineData.map((item, idx) => (
            <TimelineItem key={item.title} item={item} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
