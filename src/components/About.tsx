export default function About() {
  return (
    <section
      id="about"
      className="bg-[var(--bg-primary)] py-24 px-6 lg:px-8 transition-colors duration-300"
    >
      <div className="max-w-5xl mx-auto">

        {/* Heading */}

        <div className="text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-[var(--text-primary)]">
            About Me
          </h2>

          <p className="mt-4 text-cyan-400 text-lg md:text-xl">
            
          </p>

          <div className="w-28 h-1 bg-cyan-400 mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Content */}

        <div className="mt-16 space-y-10 text-[var(--text-muted)] text-base sm:text-lg md:text-xl leading-relaxed">

          <p>
            Hello! I'm{" "}
            <span className="text-cyan-400 font-semibold">
              Bhoomika K Kotyan
            </span>
            , Hello! I'm Bhoomika K Kotyan, a passionate and dedicated Final Year Engineering student specializing in Artificial Intelligence and Machine Learning at Sahyadri College of Engineering & Management.My journey in technology is driven by a passion for building innovative, scalable, and impactful solutions.
          </p>

          <p>
             I have a strong foundation in Full-Stack Development using the MERN Stack (MongoDB, Express.js, React.js, and Node.js) and a keen interest in Artificial Intelligence, Machine Learning, and Deep Learning. I enjoy transforming ideas into real-world applications that solve meaningful problems.
          </p>

          <p>
           Through hackathons, projects, and continuous learning, I have developed strong problem-solving, teamwork, and decision-making skills. These experiences have taught me how to work effectively under pressure, adapt quickly to challenges, and deliver solutions with purpose. I am always eager to explore emerging technologies and contribute to projects that create a positive impact.
          </p>

          

        </div>

      </div>
    </section>
  );
}