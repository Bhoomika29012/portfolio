"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FaBook, FaArrowUpRightFromSquare } from "react-icons/fa6";

const books = [
  {
    title: "The Secret",
    category: "Self Help",
    image: "/images/the-secret.jpg",
    lesson: "The book taught me the importance of positive thinking, gratitude, and believing in my goals.",
  },
  {
    title: "Ikigai",
    category: "Self Help",
    image: "/images/ikigai.jpg",
    lesson: "Finding purpose in what we love, what we are good at, and what benefits others leads to a meaningful and fulfilling life",
  },
  {
    title: "Here, There and Everywhere",
    category: "Non-fiction ",
    image: "/images/here-there-everywhere.jpg",
    lesson: "Creativity, passion and lifelong learning.",
  },
  {
    title: "The Old Man and His God",
    category: " Non-Fiction",
    image: "/images/old-man.jpg",
    lesson: "True happiness and peace come from pure contentment, faith, and accepting one's life rather than having an entirely materialistic mindset",
  },
  {
    title: "How The Earth Got Its Beauty",
    category: "Fiction",
    image: "/images/earth-beauty.jpg",
    lesson: "The book shows that true beauty comes from good character and reminds us to value every part of the natural world..",
  },
  {
    title: "Life And Death In One Breath",
    category: " Spirituality",
    image: "/images/life-death.jpg",
    lesson: "Life is precious because it is temporary; living with awareness and purpose makes every moment meaningful",
  },
  {
    title: "Good Vibes, Good Life",
    category: "Self Help",
    image: "/images/good-vibes.jpg",
    lesson: "The book taught me that self-love and a positive mindset are the foundation of a happy and successful life.",
  },
  {
    title: "The Secret Garden",
    category: "Fiction",
    image: "/images/secret-garden.jpg",
    lesson: "The book taught me that friendship, hope, and a positive attitude can transform live",
  },
];

export default function Books() {
  return (
    <section
      id="books"
      className="bg-[var(--bg-primary)] py-20 px-4 md:px-8 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <div className="text-center mb-16">
          

          <h2 className="text-4xl md:text-6xl font-bold text-[var(--text-primary)]">
            My{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Reads
            </span>
          </h2>

          <p className="text-[var(--text-secondary)] mt-4">
            Books that shaped my mindset and perspective.
          </p>

          <div className="w-24 h-1 bg-cyan-400 mx-auto rounded-full mt-5"></div>
        </div>

        {/* Books Grid */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

          {books.map((book, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.08,
              }}
              whileHover={{
                y: -8,
              }}
              className="bg-[var(--bg-card)] border border-[var(--border-accent)] rounded-2xl overflow-hidden hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(34,211,238,0.25)] transition-all duration-500"
            >

              {/* Book Image */}

              <div className="relative h-72 flex items-center justify-center bg-[var(--bg-card)]">

                {/* Glow Platform */}

                <div className="absolute bottom-10 w-32 h-4 bg-blue-500 blur-xl opacity-80 rounded-full"></div>

                <motion.div
                  whileHover={{
                    scale: 1.08,
                    y: -5,
                  }}
                  className="relative w-64 h-56 z-10"
                >
                  <Image
                    src={book.image}
                    alt={book.title}
                    fill
                    priority
                    className="object-contain"
                  />
                </motion.div>

              </div>

              {/* Content */}

              <div className="px-4 pb-5">

                <div className="flex justify-between items-start gap-2">

                  <h3 className="text-[var(--text-primary)] text-lg font-bold leading-tight">
                    {book.title}
                  </h3>

                 
                </div>

                <span className="inline-block mt-2 px-3 py-1 rounded-full text-[11px] bg-cyan-500/10 border border-[var(--border-accent)] text-cyan-300">
                  {book.category}
                </span>

                <div className="mt-4">

                  <h4 className="text-cyan-400 text-sm font-semibold">
                    What I Learned:
                  </h4>

                  <p className="text-[var(--text-secondary)] text-sm mt-2 leading-relaxed">
                    {book.lesson}
                  </p>

                </div>

              </div>

            </motion.div>

          ))}

        </div>

        {/* Footer Tag */}

        <div className="flex justify-center mt-14">

         

        </div>

      </div>
    </section>
  );
}