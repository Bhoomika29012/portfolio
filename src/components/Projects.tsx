"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    title: " Plant Gaurd-Plant Disease Detection System",
    description:
      "Deep Learning based system for detecting and classifying plant diseases across 38 categories with high accuracy.",
    image: "/images/plant-disease.jpg",
    github: "https://github.com/Bhoomika29012/plant-diseases.git",
    technologies: [
      "Python",
      "TensorFlow",
      "Keras",
      "OpenCV",
      "NumPy",
      "Streamlit",
    ],
  },

  {
    title: "CyberSentinel - AI Phishing Detection",
    description:
      "AI-powered cybersecurity system that detects phishing attacks from URLs, SMS messages and QR codes in real time.",
    image: "/images/phishing.jpg",
    github: "https://github.com/Bhoomika29012/Major-Project.git",
    technologies: [
      "Python",
      "FastAPI",
      "Scikit-Learn",
      "OpenCV",
      "React",
      "JavaScript",
    ],
  },

  {
    title: "Digital Business Management Website",
    description:
      "Full-stack web application for product ordering and service booking with authentication and MongoDB integration.",
    image: "/images/business-management.jpg",
    github: "https://github.com/yourusername/project3",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
    ],
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-[var(--bg-primary)] py-24 px-6 lg:px-8 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <div className="text-center mb-16">

          <h2 className="text-4xl md:text-6xl font-bold text-[var(--text-primary)]">
            Projects
          </h2>

          <p className="mt-4 text-cyan-400 text-lg md:text-xl">
            
          </p>

          <div className="w-28 h-1 bg-cyan-400 mx-auto mt-6 rounded-full"></div>

        </div>

        {/* Project Cards */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">

          {projects.map((project, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.2,
              }}
              whileHover={{
                y: -10,
              }}
              className="overflow-hidden rounded-3xl bg-white/5 border border-[var(--border-color)] hover:border-cyan-400 transition-all duration-500 backdrop-blur-sm"
            >

              {/* Project Image */}

              <div className="relative h-56 overflow-hidden">

                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover hover:scale-110 transition duration-700"
                />

              </div>

              {/* Content */}

              <div className="p-6">

                <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-3">
                  {project.title}
                </h3>

                <p className="text-[var(--text-secondary)] leading-relaxed mb-5">
                  {project.description}
                </p>

                {/* Technologies */}

                <div className="flex flex-wrap gap-2 mb-6">

                  {project.technologies.map((tech, i) => (

                    <span
                      key={i}
                      className="px-3 py-1 rounded-full text-sm bg-cyan-500/10 border border-[var(--border-accent)] text-cyan-300"
                    >
                      {tech}
                    </span>

                  ))}

                </div>

                {/* GitHub Button */}

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 w-full py-3 rounded-xl border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-black transition-all duration-300 font-semibold"
                >
                  <FaGithub />
                  GitHub
                </a>

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}