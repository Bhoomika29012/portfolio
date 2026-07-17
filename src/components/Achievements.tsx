"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Laptop, ScrollText } from "lucide-react";

const hackathons = [
  {
    title: "TOP 30 NATIONAL HACKATHON FINALIST",
    year: "2025",
    image: "/images/hack1.jpg",
    description:
      "TOP 30 Finalist at AInnovation 2025_II – Code4Bharat for building ALLABLE, an AI-powered accessibility assistant for inclusive digital experiences.",
  },
  {
    title: "DEVHOST 36 HOURS HACKATHON",
    year: "2025",
    image: "/images/hack2.jpg",
    description:
      "Developed an AI-powered Conversational Travel Planning Assistant at DevHost 2025, a 36-hour hackathon organized by SOSC..",
  },
  {
    title: "TOP 11 FINALIST – VEXSTORM'26 AI & DATA INNOVATION HACKATHON",
    year: "2026",
    image: "/images/hack3.jpg",
    description:
      "Selected among the Top 11 finalist teams at VexStorm'26 for developing VERDEXA, an AI-powered application security analysis platform that combines SAST and DAST techniques to identify vulnerabilities and enhance software security.",
  },

   {
  title: "TOP 10 FINALIST – PROTOTHON 2026",
  year: "2026",
  image: "/images/hack4.jpg",
  description:
    "Top 10 Finalist at Protothon 2026 for building an AI-powered Autonomous Issue-to-Pull Request Development System that automates software development workflows.",
},


  {
    title: "1ST PLACE WINNER – HACKVERSE HACKATHON",
    year: "2025",
    image: "/images/hack5.jpg",
    description:
      "Secured 1st Place at HackVerse Hackathon for developing an AI-powered Mental Health Companion, designed to provide emotional support, personalized guidance, and mental wellness assistance through intelligent conversational interactions.",
  },
];

const certificatesTop = [
 
  {
    title: "Database & SQL",
    image: "/images/sql.jpg",
  },
  {
    title: "Data Science",
    image: "/images/datascince.jpg",
  },
  {
    title: "Full Stack Development",
    image: "/images/fullstack.jpg",
  },
  {
    title: "Artificial Intelligence Foundation Certi cation",
    image: "/images/ai.jpg",
  }];
  const certificatesBottom = [
  {
    title: "NPTEL Health Care",
    image: "/images/nptel.jpg",
  },
  {
    title: "Introduction to Deep Learning",
    image: "/images/deeplean.jpg",
  },

  // duplicate for smooth loop
  {
    title: "Postman API Fundamentals Certification",
    image: "/images/postman.jpg",


  },
  {
    title: "Introduction to Natural Language Processing",
    image: "/images/nlp.jpg",
  },
];


export default function Achievements() {
  const [active, setActive] = useState("hackathons");
  const [selectedCert, setSelectedCert] = useState<any>(null);
  const [selectedChessImage, setSelectedChessImage] = useState<string | null>(null);

  useEffect(() => {
    const sections = ["hackathons", "chess", "certifications"];
    const observers: IntersectionObserver[] = [];

    sections.forEach((key) => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActive(key);
          }
        },
        { threshold: 0.2 }
      );
      const el = document.getElementById(`section-${key}`);
      if (el) observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="achievements"
      className="bg-[var(--bg-primary)] py-24 px-4 md:px-8 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <div className="text-center mb-14">

          <h2 className="text-4xl md:text-6xl font-bold text-[var(--text-primary)]">
            Achievements &
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {" "}Certifications
            </span>
          </h2>

          <p className="text-[var(--text-secondary)] mt-4">
            Milestones that shaped my journey.
          </p>

          <div className="w-24 h-1 bg-cyan-400 mx-auto mt-5 rounded-full"></div>

        </div>

        {/* Top Tabs */}

        <div className="flex flex-wrap justify-center gap-6 mb-16">

          <button
            onClick={() => scrollToSection("section-hackathons")}
            className={`w-48 h-40 rounded-3xl border transition-all flex flex-col items-center justify-center
            ${
              active === "hackathons"
                ? "border-cyan-400 text-cyan-400 shadow-[0_0_25px_rgba(34,211,238,0.3)]"
                : "border-[var(--border-color)] text-[var(--text-primary)]"
            } bg-[var(--bg-card)]`}
          >
            <div className="mb-2 text-cyan-400">
              <Laptop size={48} strokeWidth={1.5} />
            </div>
            <h3 className="text-2xl font-semibold">
              Hackathons
            </h3>
          </button>

          <button
            onClick={() => scrollToSection("section-chess")}
            className={`w-48 h-40 rounded-3xl border transition-all flex flex-col items-center justify-center
            ${
              active === "chess"
                ? "border-cyan-400 text-cyan-400 shadow-[0_0_25px_rgba(34,211,238,0.3)]"
                : "border-[var(--border-color)] text-[var(--text-primary)]"
            } bg-[var(--bg-card)]`}
          >
            <div className="mb-2 text-cyan-400">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12 mx-auto">
                <path d="M12 2a2.5 2.5 0 0 0-2.5 2.5c0 .68.27 1.29.7 1.74-.9.64-1.5 1.52-1.5 2.76 0 1.16.52 2.03 1.3 2.63-.5.32-.86.75-1.04 1.24a4.08 4.08 0 0 0-.46 1.13H6v2h12v-2h-2.5a4.08 4.08 0 0 0-.46-1.13c-.18-.49-.54-.92-1.04-1.24.78-.6 1.3-1.47 1.3-2.63 0-1.24-.6-2.12-1.5-2.76.43-.45.7-1.06.7-1.74A2.5 2.5 0 0 0 12 2z" />
                <rect x="5" y="19" width="14" height="2" rx="1" />
                <rect x="7" y="21" width="10" height="1.5" rx="0.5" />
              </svg>
            </div>
            <h3 className="text-2xl font-semibold">
              Chess
            </h3>
          </button>

          <button
            onClick={() => scrollToSection("section-certifications")}
            className={`w-48 h-40 rounded-3xl border transition-all flex flex-col items-center justify-center
            ${
              active === "certifications"
                ? "border-cyan-400 text-cyan-400 shadow-[0_0_25px_rgba(34,211,238,0.3)]"
                : "border-[var(--border-color)] text-[var(--text-primary)]"
            } bg-[var(--bg-card)]`}
          >
            <div className="mb-2 text-cyan-400">
              <ScrollText size={48} strokeWidth={1.5} />
            </div>
            <h3 className="text-2xl font-semibold">
              Certifications
            </h3>
          </button>

        </div>

        {/* Hackathons */}

          <div id="section-hackathons" className="space-y-24">

            {hackathons.map((item, index) => (

              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  x: index % 2 === 0 ? -100 : 100,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                whileHover={{ y: -6 }}
                className={`
                  grid lg:grid-cols-2 gap-14 items-center
                  p-6 rounded-2xl transition-all duration-500
                  hover:shadow-[0_0_35px_rgba(34,211,238,0.15)]
                  group
                  ${index % 2 !== 0 ? "lg:[&>*:first-child]:order-2" : ""}
                `}
              >

                {/* Image */}

                <div className="flex items-center justify-center">
                  <div className="bg-[var(--bg-card)] border border-[var(--border-accent)] rounded-2xl p-6 shadow-lg shadow-cyan-500/5">
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={200}
                      height={200}
                      className="w-[99%] h-auto rounded-xl transition-transform duration-500 group-hover:scale-105 mx-auto"
                    />
                  </div>
                </div>

                {/* Details */}

                <div className="space-y-5">

                  <span className="inline-block px-5 py-2.5 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 text-cyan-300 text-sm font-medium tracking-wide shadow-sm shadow-cyan-500/10">
                    {item.year}
                  </span>

                  <h3 className="text-4xl md:text-5xl font-bold text-[var(--text-primary)] leading-tight">
                    {item.title}
                  </h3>

                  <div className="w-16 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"></div>

                  <p className="text-[var(--text-secondary)] text-lg leading-[1.8] max-w-xl">
                    {item.description}
                  </p>

                </div>

              </motion.div>

            ))}

          </div>

<section id="section-chess" className="relative overflow-hidden">

  {/* Background */}

  <div className="absolute inset-0 opacity-10 pointer-events-none">

    <div className="absolute left-0 top-10 text-[200px] text-cyan-400">
      ♔
    </div>

    <div className="absolute right-0 top-20 text-[180px] text-cyan-400">
      ♞
    </div>

    <div className="absolute bottom-0 left-1/2 text-[180px] text-cyan-400">
      ♛
    </div>

  </div>

  {/* Heading */}

  <div className="text-center mb-20">

    <p className="text-cyan-400 tracking-[4px] uppercase text-sm">
      Achievements On & Off The Board
    </p>

    <h2 className="text-5xl md:text-7xl font-bold text-[var(--text-primary)] mt-4">

      My Chess{" "}

      <span className="text-cyan-400">
        Journey
      </span>

    </h2>

    <p className="text-[var(--text-secondary)] mt-5 text-lg">
      Every Move. Every Match. Every Milestone.
    </p>

  </div>

  <div className="space-y-16">

    {/* 01 */}

    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="grid lg:grid-cols-[100px_1fr] gap-6"
    >

      <div className="flex flex-col items-center">

        <div className="w-20 h-20 rounded-full border-4 border-cyan-400 flex items-center justify-center text-3xl font-bold text-[var(--text-primary)]">
          01
        </div>

        <div className="w-[2px] flex-1 bg-cyan-500/30 mt-4"></div>

      </div>

      <div className="bg-[var(--bg-card)] border border-[var(--border-accent)] rounded-3xl overflow-hidden">

        <div className="grid lg:grid-cols-2">

          <div className="cursor-pointer overflow-hidden" onClick={() => setSelectedChessImage("/images/chess1.jpg")}>
            <img
              src="/images/chess1.jpg"
              className="w-full h-full object-contain bg-[var(--bg-primary)] transition-transform duration-500 hover:scale-105"
            />
          </div>

          <div className="p-8">

            <span className="px-4 py-2 rounded-full bg-cyan-500/20 text-cyan-300">
              🏆 TEAM CHAMPIONS
            </span>

            <h3 className="text-4xl font-bold text-[var(--text-primary)] mt-6">
              VTU Bengaluru Division Chess Championship
            </h3>

            <p className="text-[var(--text-secondary)] mt-5">
              Part of the Sahyadri Girls Chess Team that emerged as Champions in the VTU Rest of Bengaluru Division Chess Championship.
            </p>

            <p className="text-cyan-400 mt-5">
              July 2024
            </p>

            <div className="grid grid-cols-3 gap-3 mt-8">
              <div className="overflow-hidden rounded-xl shadow-lg shadow-cyan-500/10 group cursor-pointer" onClick={() => setSelectedChessImage("/images/chess2.jpg")}>
                <img src="/images/chess2.jpg" className="w-full h-full object-cover aspect-square transition-transform duration-500 group-hover:scale-110" />
              </div>
              <div className="overflow-hidden rounded-xl shadow-lg shadow-cyan-500/10 group cursor-pointer" onClick={() => setSelectedChessImage("/images/chess3.jpg")}>
                <img src="/images/chess3.jpg" className="w-full h-full object-cover aspect-square transition-transform duration-500 group-hover:scale-110" />
              </div>
              <div className="overflow-hidden rounded-xl shadow-lg shadow-cyan-500/10 group cursor-pointer" onClick={() => setSelectedChessImage("/images/chess4.jpg")}>
                <img src="/images/chess4.jpg" className="w-full h-full object-cover aspect-square transition-transform duration-500 group-hover:scale-110" />
              </div>
            </div>

          </div>

        </div>

      </div>

    </motion.div>

    {/* 02 */}

    <motion.div
      initial={{ opacity: 0, x: -80 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="grid lg:grid-cols-[100px_1fr] gap-6"
    >

      <div className="flex flex-col items-center">

        <div className="w-20 h-20 rounded-full border-4 border-blue-500 flex items-center justify-center text-3xl font-bold text-[var(--text-primary)]">
          02
        </div>

        <div className="w-[2px] flex-1 bg-blue-500/30 mt-4"></div>

      </div>

      <div className="bg-[var(--bg-card)] border border-blue-500/20 rounded-3xl overflow-hidden">

        <div className="grid lg:grid-cols-2">

          <div className="p-8">

            <span className="px-4 py-2 rounded-full bg-blue-500/20 text-blue-300">
              ♟️ NATIONAL LEVEL
            </span>

            <h3 className="text-4xl font-bold text-[var(--text-primary)] mt-6">
              National Level Chess Competition
            </h3>

            <p className="text-[var(--text-secondary)] mt-5">
              Secured First Place at the Vidyabharathi National Level Chess Championship held in Assam
            </p>

            <div className="grid grid-cols-2 gap-3 mt-8">
              <div className="overflow-hidden rounded-xl shadow-lg shadow-blue-500/10 group cursor-pointer" onClick={() => setSelectedChessImage("/images/national2.jpg")}>
                <img src="/images/national2.jpg" className="w-full h-full object-cover aspect-square transition-transform duration-500 group-hover:scale-110" />
              </div>
              <div className="overflow-hidden rounded-xl shadow-lg shadow-blue-500/10 group cursor-pointer" onClick={() => setSelectedChessImage("/images/national3.jpg")}>
                <img src="/images/national3.jpg" className="w-full h-full object-cover aspect-square transition-transform duration-500 group-hover:scale-110" />
              </div>
            </div>

          </div>

          <div className="relative overflow-hidden group h-full cursor-pointer" onClick={() => setSelectedChessImage("/images/national1.jpg")}>
            <div className="absolute inset-0 bg-black/30 z-10"></div>
            <img
              src="/images/national1.jpg"
              className="w-full h-full object-contain bg-[var(--bg-primary)] transition-transform duration-500 group-hover:scale-110"
            />
          </div>

        </div>

      </div>

    </motion.div>

    {/* 03 */}

    <motion.div
      initial={{ opacity: 0, x: 80 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="grid lg:grid-cols-[100px_1fr] gap-6"
    >

      <div className="flex flex-col items-center">

        <div className="w-20 h-20 rounded-full border-4 border-yellow-400 flex items-center justify-center text-3xl font-bold text-[var(--text-primary)]">
          03
        </div>

        <div className="w-[2px] flex-1 bg-yellow-400/30 mt-4"></div>

      </div>

      <div className="bg-[var(--bg-card)] border border-yellow-400/20 rounded-3xl overflow-hidden">

        <div className="grid lg:grid-cols-2">

          <div className="cursor-pointer overflow-hidden" onClick={() => setSelectedChessImage("/images/state1.jpg")}>
            <img
              src="/images/state1.jpg"
              className="w-full h-full object-contain bg-[var(--bg-primary)] transition-transform duration-500 hover:scale-105"
            />
          </div>

          <div className="p-8">

            <span className="px-4 py-2 rounded-full bg-yellow-500/20 text-yellow-300">
              🥇 FIRST PLACE
            </span>

            <h3 className="text-4xl font-bold text-[var(--text-primary)] mt-6">
              State & Zonal Level Chess Champion
            </h3>

            <p className="text-[var(--text-secondary)] mt-5">
              Secured First Place in State and Zonal Level Chess Championships demonstrating strategy, analytical thinking and consistency.
            </p>

            <div className="grid grid-cols-3 gap-3 mt-8">
              <div className="col-span-3 overflow-hidden rounded-xl shadow-lg shadow-yellow-500/10 group cursor-pointer" onClick={() => setSelectedChessImage("/images/state2.jpg")}>
                <img src="/images/state2.jpg" className="w-full h-full object-cover aspect-[16/9] transition-transform duration-500 group-hover:scale-110" />
              </div>
            </div>

          </div>
                
        </div>

      </div>

    </motion.div>

    {/* 04 */}

    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="grid lg:grid-cols-[100px_1fr] gap-6"
    >

      <div className="flex flex-col items-center">

        <div className="w-20 h-20 rounded-full border-4 border-orange-400 flex items-center justify-center text-3xl font-bold text-[var(--text-primary)]">
          04
        </div>

      </div>

      <div className="bg-[var(--bg-card)] border border-orange-400/20 rounded-3xl overflow-hidden">

        <div className="grid lg:grid-cols-2">

          <div className="p-8">

            <span className="px-4 py-2 rounded-full bg-orange-500/20 text-orange-300">
              🏅 DISTRICT LEVEL
            </span>

            <h3 className="text-4xl font-bold text-[var(--text-primary)] mt-6">
              District Level Chess Champion
            </h3>

            <p className="text-[var(--text-secondary)] mt-5">
              Achieved top positions at district-level chess tournaments, strengthening competitive experience and strategic gameplay.
            </p>

          </div>

          <div className="grid grid-cols-2 gap-3 p-8">
            <div className="overflow-hidden rounded-xl shadow-lg shadow-orange-500/10 group cursor-pointer" onClick={() => setSelectedChessImage("/images/district1.jpg")}>
              <img src="/images/district1.jpg" className="w-full h-full object-cover aspect-square transition-transform duration-500 group-hover:scale-110" />
            </div>
            <div className="overflow-hidden rounded-xl shadow-lg shadow-orange-500/10 group cursor-pointer" onClick={() => setSelectedChessImage("/images/district2.jpg")}>
              <img src="/images/district2.jpg" className="w-full h-full object-contain bg-[var(--bg-primary)] aspect-square transition-transform duration-500 group-hover:scale-110" />
            </div>
          </div>

        </div>

      </div>

    </motion.div>

  </div>

  {/* Quote */}

  <div className="mt-20 bg-[var(--bg-card)] border border-[var(--border-accent)] rounded-3xl p-10 text-center">

    <p className="text-3xl text-cyan-400 mb-4">
      ♔
    </p>

    <p className="text-xl text-[var(--text-primary)] max-w-4xl mx-auto">
      Chess is not just a game, it is a mindset of patience,
      strategy and continuous learning.
    </p>

  </div>

</section>

<div id="section-certifications" className="space-y-10 overflow-hidden">

  {/* Heading */}
  <div className="text-center mb-10">
    <h2 className="text-4xl md:text-5xl font-bold text-[var(--text-primary)]">
      My{" "}
      <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
        Certifications
      </span>
    </h2>
    <div className="w-24 h-1 bg-cyan-400 mx-auto mt-4 rounded-full"></div>
  </div>

  <motion.div
    animate={{ x: ["0%", "-50%"] }}
    transition={{
      repeat: Infinity,
      duration: 10,
      ease: "linear",
    }}
    className="flex gap-6 w-max"
  >
    {certificatesTop.map((cert, index) => (

      <div
        key={index}
        onClick={() => setSelectedCert(cert)}
        className="
        w-72
        min-w-[280px]
        cursor-pointer
        bg-[var(--bg-card)]
        border
        border-[var(--border-accent)]
        rounded-2xl
        overflow-hidden
        hover:border-cyan-400
        hover:shadow-[0_0_30px_rgba(34,211,238,0.25)]
        transition-all
        "
      >
        <Image
          src={cert.image}
          alt={cert.title}
          width={500}
          height={350}
          className="w-full h-56 object-contain bg-[var(--bg-primary)]"
        />

        <div className="p-4">

          <h3 className="text-[var(--text-primary)] font-semibold">
            {cert.title}
          </h3>

        </div>

      </div>

    ))}

  </motion.div>

  <motion.div
    animate={{ x: ["-50%", "0%"] }}
    transition={{
      repeat: Infinity,
      duration: 10
      ,
      ease: "linear",
    }}
    className="flex gap-6 w-max"
  >
    {certificatesBottom.map((cert:any, index:number) => (

      <div
        key={index}
        onClick={() => setSelectedCert(cert)}
        className="
        w-64
        min-w-[280px]
        cursor-pointer
        bg-[var(--bg-card)]
        border
        border-[var(--border-accent)]
        rounded-2xl
        overflow-hidden
        hover:border-cyan-400
        hover:shadow-[0_0_30px_rgba(34,211,238,0.25)]
        transition-all
        "
      >
        <Image
          src={cert.image}
          alt={cert.title}
          width={500}
          height={350}
          className="w-full h-56 object-contain bg-[var(--bg-primary)]"
        />
        <div className="p-4">

          <h3 className="text-[var(--text-primary)] font-semibold">
            {cert.title}
          </h3>

        </div>

      </div>

    ))}
  </motion.div>

</div>

      </div>
      {selectedChessImage && (
<div className="fixed inset-0 bg-[var(--bg-overlay)] z-50 flex items-center justify-center p-4">
  <div className="relative max-w-6xl w-full">
    <button
      onClick={() => setSelectedChessImage(null)}
      className="
      absolute
      top-4
      right-4
      w-12
      h-12
      rounded-full
      bg-red-500
      text-white
      text-2xl
      z-50
      flex
      items-center
      justify-center
      "
    >
      ×
    </button>
    <img
      src={selectedChessImage}
      className="w-full h-auto rounded-2xl max-h-[90vh] object-contain"
    />
  </div>
</div>
)}
      {selectedCert && (

<div className="fixed inset-0 bg-[var(--bg-overlay)] z-50 flex items-center justify-center p-4">

  <div className="relative max-w-6xl w-full">

    <button
      onClick={() => setSelectedCert(null)}
      className="
      absolute
      top-4
      right-4
      w-12
      h-12
      rounded-full
      bg-red-500
      text-white
      text-2xl
      z-50
      "
    >
      ×
    </button>

    <Image
      src={selectedCert.image}
      alt={selectedCert.title}
      width={1400}
      height={1000}
      className="w-full rounded-2xl"
    />

  </div>

</div>

)}
    </section>
  );
}