import { motion } from 'framer-motion';

const Skills = () => {
  const skills = [
    {
      title: 'Full Stack & Software Dev',
      items: ['MERN Stack', 'PHP', 'Python', 'JavaScript (ES6+)', 'React.js', 'Tailwind CSS', 'SQL'],
      color: 'text-sky-300'
    },
    {
      title: 'AI & LLM Development',
      items: ['Hugging Face Transformers', 'GenAI Integration', 'Python-based ML models'],
      color: 'text-sky-300'
    },
    {
      title: 'Data Analysis',
      items: ['Experience from Anna University Climate Disaster Management internship handling complex datasets.'],
      color: 'text-sky-300'
    }
  ];

  return (
    <section id="skills" className="py-32 px-4 md:px-10 section-bg">
      <motion.h2
        className="text-4xl font-bold text-center mb-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        Skills
      </motion.h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            className="bg-gray-800 p-6 rounded-lg shadow-lg card-hover"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
          >
            <h3 className={`text-2xl font-semibold mb-4 ${skill.color}`}>{skill.title}</h3>
            <ul className="list-disc list-inside">
              {skill.items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;