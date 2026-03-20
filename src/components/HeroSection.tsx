"use client";
import Image from "next/image";
import { Cover } from "@/components/ui/cover";
import { ShootingStars } from "@/components/ui/shooting-stars";
import { StarsBackground } from "@/components/ui/stars-background";
import { FaArrowRight, FaGithub, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import Link from "next/link";
import { motion } from "motion/react";

export default function HeroSection() {
  return (
    <div className="w-full overflow-x-hidden min-h-screen relative bg-black dark:bg-black bg-white">
      {/* Background effects */}
      <ShootingStars className="z-[1]" />
      <StarsBackground className="z-[1] dark:block hidden" />

      {/* Light theme grid background */}
      <div className="absolute inset-0 z-0 dark:hidden bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20">
        {/* Nav */}
        <motion.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-between items-center mb-16"
        >
          <Link href="/">
            <Image
              src="/Portfolio.png"
              width={120}
              height={80}
              className="max-h-[60px] h-full object-contain object-center"
              alt="logo"
            />
          </Link>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <a
              href="#Contact"
              className="px-5 py-2 rounded-full border border-blue-500 text-blue-500 dark:text-blue-400 hover:bg-blue-500 hover:text-white transition-all duration-300 text-sm font-semibold"
            >
              Hire Me
            </a>
          </div>
        </motion.nav>

        {/* Hero Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <span className="inline-flex items-center gap-2 text-blue-500 dark:text-blue-400 font-semibold text-sm tracking-widest uppercase mb-4">
                <span className="w-8 h-[2px] bg-blue-500 dark:bg-blue-400" />
                Final Year B.Tech CSE · CGPA 8.97
              </span>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-black dark:text-white leading-[1.05] mb-6 tracking-tight">
                Naveen
                <br />
                Udaikumar
              </h1>

              <p className="text-lg sm:text-xl text-gray-600 dark:text-neutral-400 mb-4 font-medium">
                <Cover>Software Developer · ML Engineer · Full Stack</Cover>
              </p>

              <p className="text-gray-600 dark:text-neutral-400 text-base leading-relaxed mb-8 max-w-lg">
                Passionate B.Tech CSE student at SRMIST with hands-on experience
                in full-stack development and machine learning. Built real-world
                systems achieving up to 88% ML accuracy and 40% user engagement
                gains.
              </p>

              {/* Stats */}
              {/* <div className="grid grid-cols-3 gap-4 mb-8">
                {[
                  { val: "8.97", label: "CGPA" },
                  { val: "88%", label: "ML Accuracy" },
                  { val: "5+", label: "Projects" },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="border border-gray-200 dark:border-neutral-800 rounded-2xl p-3 text-center backdrop-blur-sm bg-white/50 dark:bg-white/5"
                  >
                    <p className="text-2xl font-black text-blue-500 dark:text-blue-400">
                      {s.val}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-neutral-500 mt-1">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div> */}

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-3 mb-8">
                <a
                  href="#Contact"
                  className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/30 text-sm"
                >
                  Hire Me <FaArrowRight className="text-xs" />
                </a>
                <a
                  href="https://drive.google.com/file/d/1r-Jr08sRJLRhIVTBkBU1o6Hx2nQmxvsB/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 border border-gray-300 dark:border-neutral-700 text-gray-700 dark:text-neutral-300 hover:border-blue-500 hover:text-blue-500 font-semibold rounded-full transition-all duration-300 hover:scale-105 text-sm bg-white/50 dark:bg-transparent"
                >
                  View Resume ↗
                </a>
              </div>

              {/* Social Links */}
              <div className="flex gap-4">
                {[
                  {
                    href: "https://www.linkedin.com/in/naveenudai",
                    icon: <FaLinkedin size={18} />,
                    label: "LinkedIn",
                  },
                  {
                    href: "https://github.com/naveen2624",
                    icon: <FaGithub size={18} />,
                    label: "GitHub",
                  },
                  {
                    href: "https://x.com/Naveen74081646",
                    icon: <FaXTwitter size={18} />,
                    label: "Twitter",
                  },
                ].map((social) => (
                  <Link
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-10 h-10 rounded-full border border-gray-200 dark:border-neutral-700 flex items-center justify-center text-gray-600 dark:text-neutral-400 hover:border-blue-500 hover:text-blue-500 hover:bg-blue-500/10 transition-all duration-300"
                  >
                    {social.icon}
                  </Link>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="hidden lg:flex justify-center items-end"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-t from-blue-500/20 to-transparent rounded-3xl" />
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-blue-500/30 via-transparent to-purple-500/20 blur-xl" />
              <Image
                src="/portfolio_image.png"
                width={500}
                height={700}
                className="relative z-10 max-h-[75vh] w-auto object-contain object-bottom rounded-3xl"
                alt="Naveen Udaikumar"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function ThemeToggle() {
  return (
    <button
      onClick={() => document.documentElement.classList.toggle("dark")}
      className="w-10 h-10 rounded-full border border-gray-200 dark:border-neutral-700 flex items-center justify-center text-gray-600 dark:text-neutral-400 hover:border-blue-500 hover:text-blue-500 transition-all duration-300"
      aria-label="Toggle theme"
    >
      <span className="dark:hidden">🌙</span>
      <span className="hidden dark:block">☀️</span>
    </button>
  );
}
