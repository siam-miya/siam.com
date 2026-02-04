import React, { useState } from "react";
import { motion } from "framer-motion";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState(""); // success / error message
  const [loading, setLoading] = useState(false); // loading state

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setStatus("Please fill all fields");
      return;
    }

    try {
      setLoading(true);
      setStatus("");

      const response = await fetch(
        "https://script.google.com/macros/s/AKfycbzgywiS9ticEsxGLiI7jiQdLXZr8yuyvhhez5hELyPWUhJ0VJ9pAzMBCcnk_FFYzx-K/exec",
        {
          method: "POST",
          body: JSON.stringify(formData),
        }
      );

      await new Promise((resolve) => setTimeout(resolve, 1000));

      if (response.ok) {
        setStatus("✅ Message sent successfully!");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("❌ Failed to send message. Please try again later.");
      }
    } catch (error) {
      setStatus("❌ Error occurred. Try again later.");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  // motion variants
  const formVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const buttonVariants = {
    hover: { scale: 1.05, boxShadow: "0px 8px 15px rgba(0,0,0,0.2)" },
    tap: { scale: 0.95 }
  };

  return (
    <motion.section
      id="contact"
      className="py-20 bg-gray-50"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={formVariants}
    >
      <div className="container mx-auto px-4 max-w-xl">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-12"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          Contact <span className="text-green-600">Me</span>
        </motion.h2>

        <motion.form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-xl shadow-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          {/* Name */}
          <motion.div className="mb-4" whileHover={{ scale: 1.01 }} transition={{ duration: 0.2 }}>
            <label className="block mb-2 font-semibold">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:border-green-500"
              placeholder="Your Name"
            />
          </motion.div>

          {/* Email */}
          <motion.div className="mb-4" whileHover={{ scale: 1.01 }} transition={{ duration: 0.2 }}>
            <label className="block mb-2 font-semibold">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:border-green-500"
              placeholder="Your Email"
            />
          </motion.div>

          {/* Message */}
          <motion.div className="mb-4" whileHover={{ scale: 1.01 }} transition={{ duration: 0.2 }}>
            <label className="block mb-2 font-semibold">Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows="5"
              className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:border-green-500"
              placeholder="Your Message"
            ></textarea>
          </motion.div>

          {/* Submit Button */}
          <motion.button
            type="submit"
            disabled={loading}
            className={`w-full px-6 py-3 rounded-xl text-white flex justify-center items-center gap-3 transition-all duration-300 ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-green-600 hover:bg-green-700"
            }`}
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
          >
            {loading && (
              <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            )}
            {loading ? "Sending..." : "Send Message"}
          </motion.button>

          {/* Status Message */}
          {status && (
            <motion.p
              className={`mt-4 text-center ${status.includes("✅") ? "text-green-600" : "text-red-600"}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {status}
            </motion.p>
          )}
        </motion.form>
      </div>
    </motion.section>
  );
};

export default Contact;
