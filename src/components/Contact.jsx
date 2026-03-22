import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <section id="contact" className="py-32 px-4 md:px-10 section-bg">
      <motion.h2
        className="text-4xl font-bold text-center mb-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        Let's Connect
      </motion.h2>
      <div className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto">
        <motion.a
          href="mailto:bhaveshmari26@gmail.com"
            className="flex items-center px-6 py-3 btn-primary rounded-lg"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <i className="fas fa-envelope mr-2"></i>Gmail
        </motion.a>
        <motion.a
          href="https://www.linkedin.com/in/bhaveshmari26"
          target="_blank"
          className="flex items-center px-6 py-3 bg-purple-500 text-white rounded-lg hover:bg-purple-400 transition transform hover:scale-105"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <i className="fab fa-linkedin mr-2"></i>LinkedIn
        </motion.a>
        <motion.a
          href="https://github.com/bhaveshmari26"
          target="_blank"
          className="flex items-center px-6 py-3 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition transform hover:scale-105"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <i className="fab fa-github mr-2"></i>GitHub
        </motion.a>
        <motion.a
          href="#"
          className="flex items-center px-6 py-3 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition transform hover:scale-105"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <i className="fas fa-download mr-2"></i>Download Resume
        </motion.a>
      </div>
    </section>
  );
};

export default Contact;