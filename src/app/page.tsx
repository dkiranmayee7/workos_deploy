"use client";
import Link from "next/link";
import { motion, useInView } from "motion/react";
import { useRef, useEffect, useState } from "react";
import {
  IconArrowRight,
  IconCode,
  IconSparkles,
  IconBriefcase,
  IconUsers,
  IconTrophy,
  IconRocket,
  IconBrandGithub,
  IconChartBar,
  IconTarget,
  IconCertificate,
  IconBuilding,
  IconCheck,
  IconPlayerPlay,
  IconQuote,
  IconChevronRight,
  IconBrain,
  IconDeviceLaptop,
  IconWorld,
  IconStars,
} from "@tabler/icons-react";

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
};

// Counter animation hook
function useCounter(end: number, duration: number = 2000) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let startTime: number;
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [isInView, end, duration]);

  return { count, ref };
}

// Section component for consistent styling
function Section({
  children,
  className = "",
  id = "",
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`relative py-24 ${className}`}>
      {children}
    </section>
  );
}

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const features = [
    {
      icon: IconCode,
      title: "Practice DSA Problems",
      description:
        "500+ curated coding problems from easy to hard. Track your progress and improve systematically.",
      color: "bg-blue-500",
    },
    {
      icon: IconBrain,
      title: "AI-Powered Assessment",
      description:
        "Take skill assessments powered by AI to understand your strengths and areas for improvement.",
      color: "bg-purple-500",
    },
    {
      icon: IconBrandGithub,
      title: "GitHub Integration",
      description:
        "Connect your GitHub to showcase real projects. Let your code speak for itself.",
      color: "bg-gray-800",
    },
    {
      icon: IconBriefcase,
      title: "Smart Job Matching",
      description:
        "AI matches you with jobs based on your skills, experience, and career goals.",
      color: "bg-green-500",
    },
    {
      icon: IconChartBar,
      title: "Progress Analytics",
      description:
        "Detailed insights into your coding journey with visual progress tracking.",
      color: "bg-orange-500",
    },
    {
      icon: IconSparkles,
      title: "AI Career Assistant",
      description:
        "Get personalized interview tips, cover letters, and career guidance.",
      color: "bg-pink-500",
    },
  ];

  const steps = [
    {
      number: "01",
      title: "Create Your Profile",
      description:
        "Sign up and build your developer profile with your skills and experience.",
    },
    {
      number: "02",
      title: "Practice & Learn",
      description:
        "Solve coding problems, take assessments, and connect your GitHub.",
    },
    {
      number: "03",
      title: "Get Matched",
      description:
        "Our AI matches you with relevant job opportunities from top companies.",
    },
    {
      number: "04",
      title: "Land Your Dream Job",
      description:
        "Apply with AI-generated insights and land interviews at top tech companies.",
    },
  ];

  const companies = [
    "Google",
    "Microsoft",
    "Flipkart",
    "Razorpay",
    "Zomato",
    "Swiggy",
    "PhonePe",
    "CRED",
    "Meesho",
    "Zerodha",
    "Groww",
    "Atlassian",
  ];

  const testimonials = [
    {
      quote:
        "WorkOS helped me land my dream job at Google. The DSA practice and AI insights were game-changers.",
      author: "Priya Sharma",
      role: "SDE II at Google",
      avatar: "PS",
    },
    {
      quote:
        "The GitHub integration showcased my projects perfectly. Got 5 interview calls in the first week!",
      author: "Rahul Verma",
      role: "Full Stack Developer at Razorpay",
      avatar: "RV",
    },
    {
      quote:
        "As a fresher, the skill assessment helped me understand where I stood. Now I'm at Microsoft!",
      author: "Anjali Patel",
      role: "SDE at Microsoft",
      avatar: "AP",
    },
  ];

  const stats = [
    { value: 50000, label: "Active Users", suffix: "+" },
    { value: 500, label: "Coding Problems", suffix: "+" },
    { value: 200, label: "Partner Companies", suffix: "+" },
    { value: 15000, label: "Jobs Posted", suffix: "+" },
  ];

  return (
    <div className="min-h-screen bg-white overflow-x-hidden antialiased">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/90 backdrop-blur-lg shadow-sm border-b border-gray-100"
            : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="h-9 w-9 bg-[#800020] rounded-lg flex items-center justify-center flex-shrink-0">
                <IconCode className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">WorkOS</span>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              <Link
                href="#features"
                className="text-gray-600 hover:text-gray-900 transition-colors text-sm font-medium"
              >
                Features
              </Link>
              <Link
                href="#how-it-works"
                className="text-gray-600 hover:text-gray-900 transition-colors text-sm font-medium"
              >
                How it Works
              </Link>
              <Link
                href="#companies"
                className="text-gray-600 hover:text-gray-900 transition-colors text-sm font-medium"
              >
                Companies
              </Link>
              <Link
                href="#testimonials"
                className="text-gray-600 hover:text-gray-900 transition-colors text-sm font-medium"
              >
                Testimonials
              </Link>
            </div>

            <div className="flex items-center gap-3">
              <Link href="/login">
                <button className="px-4 py-2 text-gray-600 hover:text-gray-900 font-medium text-sm transition-colors">
                  Log in
                </button>
              </Link>
              <Link href="/signup">
                <button className="group relative px-5 py-2.5 bg-[#800020] text-white rounded-lg font-medium text-sm hover:bg-[#9a1a3a] transition-all shadow-lg shadow-[#800020]/25 overflow-hidden">
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500" />
                  <span className="relative">Get Started Free</span>
                </button>
              </Link>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20">
        {/* Background: grid + gradient orbs */}
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="absolute inset-0 opacity-[0.015]"
            style={{
              backgroundImage: `linear-gradient(rgba(128,0,32,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(128,0,32,0.5)_1px,transparent_1px)`,
              backgroundSize: "64px 64px",
            }}
          />
          <div className="absolute top-1/4 left-0 w-[600px] h-[600px] bg-gradient-to-br from-[#800020]/12 to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-gradient-to-tl from-blue-500/8 to-transparent rounded-full blur-3xl" />
          <div className="absolute top-1/2 right-1/4 w-[400px] h-[400px] bg-gradient-to-br from-purple-500/5 to-transparent rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(128,0,32,0.04)_0%,transparent_70%)]" />
          </div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="text-center lg:text-left"
            >
              <motion.div
                variants={fadeInUp}
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#800020]/10 rounded-full mb-6 border border-[#800020]/10"
              >
                <IconStars className="h-4 w-4 text-[#800020]" />
                <span className="text-sm font-semibold text-[#800020] tracking-wide">
                  India's #1 Tech Career Platform
                </span>
              </motion.div>

              <motion.h1
                variants={fadeInUp}
                className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-[1.1] mb-6 tracking-tight"
              >
                Land Your{" "}
                <span className="relative inline-block">
                  <span className="relative z-10 bg-gradient-to-r from-[#800020] via-[#a91d4a] to-[#800020] bg-clip-text text-transparent">
                    Dream Job
                  </span>
                  <svg
                    className="absolute -bottom-1 left-0 w-full"
                    viewBox="0 0 300 12"
                    fill="none"
                  >
                    <path
                      d="M2 10C50 4 150 2 298 10"
                      stroke="url(#hero-underline)"
                      strokeWidth="4"
                      strokeLinecap="round"
                      opacity="0.5"
                    />
                    <defs>
                      <linearGradient id="hero-underline" x1="0" y1="0" x2="1" y2="0">
                        <stop stopColor="#800020" />
                        <stop offset="1" stopColor="#a91d4a" />
                      </linearGradient>
                    </defs>
                  </svg>
                </span>
                <br />
                in Tech
              </motion.h1>

              <motion.p
                variants={fadeInUp}
                className="text-xl text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0"
              >
                Practice coding, showcase your GitHub projects, and get matched
                with top companies. Your complete career platform powered by AI.
              </motion.p>

              <motion.div
                variants={fadeInUp}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                <Link href="/signup">
                  <button className="group relative px-8 py-4 bg-[#800020] text-white rounded-xl font-semibold text-lg hover:bg-[#9a1a3a] transition-all shadow-xl shadow-[#800020]/30 flex items-center justify-center gap-2 overflow-hidden">
                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                    Start Your Journey
                    <IconArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform relative z-10" />
                  </button>
                </Link>
                <Link href="#how-it-works">
                  <button className="group px-8 py-4 bg-white text-gray-700 rounded-xl font-semibold text-lg border-2 border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all flex items-center justify-center gap-2">
                    <IconPlayerPlay className="h-5 w-5" />
                    See How It Works
                  </button>
                </Link>
              </motion.div>

              <motion.div
                variants={fadeInUp}
                className="mt-12 flex items-center gap-8 justify-center lg:justify-start"
              >
                <div className="flex -space-x-3">
                  {["PS", "RV", "AK", "SM", "NP"].map((initials, i) => (
                    <div
                      key={i}
                      className="h-10 w-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 border-2 border-white flex items-center justify-center text-white text-xs font-medium"
                    >
                      {initials}
                    </div>
                  ))}
                </div>
                <div className="text-left">
                  <div className="text-sm font-semibold text-gray-900">
                    50,000+ developers
                  </div>
                  <div className="text-sm text-gray-500">
                    already landed jobs
                  </div>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative h-[380px] md:h-[450px] lg:h-[600px] hidden md:block"
            >
              {/* Hero Visual - Code Editor Style */}
              <div className="absolute inset-0 flex items-center justify-center">
                {/* Main Card */}
                <div className="relative w-full max-w-lg">
                  {/* Glowing background */}
                  <div className="absolute -inset-4 bg-gradient-to-r from-[#800020]/20 via-purple-500/20 to-blue-500/20 rounded-3xl blur-2xl" />

                  {/* Code Editor Card */}
                  <div className="relative bg-gray-900 rounded-2xl shadow-2xl overflow-hidden border border-gray-700">
                    {/* Editor Header */}
                    <div className="flex items-center gap-2 px-4 py-3 bg-gray-800 border-b border-gray-700">
                      <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-500" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500" />
                        <div className="w-3 h-3 rounded-full bg-green-500" />
                      </div>
                      <div className="flex-1 text-center text-xs text-gray-400 font-mono">
                        solution.js
                      </div>
                    </div>

                    {/* Code Content */}
                    <div className="p-6 font-mono text-sm">
                      <div className="flex">
                        <span className="text-gray-500 w-8">1</span>
                        <span>
                          <span className="text-purple-400">function</span>{" "}
                          <span className="text-yellow-300">twoSum</span>
                          <span className="text-gray-300">
                            (nums, target) {"{"}
                          </span>
                        </span>
                      </div>
                      <div className="flex">
                        <span className="text-gray-500 w-8">2</span>
                        <span className="text-gray-300">
                          {" "}
                          <span className="text-purple-400">const</span> map ={" "}
                          <span className="text-purple-400">new</span>{" "}
                          <span className="text-yellow-300">Map</span>();
                        </span>
                      </div>
                      <div className="flex">
                        <span className="text-gray-500 w-8">3</span>
                        <span className="text-gray-300">
                          {" "}
                          <span className="text-purple-400">for</span> (
                          <span className="text-purple-400">let</span> i ={" "}
                          <span className="text-orange-400">0</span>; i {"<"}{" "}
                          nums.length; i++) {"{"}
                        </span>
                      </div>
                      <div className="flex">
                        <span className="text-gray-500 w-8">4</span>
                        <span className="text-gray-300">
                          {" "}
                          <span className="text-purple-400">const</span>{" "}
                          complement = target - nums[i];
                        </span>
                      </div>
                      <div className="flex">
                        <span className="text-gray-500 w-8">5</span>
                        <span className="text-gray-300">
                          {" "}
                          <span className="text-purple-400">if</span> (map.
                          <span className="text-yellow-300">has</span>
                          (complement)) {"{"}
                        </span>
                      </div>
                      <div className="flex">
                        <span className="text-gray-500 w-8">6</span>
                        <span className="text-gray-300">
                          {" "}
                          <span className="text-purple-400">return</span> [map.
                          <span className="text-yellow-300">get</span>
                          (complement), i];
                        </span>
                      </div>
                      <div className="flex">
                        <span className="text-gray-500 w-8">7</span>
                        <span className="text-gray-300"> {"}"}</span>
                      </div>
                      <div className="flex">
                        <span className="text-gray-500 w-8">8</span>
                        <span className="text-gray-300">
                          {" "}
                          map.<span className="text-yellow-300">set</span>
                          (nums[i], i);
                        </span>
                      </div>
                      <div className="flex">
                        <span className="text-gray-500 w-8">9</span>
                        <span className="text-gray-300"> {"}"}</span>
                      </div>
                      <div className="flex">
                        <span className="text-gray-500 w-8">10</span>
                        <span className="text-gray-300">{"}"}</span>
                      </div>

                      {/* Blinking cursor */}
                      <motion.div
                        animate={{ opacity: [1, 0] }}
                        transition={{ duration: 0.8, repeat: Infinity }}
                        className="inline-block w-2 h-4 bg-white ml-1 mt-2"
                      />
                    </div>

                    {/* Success Bar */}
                    <div className="px-6 py-4 bg-green-500/10 border-t border-green-500/20">
                      <div className="flex items-center gap-3">
                        <IconCheck className="h-5 w-5 text-green-500" />
                        <span className="text-green-400 text-sm font-medium">
                          All test cases passed!
                        </span>
                        <span className="ml-auto text-gray-400 text-xs">
                          Runtime: 56ms | Memory: 42.1MB
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Cards */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute top-10 left-0 bg-white rounded-xl shadow-xl p-4 border border-gray-100"
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <IconCheck className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-900">
                      Problem Solved!
                    </div>
                    <div className="text-xs text-gray-500">Two Sum - Easy</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
                className="absolute bottom-20 right-0 bg-white rounded-xl shadow-xl p-4 border border-gray-100"
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <IconBriefcase className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-900">
                      New Match!
                    </div>
                    <div className="text-xs text-gray-500">
                      SDE II at Google
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5,
                }}
                className="absolute top-1/2 -left-6 bg-white rounded-xl shadow-xl p-4 border border-gray-100"
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <IconTrophy className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-900">
                      Skill Level Up!
                    </div>
                    <div className="text-xs text-gray-500">Now: Advanced</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{
                  duration: 3.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.8,
                }}
                className="absolute top-24 right-10 bg-white rounded-xl shadow-xl p-4 border border-gray-100"
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-orange-100 rounded-lg flex items-center justify-center">
                    <IconBrandGithub className="h-5 w-5 text-orange-600" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-900">
                      Profile Viewed
                    </div>
                    <div className="text-xs text-gray-500">
                      By Microsoft Recruiter
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-7 h-11 rounded-full border-2 border-[#800020]/20 flex items-start justify-center pt-2.5"
          >
            <div className="w-1 h-2.5 bg-[#800020]/60 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <Section className="bg-gradient-to-b from-gray-50 to-white border-y border-gray-100">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {stats.map((stat, index) => {
              const { count, ref } = useCounter(stat.value);
              return (
                <motion.div
                  key={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={scaleIn}
                  ref={ref}
                  className="text-center p-6 rounded-2xl bg-white/80 border border-gray-100 hover:border-[#800020]/10 hover:shadow-lg hover:shadow-[#800020]/5 transition-all duration-300"
                >
                  <div className="text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-br from-gray-900 to-gray-700 bg-clip-text text-transparent mb-2">
                    {count.toLocaleString()}
                    {stat.suffix}
                  </div>
                  <div className="text-gray-500 font-medium text-sm md:text-base">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Section>

      {/* Features Section */}
      <Section id="features">
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full mb-4"
            >
              <IconSparkles className="h-4 w-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-600">
                Powerful Features
              </span>
            </motion.div>
            <motion.h2
              variants={fadeInUp}
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
            >
              Everything You Need to
              <br />
              <span className="text-[#800020]">Succeed in Tech</span>
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-xl text-gray-600 max-w-2xl mx-auto"
            >
              From coding practice to job placement, we've got you covered at
              every step of your journey.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="group relative p-8 bg-white rounded-2xl border border-gray-200 hover:border-[#800020]/20 hover:shadow-xl hover:shadow-gray-200/50 hover:-translate-y-1 transition-all duration-300 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#800020]/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div
                  className={`relative h-14 w-14 ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:shadow-lg transition-all duration-300`}
                >
                  <feature.icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="relative text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="relative text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Section>

      {/* How It Works Section */}
      <Section
        id="how-it-works"
        className="bg-gradient-to-b from-gray-50 to-white"
      >
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 rounded-full mb-4"
            >
              <IconRocket className="h-4 w-4 text-green-600" />
              <span className="text-sm font-medium text-green-600">
                Simple Process
              </span>
            </motion.div>
            <motion.h2
              variants={fadeInUp}
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
            >
              How It <span className="text-[#800020]">Works</span>
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-xl text-gray-600 max-w-2xl mx-auto"
            >
              Four simple steps to transform your tech career
            </motion.p>
          </motion.div>

          <div className="relative">
            {/* Connection line */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gray-200 to-transparent" />

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
            >
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="relative"
                >
                  <div className="group bg-white rounded-2xl p-8 border border-gray-200 hover:border-[#800020]/15 hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300 relative z-10">
                    <div className="text-6xl font-bold text-[#800020]/10 group-hover:text-[#800020]/15 mb-4 transition-colors">
                      {step.number}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">{step.description}</p>
                  </div>
                  {index < steps.length - 1 && (
                    <div className="hidden lg:flex absolute top-1/2 -right-4 z-20">
                      <IconChevronRight className="h-8 w-8 text-gray-300" />
                    </div>
                  )}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </Section>

      {/* Companies Section */}
      <Section id="companies">
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center gap-2 px-4 py-2 bg-purple-50 rounded-full mb-4"
            >
              <IconBuilding className="h-4 w-4 text-purple-600" />
              <span className="text-sm font-medium text-purple-600">
                Top Employers
              </span>
            </motion.div>
            <motion.h2
              variants={fadeInUp}
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
            >
              Join Developers Hired at
              <br />
              <span className="text-[#800020]">Top Companies</span>
            </motion.h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="relative overflow-hidden"
          >
            <div className="flex animate-scroll gap-8">
              {[...companies, ...companies].map((company, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 px-8 py-4 bg-white rounded-xl border border-gray-200 hover:border-[#800020]/20 hover:shadow-md transition-all grayscale hover:grayscale-0 opacity-80 hover:opacity-100"
                >
                  <span className="text-xl font-bold text-gray-700">
                    {company}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="mt-16 grid md:grid-cols-3 gap-8"
          >
            <div className="text-center p-8 bg-gradient-to-br from-[#800020]/5 to-transparent rounded-2xl">
              <IconTarget className="h-12 w-12 text-[#800020] mx-auto mb-4" />
              <div className="text-3xl font-bold text-gray-900 mb-2">95%</div>
              <div className="text-gray-600">Placement Rate</div>
            </div>
            <div className="text-center p-8 bg-gradient-to-br from-blue-500/5 to-transparent rounded-2xl">
              <IconCertificate className="h-12 w-12 text-blue-500 mx-auto mb-4" />
              <div className="text-3xl font-bold text-gray-900 mb-2">
                12 LPA
              </div>
              <div className="text-gray-600">Average Package</div>
            </div>
            <div className="text-center p-8 bg-gradient-to-br from-green-500/5 to-transparent rounded-2xl">
              <IconDeviceLaptop className="h-12 w-12 text-green-500 mx-auto mb-4" />
              <div className="text-3xl font-bold text-gray-900 mb-2">
                30 Days
              </div>
              <div className="text-gray-600">Avg. Time to Hire</div>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Testimonials Section */}
      <Section id="testimonials" className="bg-gray-50">
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center gap-2 px-4 py-2 bg-orange-50 rounded-full mb-4"
            >
              <IconUsers className="h-4 w-4 text-orange-600" />
              <span className="text-sm font-medium text-orange-600">
                Success Stories
              </span>
            </motion.div>
            <motion.h2
              variants={fadeInUp}
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
            >
              What Our <span className="text-[#800020]">Users Say</span>
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-8"
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-white p-8 rounded-2xl border border-gray-200 hover:border-[#800020]/15 hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#800020]/5 to-transparent rounded-bl-3xl" />
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <IconStars key={star} className="h-5 w-5 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <IconQuote className="h-10 w-10 text-[#800020]/15 mb-2 -mt-2" />
                <p className="text-gray-700 text-lg mb-6 leading-relaxed relative">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-[#800020] to-[#a91d4a] flex items-center justify-center text-white font-bold shadow-lg shadow-[#800020]/20">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">
                      {testimonial.author}
                    </div>
                    <div className="text-sm text-gray-500">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Section>

      {/* CTA Section */}
      <Section>
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#800020] via-[#6b001a] to-[#5a0016] p-12 md:p-16 text-center shadow-2xl shadow-[#800020]/25"
          >
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10">
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                }}
              />
            </div>
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-white/5 rounded-full blur-3xl" />

            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
                Ready to Launch Your
                <br />
                Tech Career?
              </h2>
              <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                Join 50,000+ developers who have already transformed their
                careers with WorkOS. Start for free today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/signup">
                  <button className="group relative px-8 py-4 bg-white text-[#800020] rounded-xl font-semibold text-lg hover:bg-gray-50 transition-all shadow-xl flex items-center justify-center gap-2 overflow-hidden">
                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-[#800020]/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                    Get Started Free
                    <IconArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform relative z-10" />
                  </button>
                </Link>
                <Link href="/jobs">
                  <button className="px-8 py-4 bg-white/10 text-white rounded-xl font-semibold text-lg hover:bg-white/20 transition-all border border-white/20 flex items-center justify-center gap-2">
                    <IconBriefcase className="h-5 w-5" />
                    Browse Jobs
                  </button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 border-t border-gray-800">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Left side - Platform label and links */}
            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
              <span className="font-semibold text-white">Platform</span>
              <nav className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-400">
                <Link
                  href="/problems"
                  className="hover:text-white transition-colors"
                >
                  Practice Problems
                </Link>
                <Link
                  href="/assessment"
                  className="hover:text-white transition-colors"
                >
                  Skill Assessment
                </Link>
                <Link
                  href="/jobs"
                  className="hover:text-white transition-colors"
                >
                  Browse Jobs
                </Link>
                <Link
                  href="/github"
                  className="hover:text-white transition-colors"
                >
                  GitHub Integration
                </Link>
              </nav>
            </div>

            {/* Right side - Copyright */}
            <p className="text-gray-400 text-sm">
              © 2026 WorkOS. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Custom styles for scroll animation */}
      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}
