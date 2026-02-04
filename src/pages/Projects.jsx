import React from "react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Landing Page Design",
    tech: "HTML, CSS",
    desc: "Modern landing page design with responsive layout.",
    img: "creative.png",
    live: "https://creative-agency-tsel.vercel.app/"
  },
  {
    title: "Agency Website",
    tech: "Next.js, Firebase, Tailwind CSS",
    desc: "Personal portfolio website with responsive design.",
    img: "escola.png",
    live: "https://escola-exam-project.vercel.app/"
  },
  {
    title: "E-commerce Website Design",
    tech: "React, Tailwind CSS",
    desc: "Modern e-commerce frontend UI design.",
    img: "adhunik-bd.png",
    live: "https://adhunik-bd-n1ec.vercel.app/"
  },
];

const Projects = () => {

  // Framer Motion variants for cards
  const cardVariants = {
    hidden: { opacity: 0, rotateY: 90, scale: 0.8 },
    visible: { opacity: 1, rotateY: 0, scale: 1 }
  };

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="container mx-auto px-4">

        {/* Section Title */}
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-12"
          initial={{ opacity: 0, y: -30, scale: 0.8 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          My <span className="text-green-600">Projects</span>
        </motion.h2>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="border rounded-xl p-6 bg-white shadow-md cursor-pointer"
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: index * 0.3, duration: 0.8, type: "spring", stiffness: 120 }}
              whileHover={{
                scale: 1.05,
                rotateZ: 2,
                boxShadow: "0px 15px 30px rgba(0,0,0,0.2)"
              }}
            >
              <a href={project.live} target="_blank" rel="noopener noreferrer">
                <motion.img
                  src={project.img}
                  alt={project.title}
                  className="w-full h-40 object-cover rounded-lg mb-4"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                />
              </a>
              <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
              <p className="text-gray-600 text-sm mb-2">{project.desc}</p>
              <p className="text-sm text-green-600 font-medium">{project.tech}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
