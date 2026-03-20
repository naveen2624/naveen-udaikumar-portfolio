"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { Cover } from "./ui/cover";
import Image from "next/image";

const certificates = [
  {
    title: "Professional Certificate Program in AI and Data Science",
    issuer: "Upgrad",
    image: "/Certificates/Upgrad.jpeg",
    date: "Sep 2025",
    featured: true,
    color: "from-blue-500/20 to-cyan-500/20",
    accent: "#3b82f6",
  },
  {
    title: "Communication Networks",
    issuer: "NPTEL",
    image: "/Certificates/Nptel-CN.png",
    date: "Apr 2025",
    featured: true,
    color: "from-green-500/20 to-emerald-500/20",
    accent: "#22c55e",
  },
  {
    title: "Oracle Cloud Infrastructure 2024 Certified Foundation Associate",
    issuer: "Oracle",
    image: "/Certificates/Oracle-Cloud.png",
    date: "Jan 2025",
    featured: true,
    color: "from-red-500/20 to-orange-500/20",
    accent: "#ef4444",
  },

  {
    title: "AWS Academy Cloud Foundations",
    issuer: "AWS Academy",
    image: "/Certificates/AWS-Cloud.png",
    date: "Jan 2024",
    featured: true,
    color: "from-yellow-500/20 to-orange-500/20",
    accent: "#f59e0b",
  },
  {
    title: "AWS Academy Machine Learning Foundations",
    issuer: "AWS Academy",
    image: "/Certificates/AWS-Machine.png",
    date: "Jan 2024",
    featured: false,
    color: "from-green-500/20 to-teal-500/20",
    accent: "#10b981",
  },
  {
    title: "Introduction to Machine Learning",
    issuer: "NPTEL",
    image: "/Certificates/Nptel-Machinelearning.png",
    date: "Nov 2024",
    featured: false,
    color: "from-purple-500/20 to-pink-500/20",
    accent: "#8b5cf6",
  },
  {
    title: "Programming in Java",
    issuer: "NPTEL",
    image: "/Certificates/Nptel-Java.png",
    date: "Nov 2024",
    featured: false,
    color: "from-blue-500/20 to-indigo-500/20",
    accent: "#6366f1",
  },
  {
    title: "Introduction to Internet of Things",
    issuer: "Cisco Networking Academy",
    image: "/Certificates/Cisco-IOT.png",
    date: "April 2024",
    featured: false,
    color: "from-cyan-500/20 to-blue-500/20",
    accent: "#06b6d4",
  },
  {
    title: "Networking Basics",
    issuer: "Cisco Networking Academy",
    image: "/Certificates/Cisco-Networking.png",
    date: "Nov 2024",
    featured: false,
    color: "from-sky-500/20 to-blue-500/20",
    accent: "#0ea5e9",
  },
  {
    title: "Computer Architecture",
    issuer: "NPTEL",
    image: "/Certificates/Nptel-CA.png",
    date: "Nov 2023",
    featured: false,
    color: "from-slate-500/20 to-gray-500/20",
    accent: "#64748b",
  },
  {
    title: "DBMS Course",
    issuer: "Scaler",
    image: "/Certificates/Scaler-DBMS.png",
    date: "April 2024",
    featured: false,
    color: "from-pink-500/20 to-rose-500/20",
    accent: "#ec4899",
  },
];

export default function CertificatePage() {
  const [showAll, setShowAll] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const displayed = showAll
    ? certificates
    : certificates.filter((c) => c.featured);

  return (
    <section
      id="Certificates"
      className="py-24 bg-white dark:bg-black relative overflow-hidden"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-gray-300 dark:via-neutral-800 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-blue-500 dark:text-blue-400 font-semibold text-sm tracking-widest uppercase mb-3 block">
            Credentials
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white mb-4">
            <Cover>Certifications</Cover>
          </h2>
          <p className="text-gray-500 dark:text-neutral-500 text-lg max-w-2xl mx-auto">
            Industry-recognized credentials across cloud, ML, and software
            engineering.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {displayed.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="group rounded-2xl border border-gray-200 dark:border-neutral-800 bg-gray-50 dark:bg-neutral-900 overflow-hidden hover:border-blue-300 dark:hover:border-blue-700 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-300"
            >
              {/* Image */}
              <div
                className={`relative h-36 bg-gradient-to-br ${cert.color} overflow-hidden`}
              >
                <Image
                  src={cert.image}
                  alt={cert.title}
                  height={420}
                  width={420}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-4">
                <p className="text-xs font-semibold text-gray-400 dark:text-neutral-500 mb-1 uppercase tracking-wider">
                  {cert.issuer}
                </p>
                <h3 className="text-sm font-bold text-gray-900 dark:text-neutral-100 leading-snug mb-2 line-clamp-2">
                  {cert.title}
                </h3>
                <div className="flex items-center gap-2">
                  <span
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ backgroundColor: cert.accent }}
                  />
                  <span className="text-xs text-gray-500 dark:text-neutral-500">
                    {cert.date}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All / Less Toggle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="text-center mt-10"
        >
          <button
            onClick={() => setShowAll(!showAll)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-gray-300 dark:border-neutral-700 text-gray-700 dark:text-neutral-300 hover:border-blue-500 hover:text-blue-500 font-semibold transition-all duration-300 hover:bg-blue-500/5 text-sm"
          >
            {showAll ? (
              <>Show Less ↑</>
            ) : (
              <>View All {certificates.length} Certificates ↓</>
            )}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
