import { motion } from 'framer-motion';

const Projects = () => {
  const projects = [
    {
      title: 'Smart Parking System',
      desc: 'Real-time booking and payment interface for efficient parking management.',
      link: '#',
      color: 'text-sky-300'
    },
    {
      title: 'CCTV & Drone Weapon Detection',
      desc: 'Frontend dashboard for live video alerts and system updates in security applications.',
      link: '#',
      color: 'text-sky-300'
    },
    {
      title: 'Eagle Hitech Toy Car App',
      desc: 'Full-stack development using PHP and SQL for interactive toy car control.',
      link: '#',
      color: 'text-sky-300'
    }
  ];

  return (
    <section id="projects" className="py-32 px-4 md:px-10 section-bg">
      <motion.h2
        className="text-4xl font-bold text-center mb-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        Projects
      </motion.h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="bg-gray-800 p-6 rounded-lg shadow-lg card-hover"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            whileHover={{ scale: 1.05 }}
          >
            <h3 className={`text-2xl font-semibold mb-4 ${project.color}`}>{project.title}</h3>
            <p className="mb-4">{project.desc}</p>
            <a href={project.link} className="text-primary hover:text-accent">Live Demo</a>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;