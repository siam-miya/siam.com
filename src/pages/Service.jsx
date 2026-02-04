import React from "react";
import { FaLaptopCode, FaMobileAlt, FaPaintBrush } from "react-icons/fa";
import { motion } from "framer-motion";

const services = [
  {
    icon: <FaLaptopCode className="text-green-600 text-4xl" />,
    title: "Web Development",
    desc: "Building responsive and modern websites using React and Tailwind CSS.",
  },
  {
    icon: <FaMobileAlt className="text-green-600 text-4xl" />,
    title: "Responsive Design",
    desc: "Ensuring websites look perfect on all devices: mobile, tablet, and desktop.",
  },
  {
    icon: <FaLaptopCode className="text-green-600 text-4xl" />,
    title: "E-commerce Website",
    desc: "Creating fully functional and responsive e-commerce websites.",
  },
  {
    icon: <FaLaptopCode className="text-green-600 text-4xl" />,
    title: "Portfolio Website",
    desc: "Creating fully functional and responsive portfolio websites.",
  },
  {
    icon: <FaLaptopCode className="text-green-600 text-4xl" />,
    title: "Blog Website",
    desc: "Creating fully functional and responsive blog websites.",
  },
  {
    icon: <FaLaptopCode className="text-green-600 text-4xl" />,
    title: "Restaurant Website",
    desc: "Creating fully functional and responsive restaurant websites.",
  },
];

const Service = () => {

  // Framer motion variants for cards
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="service" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">

        {/* Section Title */}
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-12"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          My <span className="text-green-600">Services</span>
        </motion.h2>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="bg-white p-6 rounded-xl shadow-sm text-center"
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6, type: "spring", stiffness: 100 }}
              whileHover={{ scale: 1.05, rotate: 1 }}
            >
              <div className="mb-4 flex justify-center">{service.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
              <p className="text-gray-600 text-sm">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Service;
