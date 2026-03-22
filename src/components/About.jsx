import { motion } from 'framer-motion';

const About = () => {
  const text = "Bhavesh MB is an AI & Data Science student (2022-2026) with a passion for bridging the gap between creative UI and scalable backend logic. As a full-stack developer and LLM specialist, he excels in MERN Stack, Python, AI integrations, and data analysis.";

  return (
    <section id="about" className="py-32 px-4 md:px-10 section-bg">
      <motion.h2
        className="text-4xl font-bold text-center mb-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        About Me
      </motion.h2>
      <motion.div
        className="max-w-4xl mx-auto section-bg p-6 rounded-lg font-sans text-base text-muted"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <p>{text}</p>
      </motion.div>
    </section>
  );
};

export default About;