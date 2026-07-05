"use client";
import { motion } from "framer-motion";

import {
FaJava,
FaPython,
FaHtml5,
FaCss3Alt,
FaJs,
FaReact,
FaNodeJs,
FaGitAlt,
FaGithub,
} from "react-icons/fa";

import {
SiExpress,
SiMysql,
SiMongodb,
SiPostman,
SiC,
} from "react-icons/si";

const skillCategories = [
{
title: "Programming Languages",
skills: [
{ name: "Java", icon: FaJava, color: "text-orange-500" },
{ name: "C", icon: SiC, color: "text-blue-500" },
{ name: "Python", icon: FaPython, color: "text-yellow-400" },
{ name: "HTML", icon: FaHtml5, color: "text-orange-600" },
{ name: "CSS", icon: FaCss3Alt, color: "text-blue-500" },
{ name: "JavaScript", icon: FaJs, color: "text-yellow-300" },
],
},

{
title: "Frameworks",
skills: [
{ name: "React.js", icon: FaReact, color: "text-cyan-400" },
{ name: "Node.js", icon: FaNodeJs, color: "text-green-500" },
{ name: "Express.js", icon: SiExpress, color: "text-[var(--text-primary)]" },
],
},

{
title: "Databases",
skills: [
{ name: "MySQL", icon: SiMysql, color: "text-blue-500" },
{ name: "MongoDB", icon: SiMongodb, color: "text-green-500" },

],
},

{
title: "Developer Tools",
skills: [
{ name: "Git", icon: FaGitAlt, color: "text-orange-500" },
{ name: "GitHub", icon: FaGithub, color: "text-[var(--text-primary)]" },
{ name: "Postman", icon: SiPostman, color: "text-orange-500" },
],
},
];

export default function Skills() {
return ( <section
   id="skills"
   className="bg-[var(--bg-primary)] py-24 px-6 lg:px-8 transition-colors duration-300"
 > <div className="max-w-7xl mx-auto">


    {/* Heading */}

    <div className="text-center mb-16">

      <h2 className="text-4xl md:text-6xl font-bold text-[var(--text-primary)]">
        My Skills
      </h2>

      <p className="mt-4 text-cyan-400 text-lg md:text-xl">
       
      </p>

      <div className="w-28 h-1 bg-cyan-400 mx-auto mt-6 rounded-full"></div>

    </div>

    {/* Skills Grid */}

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

      {skillCategories.map((category, index) => (

        <motion.div
          key={index}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
            delay: index * 0.2,
          }}
          whileHover={{
            scale: 1.02,
          }}
          className="bg-white/5 border-[var(--border-color)] rounded-3xl p-4 backdrop-blur-sm hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(34,211,238,0.25)] transition-all duration-500"
        >

          <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-8 text-center">
            {category.title}
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">

            {category.skills.map((skill, skillIndex) => {
              const Icon = skill.icon;

              return (
                <motion.div
                  key={skillIndex}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: skillIndex * 0.1,
                  }}
                  whileHover={{
                    y: -8,
                    scale: 1.08,
                  }}
                  className="group flex flex-col items-center gap-2 p-2 rounded-2xl bg-white/5 hover:bg-white/10 transition-all duration-300 cursor-pointer"
                >
                  <Icon
                    size={42}
                    className={`${skill.color} transition-transform duration-300 group-hover:rotate-6`}
                  />

                  <span className="text-[var(--text-muted)] text-sm font-medium text-center">
                    {skill.name}
                  </span>
                </motion.div>
              );
            })}

          </div>

        </motion.div>

      ))}

    </div>

  </div>
</section>


);
}
