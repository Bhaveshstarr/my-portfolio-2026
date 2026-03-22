import { motion } from 'framer-motion';

const Certifications = () => {
  const certs = [
    { name: 'Front-End Developer Bootcamp', icon: 'fas fa-code', color: 'text-sky-300' },
    { name: 'Java/PHP Full Course', icon: 'fas fa-server', color: 'text-sky-300' },
    { name: 'Hugging Face Transformers', icon: 'fas fa-brain', color: 'text-sky-300' }
  ];

  return (
    <section id="certifications" className="py-32 px-4 md:px-10 section-bg">
      <motion.h2
        className="text-4xl font-bold text-center mb-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        Certifications
      </motion.h2>
      <div className="flex flex-wrap justify-center gap-6 max-w-6xl mx-auto">
        {certs.map((cert, index) => (
          <motion.div
            key={index}
            className="bg-gray-800 p-6 rounded-lg shadow-lg card-hover text-center w-64"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
          >
            <i className={`${cert.icon} text-4xl ${cert.color} mb-2`}></i>
            <p>{cert.name}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Certifications;