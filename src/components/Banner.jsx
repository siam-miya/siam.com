import React from "react";
import { Link } from "react-router";
import { motion } from "framer-motion";

const Banner = () => {
  return (
    <section
      id="home"
      className="py-50 flex items-center bg-gradient-to-br from-green-100 to-green-300"
    >
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-20">

          {/* Left Content */}
          <motion.div
            className="md:w-1/2 text-center md:text-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <motion.h1
              className="text-4xl md:text-5xl font-bold mb-4"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 1 }}
            >
              Hi, I&apos;m{" "}
              <span className="text-green-700">MD Siam Miya</span>
            </motion.h1>

            <motion.h2
              className="text-2xl md:text-3xl font-semibold text-gray-700 mb-4"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 1 }}
            >
              Frontend Developer (React)
            </motion.h2>

            <motion.p
              className="text-gray-600 mb-8 leading-relaxed"
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 1 }}
            >
              I build modern, responsive and user-friendly web interfaces using
              React, Tailwind CSS and JavaScript.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
            >
              <Link
                to="/projects"
                className="bg-green-600 text-white px-8 py-3 rounded-xl 
                hover:bg-green-700 hover:scale-105 transition-all duration-300"
              >
                View Projects
              </Link>

              <Link
                to="/contact"
                className="border-2 border-green-600 text-green-700 px-8 py-3 rounded-xl 
                hover:bg-green-600 hover:text-white hover:scale-105 transition-all duration-300"
              >
                Contact Me
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            className="md:w-1/2 flex justify-center"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <motion.div
              className="w-64 h-64 md:w-120 md:h-120 rounded-full bg-green-600/20 flex items-center justify-center"
              whileHover={{ scale: 1.05, rotate: 2 }}
              transition={{ type: "spring", stiffness: 100 }}
            >
              <motion.img
                className="rounded-full md:h-100 md:w-80"
                src="profile.jpg"
                alt="banner-image"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1, duration: 1 }}
              />
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Banner;
