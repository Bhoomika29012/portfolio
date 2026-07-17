import Image from "next/image";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Hero() {
return ( <section className="min-h-screen flex items-center py-20" id="home"> 
<div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">


    {/* LEFT SIDE */}

    <div className="text-center lg:text-left order-2 lg:order-1">

      <h1 className="mt-8 lg:mt-16 text-4xl sm:text-5xl md:text-6xl lg:text-6xl font-bold text-[var(--text-primary)] leading-tight">
        Hi, I'm
      </h1>

      <h1 className="text-4xl sm:text-5xl md:text-5xl lg:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
        Bhoomika K Kotyan
      </h1>

      <h2 className="text-lg sm:text-xl md:text-2xl text-[var(--text-primary)] mt-6 font-semibold">
        AI/ML Enthusiast  |  Full-Stack Developer 
      </h2>

      <p className="mt-6 text-[var(--text-secondary)] text-base sm:text-lg lg:text-xl leading-relaxed max-w-xl mx-auto lg:mx-0">
       A passionate Final Year AIML Engineering Student with a strong foundation in MERN Stack and AI/ML, dedicated to building innovative solutions that create real-world impact.
      </p>

      {/* Buttons */}

      <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center lg:justify-start">

  <a
    href="http://localhost:3000/#projects"
    className="px-8 py-4 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold hover:scale-105 transition duration-300 inline-block text-center"
  >
    View Projects
  </a>

  <a
    href="/Bhoomika_K_Kotyan.pdf"
    target="_blank"
    rel="noopener noreferrer"
    className="px-8 py-4 rounded-full border border-blue-500 text-[var(--text-primary)] hover:bg-blue-500/10 transition duration-300 inline-block text-center"
  >
    View Resume
  </a>

</div>

      {/* Social Icons */}

      <div className="flex gap-5 mt-8 justify-center lg:justify-start">

        <a
          href="https://github.com/Bhoomika29012"
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-[var(--border-color)] bg-white/5 flex items-center justify-center text-[var(--text-primary)] hover:border-blue-500 hover:text-blue-400 hover:scale-110 transition-all duration-300"
        >
          <FaGithub size={22} />
        </a>

        <a
          href="https://www.linkedin.com/in/bhoomika-k-kotyan-634162293/"
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-[var(--border-color)] bg-white/5 flex items-center justify-center text-[var(--text-primary)] hover:border-blue-500 hover:text-blue-400 hover:scale-110 transition-all duration-300"
        >
          <FaLinkedin size={22} />
        </a>

        <a
          href="mailto:bhoomikotyan07@gmail.com"
          className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-[var(--border-color)] bg-white/5 flex items-center justify-center text-[var(--text-primary)] hover:border-blue-500 hover:text-blue-400 hover:scale-110 transition-all duration-300"
        >
          <FaEnvelope size={22} />
        </a>

      </div>

    </div>

    {/* RIGHT SIDE */}

    <div className="relative flex justify-center order-1 lg:order-2">

      <div className="absolute w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] md:w-[450px] md:h-[450px] bg-blue-500/20 blur-[100px] rounded-full"></div>

      <div className="relative w-[250px] h-[250px] sm:w-[320px] sm:h-[320px] md:w-[380px] md:h-[380px] lg:w-[420px] lg:h-[420px] rounded-full p-2 sm:p-3 bg-gradient-to-r from-cyan-400 to-blue-500 shadow-[0_0_80px_rgba(59,130,246,0.5)]">

        <div className="relative w-full h-full rounded-full overflow-hidden bg-white">

          <Image
            src="/images/profile.jpeg"
            alt="Bhoomika"
            fill
            priority
            className="object-cover"
          />

        </div>

      </div>

    </div>

  </div>
</section>


);
}
