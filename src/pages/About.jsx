import React from "react";
import { motion } from "framer-motion";

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-12">

          {/* Left Side - Text */}
          <motion.div
            className="md:w-1/2"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <motion.h2
              className="text-3xl md:text-4xl font-bold mb-6"
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 1 }}
            >
              About <span className="text-green-600">Me</span>
            </motion.h2>

            <motion.p
              className="text-gray-600 leading-relaxed mb-4"
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 1 }}
            >
              I am a passionate frontend developer who loves building clean,
              responsive and user-friendly web interfaces using modern tools
              like React and Tailwind CSS.
            </motion.p>

            <motion.p
              className="text-gray-600 leading-relaxed mb-6"
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 1 }}
            >
              I focus on writing clean component-based code and always try to
              improve my skills by learning new technologies and best
              practices.
            </motion.p>

            <motion.ul
              className="space-y-3"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
            >
              <li className="flex items-center gap-3">
                <span className="text-green-600 text-xl">✔</span>
                <span>React component-based development</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-green-600 text-xl">✔</span>
                <span>Responsive & mobile-first design</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-green-600 text-xl">✔</span>
                <span>Clean UI with Tailwind CSS</span>
              </li>
            </motion.ul>
          </motion.div>

          {/* Right Side - Visual */}
          <motion.div
            className="md:w-1/2 bg-amber-100 py-10 px-8 md:px-20 rounded-xl flex flex-col gap-4 items-start"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <motion.h1
              className="text-2xl md:text-3xl font-bold text-green-700"
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              Firebase Expert
            </motion.h1>

            {[
              "Sign UP",
              "Sign IN",
              "Logout",
              "SignUp with Facebook",
              "SignUp with Google",
              "SignUp with Email and password",
            ].map((item, index) => (
              <motion.h2
                key={index}
                className="text-gray-700 font-medium py-1"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.2, duration: 0.6 }}
              >
                {item}
              </motion.h2>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
