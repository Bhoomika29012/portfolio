"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";

const blogs = [
  {
    title: "I Chose Biology, But Engineering Was My Destiny",
    image: "/images/blog1.jpg",
    link: "https://medium.com/@bhoomikotyan07/i-chose-biology-but-engineering-was-my-destiny-24139ae7f6a9",
    description:
      "A personal journey of choosing Biology after 10th grade, exploring different career paths, and ultimately finding my way back to Engineering.",
  },

   {
    title: "My Hackathon Experiences",
    image: "/images/blog2.jpg",
    link: "https://medium.com/@bhoomikotyan07/my-hackathon-experiences-1299813b35fe",
    description:
      "My journey from attending my first hackathon to building projects, learning teamwork and innovation.",
  },

 
];

export default function Blogs() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="blogs"
      className="bg-[var(--bg-primary)] py-24 overflow-hidden transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4">

        {/* Heading */}

        <div className="text-center mb-16">

          <h2 className="text-4xl md:text-6xl font-bold text-[var(--text-primary)]">
            My{" "}
            <span className="text-cyan-400">
              Blogs
            </span>
          </h2>

          <p className="text-[var(--text-secondary)] mt-4">
            Sharing my learning journey through writing.
          </p>

        </div>

        {/* Carousel */}

        <div className="flex justify-center gap-6 overflow-x-auto pb-8 scrollbar-hide">

          {blogs.map((blog, index) => (

            <motion.a
              key={index}
              href={blog.link}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setActive(index)}
              whileHover={{ y: -10 }}
              className={`
              relative
              flex-shrink-0
              rounded-3xl
              overflow-hidden
              cursor-pointer
              transition-all
              duration-500
              border
              border-[var(--border-accent)]
              bg-[var(--bg-card)]
              ${
                active === index
                  ? "w-[500px] shadow-[0_0_40px_rgba(34,211,238,0.3)]"
                  : "w-[280px] opacity-70"
              }
              `}
            >

              {/* Cover */}

              <div className="relative h-[500px] w-full">

                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  className="object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                <div className="absolute bottom-0 p-6">

                  <h3 className="text-2xl font-bold text-[var(--text-primary)]">
                    {blog.title}
                  </h3>

                  {active === index && (

                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >

                      <p className="text-[var(--text-muted)] mt-3 text-sm">
                        {blog.description}
                      </p>

                      <div className="mt-5 inline-flex items-center text-cyan-400 font-semibold">
                        Read on Medium →
                      </div>

                    </motion.div>

                  )}

                </div>

              </div>

            </motion.a>

          ))}

        </div>

      </div>
    </section>
  );
}