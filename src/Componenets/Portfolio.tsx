/* eslint-disable @next/next/no-img-element */
"use client";
import { useState, useEffect } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import Swal from "sweetalert2";
import {
  Code2,
  Database,
  Cloud,
  Shield,
  Briefcase,
  GraduationCap,
  Mail,
  Github,
  Linkedin,
  ExternalLink,
  Award,
  Sparkles,
  ChevronDown,
  Menu,
  X,
  Layout,
  Server,
  MapPin,
  Phone,
  Send,
  Instagram,
  MessageCircle,
  Download,
} from "lucide-react";

export default function Portfolio() {
  const [, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [formErrors, setFormErrors] = useState({
    email: "",
    message: "",
  });
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);
  // const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const navItems = [
    "Home",
    "About",
    "Skills",
    "Education",
    "Projects",
    "Experience",
    "Contact",
  ];

  const skills = [
    {
      name: "Frontend Development",
      icon: Layout,
      level: 95,
      color: "from-violet-500 to-purple-500",
    },
    {
      name: "Backend Development",
      icon: Server,
      level: 90,
      color: "from-purple-500 to-indigo-500",
    },
    {
      name: "Database Management",
      icon: Database,
      level: 88,
      color: "from-indigo-500 to-violet-500",
    },
    {
      name: "Cloud Architecture",
      icon: Cloud,
      level: 60,
      color: "from-violet-600 to-purple-600",
    },
    {
      name: "Java Programming Language",
      icon: Code2,
      level: 60,
      color: "from-violet-600 to-purple-600",
    },
    {
      name: "Git & Version Control",
      icon: Github,
      level: 70,
      color: "from-violet-600 to-purple-600",
    },
  ];

  const education = [
    {
      degree: "BACHELOR DEGREE",
      institution: "GIFT Autonomous",
      period: "2022 - 2026",
    },
    {
      degree: "HIGHER SECONDARY CERTIFICATE",
      institution: "Mohnsubudhi Higher Secondary School",
      period: "2020 - 2022",
    },
    {
      degree: "SECONDARY SCHOOL CERTIFICATE",
      institution: "Basudev High School",
      period: "2018 - 2020",
    },
  ];

  const projects = [
    {
      title: "Food Delivery Systems",
      description:
        "Built a frontend responsive online food delivery web application",
      tech: ["Next.js", "Tailwind", "HTML5", "JavaScript(ES6)"],
      gradient: "from-violet-600 to-purple-600",
    },
    {
      title: "Home Dell",
      description:
        "Built a scalable end-to-end E-Commerce platform with smooth data flow",
      tech: ["React", "Node.js", "MongoDB", "Redis"],
      gradient: "from-purple-600 to-indigo-600",
    },
    {
      title: "Secure API Gateway",
      description:
        "Implemented microservices architecture with OAuth2 and JWT authentication",
      tech: ["Spring Boot", "PostgreSQL", "Redis", "Docker"],
      gradient: "from-indigo-600 to-violet-600",
    },
  ];

  const experience = [
    {
      role: "MERN Full Stack Developer Intern",
      company: "Chatbot Solution Pvt Ltd",
      period: "Oct_2025 - Present",
      description:
        "Worked as a MERN Full Stack Developer, contributing to frontend, backend, and database development.",
    },
    {
      role: "Frontend Developer Intern",
      company: "Tchnoboot Pvt Ltd",
      period: "Jun_2024 - Jul_2024",
      description:
        "Building scalable, component-based user interfaces using modern web technologies.",
    },
    {
      role: "JAVA Training Interinship",
      company: "IIG Varsity",
      period: "Jul_2023  -  Aug_2023",
      description:
        "Gained hands-on experience in Java programming, object-oriented concepts.",
    },
  ];

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear errors when user types
    if (name === "email" || name === "message") {
      setFormErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = (): boolean => {
    let isValid = true;
    const errors = { email: "", message: "" };

    if (!formData.email || !/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = "Please provide a valid email!";
      isValid = false;
    }

    if (!formData.message.trim()) {
      errors.message = "Email and Message are required!";
      isValid = false;
    }

    setFormErrors(errors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) return;

    Swal.fire({
      title: "Message Sent!",
      text: "Thank you for contacting me. I will get back to you soon.",
      icon: "success",
      showConfirmButton: false,
      timer: 2000,
      timerProgressBar: true,
    });

    // Reset form
    setFormData({ name: "", email: "", message: "" });
    setFormErrors({ email: "", message: "" });
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map((item) => item.toLowerCase());
      const current = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [navItems]);

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();

    if (previous === undefined) return;

    if (latest > previous && latest > 100) {
      // scrolling DOWN
      setHidden(true);
    } else {
      // scrolling UP
      setHidden(false);
    }
  });

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <motion.nav
        variants={{
          visible: { y: 0 },
          hidden: { y: "-100%" },
        }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-md border-b shadow-2xl border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-2xl font-bold bg-linear-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent"
            >
              Somanath
            </motion.div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-white/70 hover:text-white transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>

            {/* Mobile Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-white"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-black/40 backdrop-blur-lg border-t border-white/10"
          >
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-3 text-white/70 hover:text-white hover:bg-white/5"
              >
                {item}
              </a>
            ))}
          </motion.div>
        )}
      </motion.nav>

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16"
      >
        {/* 3D Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              rotate: 360,
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute top-20 right-20 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              rotate: -360,
              scale: [1.2, 1, 1.2],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute bottom-20 left-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-center gap-2 mb-4"
              >
                <Sparkles className="w-5 h-5 text-yellow-400" />
                <span className="text-yellow-400 font-semibold">
                  Corporate IT Professional
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-5xl md:text-7xl font-bold mb-6"
              >
                <span className="bg-linear-to-r from-violet-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
                  Somanath Pradhan
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-xl md:text-2xl font-semibold text-white/80 mb-8"
              >
                Junior Software Engineer specializing in MERN Full-Stack
                Development
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex flex-wrap justify-center items-center gap-4"
              >
                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-linear-to-r from-violet-600 to-purple-600 text-white rounded-full font-semibold shadow-2xl hover:shadow-violet-500/50 transition-all"
                >
                  Get in Touch
                </motion.a>
                <motion.a
                  href="/resume.pdf"
                  download
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="
                  px-5 py-3 text-sm
                  md:px-8 md:py-4 md:text-base
                  bg-white/10 backdrop-blur-md text-white
                  rounded-full font-semibold
                  border-2 border-white/20
                  hover:bg-white/20 transition-all
                  flex items-center gap-2
                "
                >
                  Get Resume
                  <Download size={16} className="md:w-4.5 md:h-4.5" />
                </motion.a>
              </motion.div>
            </motion.div>

            {/* Right 3D Card */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              style={{ opacity, scale }}
              className="relative"
            >
              <motion.div
                animate={{
                  rotateY: [0, 10, 0, -10, 0],
                  rotateX: [0, 5, 0, -5, 0],
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative w-full aspect-square max-w-md mx-auto"
                style={{ transformStyle: "preserve-3d" }}
              >
                <div className="absolute inset-0 bg-linear-to-br from-violet-600 via-purple-600 to-indigo-600 rounded-3xl shadow-2xl border-2 border-white/20 backdrop-blur-xl overflow-hidden">
                  {/* Grid Pattern */}
                  <div className="absolute inset-0 opacity-20">
                    {[...Array(10)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute w-full h-px bg-white"
                        style={{ top: `${i * 10}%` }}
                      />
                    ))}
                    {[...Array(10)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute h-full w-px bg-white"
                        style={{ left: `${i * 10}%` }}
                      />
                    ))}
                  </div>

                  {/* Floating Icons */}
                  <motion.div
                    animate={{ y: [0, -20, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="absolute top-10 left-10 p-4 bg-white/10 backdrop-blur-md rounded-2xl"
                  >
                    <Code2 className="w-8 h-8 text-yellow-300" />
                  </motion.div>
                  <motion.div
                    animate={{ y: [0, 20, 0] }}
                    transition={{ duration: 3.5, repeat: Infinity }}
                    className="absolute top-10 right-10 p-4 bg-white/10 backdrop-blur-md rounded-2xl"
                  >
                    <Cloud className="w-8 h-8 text-yellow-300" />
                  </motion.div>
                  <motion.div
                    animate={{ y: [0, -15, 0] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="absolute bottom-10 left-10 p-4 bg-white/10 backdrop-blur-md rounded-2xl"
                  >
                    <Database className="w-8 h-8 text-yellow-300" />
                  </motion.div>
                  <motion.div
                    animate={{ y: [0, 15, 0] }}
                    transition={{ duration: 3.2, repeat: Infinity }}
                    className="absolute bottom-10 right-10 p-4 bg-white/10 backdrop-blur-md rounded-2xl"
                  >
                    <Shield className="w-8 h-8 text-yellow-300" />
                  </motion.div>

                  {/* Center Glow */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.5, 0.8, 0.5],
                      }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="w-32 h-32 bg-yellow-300/30 rounded-full blur-3xl"
                    />
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <ChevronDown className="w-8 h-8 text-white/50" />
        </motion.div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-linear-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">
                About Me
              </span>
            </h2>
          </motion.div>

          {/* Who I Am Content */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid md:grid-cols-2 gap-8 justify-center mb-20"
          >
            {/* Left - Text Content */}
            <div className="relative ">
              <div className="absolute inset-0 bg-linear-to-r from-violet-600 to-purple-600 rounded-3xl blur-xl opacity-20" />
              <div className="relative bg-white/5 backdrop-blur-md border-2 border-white/10 rounded-3xl p-8 hover:border-white/30 transition-all">
                <p
                  className="text-white/80 font-serif text-base md:text-lg leading-relaxed"
                  style={{ textAlign: "justify" }}
                >
                  My name is Somanath Pradhan, and I am a professional and
                  enthusiastic programmer. Currently, I am working as a MERN
                  Full Stack Developer Intern at Chatbot Solution Pvt. Ltd.,
                  where I build and contribute to full-stack web applications
                  using MongoDB, Express.js, React.js, and Node.js. I am a quick
                  learner with a strong self-learning attitude, passionate about
                  problem-solving, and always eager to explore and adopt new
                  technologies. I enjoy working across different layers of web
                  application development and take pride in building solutions
                  that are scalable, efficient, and impactful.
                </p>
              </div>
            </div>

            {/* Right - Profile Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative group flex items-center justify-center mx-auto"
            >
              <div className="absolute inset-0 bg-linear-to-r from-violet-600 via-purple-600 to-indigo-600 rounded-3xl blur-2xl opacity-40 group-hover:opacity-60 transition-opacity" />

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="relative overflow-hidden rounded-3xl border-4 border-white/20 shadow-2xl"
                style={{ width: "20rem", height: "20rem" }}
              >
                <img
                  src="somanath.jpg"
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-violet-900/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Award,
                title: "6+ Months",
                subtitle: "Experience",
                gradient: "from-violet-500 to-purple-500",
              },
              {
                icon: Briefcase,
                title: "2+ Projects",
                subtitle: "Completed",
                gradient: "from-purple-500 to-indigo-500",
              },
              {
                icon: GraduationCap,
                title: "7+ Certs",
                subtitle: "Professional",
                gradient: "from-indigo-500 to-violet-500",
              },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.05 }}
                className="relative group"
              >
                <div
                  className={`absolute inset-0 bg-linear-to-r ${stat.gradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-40 transition-opacity`}
                />
                <div className="relative bg-white/5 backdrop-blur-md border-2 border-white/10 rounded-3xl p-8 text-center hover:border-white/30 transition-all">
                  <stat.icon className="w-12 h-12 mx-auto mb-4 text-yellow-400" />
                  <h3 className="text-3xl font-bold text-white mb-2">
                    {stat.title}
                  </h3>
                  <p className="text-white/70">{stat.subtitle}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-linear-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">
                Technical Skills
              </span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative group"
              >
                <div
                  className={`absolute inset-0 bg-linear-to-r ${skill.color} rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity`}
                />
                <div className="relative bg-white/5 backdrop-blur-md border-2 border-white/10 rounded-2xl p-6 hover:border-white/30 transition-all">
                  <div className="flex items-center gap-4 mb-4">
                    <div
                      className={`p-3 rounded-xl bg-linear-to-br ${skill.color}`}
                    >
                      <skill.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-1">
                        {skill.name}
                      </h3>
                      <div className="flex justify-between text-sm text-white/70">
                        <span>Proficiency</span>
                        <span>{skill.level}%</span>
                      </div>
                    </div>
                  </div>
                  <div className="relative h-3 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      className={`absolute top-0 left-0 h-full bg-linear-to-r ${skill.color} rounded-full`}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-linear-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">
                Education
              </span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="relative group cursor-pointer"
              >
                <div
                  className={`absolute inset-0 bg-linear-to-r from-violet-600 to-purple-600 rounded-3xl blur-xl opacity-0 group-hover:opacity-40 transition-opacity`}
                />
                <div className="relative bg-white/5 backdrop-blur-md border-2 border-white/10 rounded-3xl p-6 h-full hover:border-white/30 transition-all">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-xl font-bold text-white">
                      {edu.degree}
                    </h3>
                    <ExternalLink className="w-5 h-5 text-white/50 group-hover:text-yellow-400 transition-colors" />
                  </div>
                  <p className="text-white/70 mb-6">{edu.institution}</p>
                  <div className="flex flex-wrap gap-2">
                    <span
                      className={`px-3 py-1 text-xs font-semibold bg-linear-to-r from-violet-600 to-purple-600 text-white rounded-full`}
                    >
                      {edu.period}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">
                Featured Projects
              </span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="relative group cursor-pointer"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-r ${project.gradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-40 transition-opacity`}
                />
                <div className="relative bg-white/5 backdrop-blur-md border-2 border-white/10 rounded-3xl p-6 h-full hover:border-white/30 transition-all">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-xl font-bold text-white">
                      {project.title}
                    </h3>
                    <ExternalLink className="w-5 h-5 text-white/50 group-hover:text-yellow-400 transition-colors" />
                  </div>
                  <p className="text-white/70 mb-6">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className={`px-3 py-1 text-xs font-semibold bg-gradient-to-r ${project.gradient} text-white rounded-full`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-10 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-linear-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">
                Work Experience
              </span>
            </h2>
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-linear-to-b from-violet-500 via-purple-500 to-indigo-500 hidden md:block" />

            {experience.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative mb-12 md:ml-20"
              >
                {/* Timeline Dot */}
                <div className="absolute -left-18 top-6 w-4 h-4 rounded-full bg-linear-to-r from-violet-500 to-purple-500 border-4 border-slate-900 hidden md:block" />

                <div className="relative group">
                  <div className="absolute inset-0 bg-linear-to-r from-violet-600 to-purple-600 rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity" />
                  <div className="relative bg-white/5 backdrop-blur-md border-2 border-white/10 rounded-2xl p-6 hover:border-white/30 transition-all">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                      <h3 className="text-2xl font-bold text-white">
                        {exp.role}
                      </h3>
                      <span className="text-yellow-400 font-semibold">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-violet-400 font-semibold mb-3">
                      {exp.company}
                    </p>
                    <p className="text-white/70">{exp.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-10 px-4 sm:px-6 lg:px-8 relative overflow-x-hidden"
      >
        <div className="max-w-7xl mx-auto">
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl flex  justify-center md:text-5xl font-bold mb-4">
              <span className="bg-linear-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">
                Contact With Me
              </span>
            </h2>
          </motion.div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left - Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative group w-full"
            >
              <div className="absolute inset-0 bg-linear-to-r from-violet-600 to-purple-600 rounded-3xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity" />
              <div className="relative bg-white/5 backdrop-blur-md border-2 border-white/10 rounded-3xl p-5 sm:p-6 md:p-8 hover:border-white/30 transition-all w-full">
                <p className="text-white/70 text-sm sm:text-base mb-6 leading-relaxed">
                  If you have any questions or concerns, please don&apos;t
                  hesitate to contact me. I am open to any work opportunities
                  that align with my skills and interests.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6 w-full">
                  {/* Name */}
                  <div>
                    <label className="block text-white font-semibold mb-2 text-sm sm:text-base">
                      Your Name:
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 text-sm sm:text-base bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-violet-400 transition-all"
                      placeholder="Enter your name"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-white font-semibold mb-2 text-sm sm:text-base">
                      Your Email:
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 text-sm sm:text-base bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-violet-400 transition-all"
                      placeholder="Enter your email"
                    />
                    {formErrors.email && (
                      <p className="text-red-400 text-sm mt-2">
                        {formErrors.email}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-white font-semibold mb-2 text-sm sm:text-base">
                      Your Message:
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={4}
                      className="w-full px-4 py-3 text-sm sm:text-base bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-violet-400 transition-all resize-none"
                      placeholder="Enter your message"
                    />
                    {formErrors.message && (
                      <p className="text-red-400 text-sm mt-2">
                        {formErrors.message}
                      </p>
                    )}
                  </div>

                  {/* Submit */}
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-3 sm:py-4 text-sm sm:text-base bg-linear-to-r from-pink-500 to-purple-600 text-white rounded-2xl font-semibold shadow-2xl hover:shadow-pink-500/50 transition-all flex items-center justify-center gap-2"
                  >
                    SEND MESSAGE
                    <Send size={18} className="sm:size-5" />
                  </motion.button>
                </form>
              </div>
            </motion.div>

            {/* Right - Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative w-full"
            >
              <div className="relative space-y-6 w-full">
                {/* Contact Details */}
                {[
                  {
                    icon: Mail,
                    label: "pradhansomanath562@gmail.com",
                    href: "mailto:pradhansomanath562@gmail.com",
                  },
                  {
                    icon: Phone,
                    label: "+91 8018464867",
                    href: "tel:+918018464867",
                  },
                  {
                    icon: MapPin,
                    label: "Cuttack, Odisha, India",
                    href: "#",
                  },
                ].map((contact, index) => (
                  <motion.a
                    key={index}
                    href={contact.href}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    whileHover={{ x: 10 }}
                    className="relative group flex items-center gap-4 p-4 sm:p-6 bg-white/5 backdrop-blur-md border-2 border-white/10 rounded-2xl hover:border-white/30 transition-all w-full overflow-hidden"
                  >
                    <div className="p-3 bg-linear-to-br from-violet-600 to-purple-600 rounded-xl">
                      <contact.icon className="w-5 sm:w-6 h-5 sm:h-6 text-white" />
                    </div>
                    <p className="text-white font-medium text-sm sm:text-base break-all">
                      {contact.label}
                    </p>
                  </motion.a>
                ))}

                {/* Social Media Icons */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="relative group p-4 sm:p-6 bg-white/5 backdrop-blur-md border-2 border-white/10 rounded-2xl hover:border-white/30 transition-all w-full"
                >
                  <div className="flex items-center justify-center gap-3 sm:gap-4 flex-wrap">
                    {[
                      {
                        icon: Github,
                        href: "https://github.com",
                        label: "GitHub",
                      },
                      {
                        icon: Linkedin,
                        href: "https://linkedin.com",
                        label: "LinkedIn",
                      },
                      {
                        icon: MessageCircle,
                        href: "https://wa.me/qr/2JSM2FWNTNPVI1",
                        label: "Whatsapp",
                      },
                      {
                        icon: Instagram,
                        href: "https://www.instagram.com/_.man_.of_.heart_.09",
                        label: "Instagram",
                      },
                      {
                        icon: Mail,
                        href: "mailto:pradhansomanath562@gmail.com",
                        label: "Email",
                      },
                    ].map((social, index) => (
                      <motion.a
                        key={index}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ y: -5, scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-4 sm:p-5 bg-linear-to-br from-slate-700 to-slate-800 hover:from-violet-600 hover:to-purple-600 rounded-full transition-all shadow-lg"
                        title={social.label}
                      >
                        <social.icon className="w-5 sm:w-6 h-5 sm:h-6 text-white" />
                      </motion.a>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-white/10">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-white/50">
            © Developer portfolio by <b>Somanath Pradhan</b>.
          </p>
        </div>
      </footer>
    </div>
  );
}
