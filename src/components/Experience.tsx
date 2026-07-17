"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  SiNextdotjs,
  SiApachekafka,
  SiApachespark,
  SiInfluxdb,
  SiGrafana,
  SiDocker,
  SiMysql,
  SiPython,
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiFirebase,
  SiGit,
  SiGithub,
} from "react-icons/si";

const techIcons: Record<string, React.ElementType> = {
  "Next.js": SiNextdotjs,
  Kafka: SiApachekafka,
  Spark: SiApachespark,
  InfluxDB: SiInfluxdb,
  Grafana: SiGrafana,
  Docker: SiDocker,
  MySQL: SiMysql,
  Python: SiPython,
  React: SiReact,
  TypeScript: SiTypescript,
  "Tailwind CSS": SiTailwindcss,
  Firebase: SiFirebase,
  Git: SiGit,
  GitHub: SiGithub,
};

interface Experience {
  company: string;
  role: string;
  duration: string;
  description: string;
  contributions?: string[];
  techStack: string[];
  logo: string;
}

const experiences: Experience[] = [
  {
    company: "Ukshati Technologies Pvt. Ltd.",
    role: "Software Development Intern",
    duration: "June 2026 \u2014 Present",
    description:
      "Developing an ERP-based Condition-Based Monitoring (CBM) platform for Industrial IoT using Apache Kafka, Spark, InfluxDB, Grafana, Docker, MySQL, and Next.js. Building AI-powered analytics for predictive maintenance and real-time machine monitoring.",
    techStack: [
      "Next.js",
      "Kafka",
      "Spark",
      "InfluxDB",
      "Grafana",
      "Docker",
      "MySQL",
      "Python",
    ],
    logo: "/images/ukshati.jpg",
  },
  {
    company: "Innovex Student Developer Community (ISDC)",
    role: "Open Source Contributor",
    duration: "2026 \u2014 Present",
    description:
      "Contributed to real-world open-source projects by developing production-ready features, improving user interfaces, collaborating through GitHub workflows, and working with modern web technologies.",
    contributions: [
      "Contributed to the development of the Sahyadri Placement Management System",
      "Developed features for the client project Tandoor Restaurant Website",
    ],
    techStack: [
      "Next.js",
    
      "TypeScript",
      "Tailwind CSS",
      "Firebase",
      "Git",
      "GitHub",
    ],
    logo: "/images/isdc.png",
  },
];

function useReducedMotion() {
  const [prefersReduced, setPrefersReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return prefersReduced;
}

function ParticleBackground() {
  const [particles, setParticles] = useState<
    Array<{
      id: number;
      x: number;
      y: number;
      size: number;
      duration: number;
      delay: number;
      opacity: number;
    }>
  >([]);
  const reduced = useReducedMotion();

  useEffect(() => {
    setParticles(
      Array.from({ length: 30 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1,
        duration: Math.random() * 10 + 10,
        delay: Math.random() * 5,
        opacity: Math.random() * 0.4 + 0.1,
      }))
    );
  }, []);

  if (particles.length === 0) return null;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-cyan-400"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
          }}
          animate={
            reduced
              ? {}
              : {
                  y: [0, -30, 0],
                  opacity: [p.opacity, p.opacity * 0.3, p.opacity],
                }
          }
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

function useTilt(ref: React.RefObject<HTMLDivElement | null>) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: y * -8, y: x * 8 });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setTilt({ x: 0, y: 0 });
    setHovered(false);
  }, []);

  const handleMouseEnter = useCallback(() => setHovered(true), []);

  return { tilt, hovered, handleMouseMove, handleMouseLeave, handleMouseEnter };
}

function LogoContainer({ src }: { src: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [hovered, setHovered] = useState(false);
  const reduced = useReducedMotion();

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setRotateX(y * -15);
    setRotateY(x * 15);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setRotateX(0);
    setRotateY(0);
    setHovered(false);
  }, []);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0, rotate: -180 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: reduced
          ? "none"
          : `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
      }}
      className="relative w-32 h-20 md:w-40 md:h-24 rounded-2xl bg-white border border-cyan-400/30 shadow-[0_0_40px_rgba(34,211,238,0.1)] flex items-center justify-center cursor-pointer group mx-auto overflow-hidden"
    >
      <motion.div
        className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-400/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        animate={hovered ? { scale: 1.1 } : { scale: 1 }}
      />
      <motion.div
        className="absolute -inset-[3px] rounded-2xl bg-gradient-to-r from-white/40 via-white/80 to-white/40 opacity-20 group-hover:opacity-40 transition-opacity duration-500 -z-10"
        animate={{ rotate: 360 }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        animate={reduced ? {} : { y: [0, -5, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="flex items-center justify-center w-full h-full"
      >
        {hovered && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute inset-0 rounded-2xl bg-cyan-400/20 blur-3xl"
          />
        )}
        {hovered && (
          <>
            {Array.from({ length: 8 }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0, 1.5, 0],
                  x: [0, (Math.random() - 0.5) * 60],
                  y: [0, (Math.random() - 0.5) * 60],
                }}
                transition={{ duration: 1.2, delay: i * 0.1, ease: "easeOut" }}
                className="absolute w-1.5 h-1.5 rounded-full bg-cyan-300"
              />
            ))}
          </>
        )}
        <Image
          src={src}
          alt="company logo"
          width={100}
          height={50}
          className="w-5/6 h-5/6 object-contain"
        />
      </motion.div>
      <motion.div
        className="absolute -inset-1.5 rounded-2xl border border-cyan-400/10"
        animate={reduced ? {} : { opacity: [0.2, 0.6, 0.2], scale: [1, 1.05, 1] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      />
    </motion.div>
  );
}

function TechBadge({ tech, index }: { tech: string; index: number }) {
  const Icon = techIcons[tech];
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.3, y: 15 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay: index * 0.07, ease: "backOut" }}
      whileHover={{ y: -4, scale: 1.1 }}
      className="group relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-400/20 text-cyan-300 text-xs font-medium overflow-hidden cursor-default"
    >
      <motion.span
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
        animate={{ x: ["-100%", "100%"] }}
        transition={{ repeat: Infinity, duration: 2.5, ease: "linear", delay: index * 0.15 }}
      />
      {Icon && <Icon className="relative z-10 text-xs drop-shadow-[0_0_4px_rgba(34,211,238,0.4)]" />}
      <span className="relative z-10">{tech}</span>
    </motion.span>
  );
}

function BeamEnergyParticles() {
  const reduced = useReducedMotion();
  if (reduced) return null;
  return (
    <>
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-cyan-300 shadow-[0_0_6px_rgba(34,211,238,0.8)]"
          animate={{
            top: ["-5%", "105%"],
            opacity: [0, 1, 0.5, 1, 0],
          }}
          transition={{
            duration: 2.5 + i * 0.4,
            repeat: Infinity,
            delay: i * 0.6,
            ease: "linear",
          }}
        />
      ))}
    </>
  );
}

function ConnectorDot({ isLeft }: { isLeft: boolean }) {
  const reduced = useReducedMotion();
  if (reduced) return null;
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.5 }}
      className={`absolute top-[calc(2.5rem+7px)] z-10 ${
        isLeft ? "right-[calc(50%+20px)]" : "left-[calc(50%+20px)]"
      }`}
    >
      <motion.div
        className="w-2 h-2 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.7)]"
        animate={{
          x: isLeft ? [0, 40, 0] : [0, -40, 0],
          opacity: [1, 0.3, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </motion.div>
  );
}

function ExperienceCard({
  exp,
  index,
  isLeft,
}: {
  exp: Experience;
  index: number;
  isLeft: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { tilt, hovered, handleMouseMove, handleMouseLeave, handleMouseEnter } = useTilt(cardRef);
  const reduced = useReducedMotion();

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, x: isLeft ? -80 : 80, y: 50 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: reduced
          ? "none"
          : `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
      }}
      className="relative bg-white/[0.02] backdrop-blur-2xl rounded-3xl border border-white/[0.06] p-4 md:p-5 shadow-lg transition-shadow duration-500 group/card"
    >
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-cyan-500/[0.03] to-blue-500/[0.03] pointer-events-none" />

      <div
        className={`absolute inset-0 rounded-3xl opacity-0 group-hover/card:opacity-100 transition-opacity duration-700 pointer-events-none ${
          isLeft ? "bg-gradient-to-r" : "bg-gradient-to-l"
        } from-cyan-400/[0.03] to-transparent`}
      />

      <motion.div
        className="absolute -inset-[1px] rounded-3xl opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: "linear-gradient(90deg, rgba(34,211,238,0.3), rgba(59,130,246,0.3), rgba(34,211,238,0.3))",
          backgroundSize: "200% 100%",
          mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          maskComposite: "exclude",
          WebkitMaskComposite: "xor",
          padding: "1px",
        }}
      >
        <motion.div
          className="w-full h-full rounded-3xl"
          animate={{ backgroundPosition: ["0% 0%", "100% 0%"] }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        />
      </motion.div>

      <motion.div
        className="absolute -inset-1 rounded-3xl opacity-0 group-hover/card:opacity-100 blur-xl transition-opacity duration-500 pointer-events-none"
        style={{
          background: "linear-gradient(135deg, rgba(34,211,238,0.1), rgba(59,130,246,0.05))",
        }}
      />

      <div className="flex justify-center mb-3">
        <LogoContainer src={exp.logo} />
      </div>

      <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-2 mb-2"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          <span className="inline-block px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-300 text-xs font-medium tracking-wide">
            {exp.duration}
          </span>
        </motion.div>

        <motion.h3
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-lg md:text-xl font-bold text-[var(--text-primary)] mb-0.5 group-hover/card:text-transparent group-hover/card:bg-gradient-to-r group-hover/card:from-cyan-300 group-hover/card:to-blue-400 group-hover/card:bg-clip-text transition-all duration-300"
        >
          {exp.company}
        </motion.h3>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-cyan-400/70 text-xs font-medium mb-2"
        >
          {exp.role}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-[var(--text-secondary)] text-xs leading-relaxed mb-3"
        >
          {exp.description}
        </motion.p>

        {exp.contributions && exp.contributions.length > 0 && (
          <motion.ul
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.55 }}
            className="space-y-1 mb-3"
          >
            {exp.contributions.map((item, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 + i * 0.12, ease: "easeOut" }}
                className="flex items-start gap-1.5 text-xs text-[var(--text-secondary)]"
              >
                <span className="text-cyan-400 shrink-0 drop-shadow-[0_0_4px_rgba(34,211,238,0.4)]">&#10003;</span>
                {item}
              </motion.li>
            ))}
          </motion.ul>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7 }}
          className="flex flex-wrap gap-1.5"
        >
          {exp.techStack.map((tech, i) => (
            <TechBadge key={tech} tech={tech} index={i} />
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative bg-[var(--bg-primary)] py-24 px-6 lg:px-8 transition-colors duration-300 overflow-hidden"
    >
      <ParticleBackground />

      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-cyan-500/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div
        className="absolute inset-0 opacity-[0.015] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(34,211,238,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-24"
        >
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="inline-block px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-300 text-xs font-medium tracking-[2px] uppercase mb-4"
          >
            Career Journey
          </motion.span>
          <h2 className="text-4xl md:text-6xl font-bold text-[var(--text-primary)]">
            Professional{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
          <p className="mt-4 text-[var(--text-secondary)] text-lg max-w-2xl mx-auto">
            Building real-world software, contributing to open source, and
            growing through hands-on industry experience.
          </p>
          <div className="w-28 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mt-6 rounded-full" />
        </motion.div>

        <div className="relative">
          <motion.div
            initial={reduced ? {} : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.8, ease: "easeOut" }}
            style={{ transformOrigin: "top center" }}
            className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px]"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400/60 via-cyan-400/80 via-cyan-400/60 to-transparent" />
            <div className="absolute inset-0 w-[10px] -left-[4px] bg-gradient-to-b from-transparent via-cyan-400/10 via-cyan-400/20 via-cyan-400/10 to-transparent blur-[8px]" />
            <BeamEnergyParticles />
          </motion.div>

          {experiences.map((exp, index) => {
            const isLeft = index % 2 === 0;
            return (
              <div
                key={index}
                className="relative flex items-start mb-32 last:mb-0 max-md:flex-col max-md:items-center max-md:mb-16"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.15, type: "spring", stiffness: 200 }}
                  className="absolute left-1/2 -translate-x-1/2 z-20 max-md:left-8"
                  style={{ top: "2.5rem" }}
                >
                  <motion.div
                    className="w-6 h-6 rounded-full bg-cyan-400 shadow-[0_0_25px_rgba(34,211,238,0.7)] flex items-center justify-center"
                    animate={
                      reduced
                        ? {}
                        : {
                            boxShadow: [
                              "0 0 20px rgba(34,211,238,0.6)",
                              "0 0 45px rgba(34,211,238,0.9)",
                              "0 0 20px rgba(34,211,238,0.6)",
                            ],
                          }
                    }
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <div className="w-2 h-2 rounded-full bg-white" />
                  </motion.div>
                  <motion.div
                    className="absolute -inset-3 rounded-full border-2 border-cyan-400/30"
                    animate={reduced ? {} : { scale: [1, 1.4, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut" }}
                  />
                </motion.div>

                {!reduced && (
                  <>
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.25, ease: "easeOut" }}
                      style={{
                        transformOrigin: isLeft ? "right center" : "left center",
                        top: "calc(2.5rem + 11px)",
                      }}
                      className={`absolute h-[2px] max-md:hidden ${
                        isLeft
                          ? "right-1/2 left-[calc(50%-120px)] bg-gradient-to-l from-cyan-400/50 via-cyan-400/30 to-transparent"
                          : "left-1/2 right-[calc(50%-120px)] bg-gradient-to-r from-transparent via-cyan-400/30 to-cyan-400/50"
                      }`}
                    />
                    <ConnectorDot isLeft={isLeft} />
                  </>
                )}

                <div
                  className={`w-1/2 max-md:w-full max-md:pl-16 max-md:pr-4 ${
                    isLeft ? "pr-10 lg:pr-16" : "pl-10 lg:pl-16"
                  }`}
                >
                  {isLeft && <ExperienceCard exp={exp} index={index} isLeft />}
                </div>

                <div
                  className={`w-1/2 max-md:w-full max-md:pl-16 max-md:pr-4 max-md:mt-8 ${
                    isLeft ? "pl-10 lg:pl-16" : "pr-10 lg:pr-16"
                  }`}
                >
                  {!isLeft && (
                    <ExperienceCard exp={exp} index={index} isLeft={false} />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
