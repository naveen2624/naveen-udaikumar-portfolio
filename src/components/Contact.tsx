"use client";
import { useState, useRef } from "react";
import { motion, useInView } from "motion/react";
import { Phone, Mail, Send, Check } from "lucide-react";
import { ShootingStars } from "@/components/ui/shooting-stars";
import { StarsBackground } from "@/components/ui/stars-background";
import { Cover } from "./ui/cover";
import Link from "next/link";

export default function ContactPage() {
  const [FormField, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState<{
    name?: string | null;
    email?: string | null;
    message?: string | null;
  }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof typeof errors])
      setErrors((prev) => ({ ...prev, [name]: null }));
  };

  const validateForm = () => {
    const newErrors: typeof errors = {};
    if (!FormField.name.trim()) newErrors.name = "Name is required";
    if (!FormField.email.trim()) newErrors.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(FormField.email))
      newErrors.email = "Email is invalid";
    if (!FormField.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsSubmitting(true);
    const { name, email, phone, message } = FormField;
    const whatsappMessage = `Hello! New inquiry from portfolio:\n\n👤 Name: ${name}\n📧 Email: ${email}\n📱 Phone: ${phone || "Not provided"}\n🗨️ Message: ${message}`;
    window.open(
      `https://wa.me/919787174450?text=${encodeURIComponent(whatsappMessage.trim())}`,
      "_blank",
    );
    setIsSubmitted(true);
    setIsSubmitting(false);
  };

  return (
    <section
      id="Contact"
      className="relative py-24 bg-black dark:bg-black bg-white overflow-hidden"
    >
      <ShootingStars />
      <StarsBackground className="dark:block hidden" />

      <div
        className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
        ref={ref}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-blue-400 font-semibold text-sm tracking-widest uppercase mb-3 block">
            Get in Touch
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            <Cover>Let&apos;s Connect</Cover>
          </h2>
          <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
            Open to opportunities, collaborations, and interesting
            conversations.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-8">
          {/* Left Panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="md:col-span-2 space-y-6"
          >
            {/* Contact info */}
            <div className="rounded-2xl border border-neutral-800 bg-neutral-900/50 backdrop-blur-sm p-6">
              <h3 className="font-bold text-white text-lg mb-5">
                Contact Info
              </h3>
              <div className="space-y-4">
                <a
                  href="tel:+919787174450"
                  className="flex items-center gap-3 text-neutral-400 hover:text-blue-400 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                    <Phone className="w-4 h-4 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-xs text-neutral-500 mb-0.5">Phone</p>
                    <p className="text-sm font-medium text-white">
                      +91 9787174450
                    </p>
                  </div>
                </a>
                <a
                  href="mailto:naveenudai26@gmail.com"
                  className="flex items-center gap-3 text-neutral-400 hover:text-blue-400 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                    <Mail className="w-4 h-4 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-xs text-neutral-500 mb-0.5">Email</p>
                    <p className="text-sm font-medium text-white">
                      naveenudai26@gmail.com
                    </p>
                  </div>
                </a>
              </div>
            </div>

            {/* Social */}
            <div className="rounded-2xl border border-neutral-800 bg-neutral-900/50 backdrop-blur-sm p-6">
              <h3 className="font-bold text-white text-lg mb-4">Social</h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  {
                    href: "https://www.linkedin.com/in/naveenudai",
                    label: "LinkedIn",
                    icon: "in",
                    color: "hover:border-blue-500 hover:text-blue-400",
                  },
                  {
                    href: "https://github.com/naveen2624",
                    label: "GitHub",
                    icon: "GH",
                    color: "hover:border-neutral-500 hover:text-neutral-300",
                  },
                  {
                    href: "https://x.com/Naveen74081646",
                    label: "Twitter / X",
                    icon: "𝕏",
                    color: "hover:border-white hover:text-white",
                  },
                  {
                    href: "https://www.instagram.com/naveee.nn/profilecard/",
                    label: "Instagram",
                    icon: "IG",
                    color: "hover:border-pink-500 hover:text-pink-400",
                  },
                ].map((s) => (
                  <Link
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-2 p-3 rounded-xl border border-neutral-800 text-neutral-400 transition-all duration-200 text-sm font-medium ${s.color}`}
                  >
                    <span className="text-base font-bold">{s.icon}</span>
                    {s.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Location map */}
            <div className="rounded-2xl border border-neutral-800 overflow-hidden">
              <div className="p-4 bg-neutral-900/50">
                <p className="text-xs text-neutral-500 uppercase tracking-wider font-semibold">
                  Location
                </p>
                <p className="text-white font-medium text-sm mt-1">
                  SRM Institute of Science and Technology
                </p>
                <p className="text-neutral-500 text-xs">
                  Kattankulathur, Chennai, Tamil Nadu
                </p>
              </div>
              <div className="h-40">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3890.3242377324973!2d80.04081763108744!3d12.822312311033897!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52f712b82a78d9%3A0xfdb944a3aee53831!2sSRM%20Institute%20of%20Science%20and%20Technology!5e0!3m2!1sen!2sin!4v1744559921406!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: "grayscale(0.5) invert(0.9)" }}
                  loading="lazy"
                />
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="md:col-span-3"
          >
            <div className="rounded-2xl border border-neutral-800 bg-neutral-900/50 backdrop-blur-sm p-6 md:p-8">
              <h3 className="font-bold text-white text-lg mb-6">
                Send a Message
              </h3>

              {isSubmitted ? (
                <div className="flex items-start gap-4 p-5 rounded-xl bg-green-500/10 border border-green-500/20">
                  <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                    <Check className="w-5 h-5 text-green-400" />
                  </div>
                  <div>
                    <h4 className="font-bold text-green-400 mb-1">
                      Message Sent!
                    </h4>
                    <p className="text-neutral-400 text-sm">
                      Thanks for reaching out. I&apos;ll get back to you soon.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-neutral-400 mb-1.5">
                        Name <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={FormField.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className={`w-full px-4 py-2.5 rounded-xl border bg-neutral-800/50 text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm ${errors.name ? "border-red-500" : "border-neutral-700"}`}
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-red-400">
                          {errors.name}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-400 mb-1.5">
                        Email <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={FormField.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className={`w-full px-4 py-2.5 rounded-xl border bg-neutral-800/50 text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm ${errors.email ? "border-red-500" : "border-neutral-700"}`}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-400">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-400 mb-1.5">
                      Phone (Optional)
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={FormField.phone}
                      onChange={handleChange}
                      placeholder="+91 1234567890"
                      className="w-full px-4 py-2.5 rounded-xl border border-neutral-700 bg-neutral-800/50 text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-400 mb-1.5">
                      Message <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      name="message"
                      value={FormField.message}
                      onChange={handleChange}
                      rows={5}
                      placeholder="Tell me about your project or opportunity..."
                      className={`w-full px-4 py-2.5 rounded-xl border bg-neutral-800/50 text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm resize-none ${errors.message ? "border-red-500" : "border-neutral-700"}`}
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-400">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all duration-300 hover:scale-105 text-sm"
                  >
                    {isSubmitting ? (
                      <>
                        <svg
                          className="animate-spin h-4 w-4"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                          />
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" /> Send via WhatsApp
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
