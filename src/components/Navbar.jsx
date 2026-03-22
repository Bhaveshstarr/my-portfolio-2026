import { motion } from 'framer-motion';

const Navbar = () => {
  return (
    <motion.nav
      className="fixed top-0 w-full bg-black bg-opacity-50 backdrop-blur-md z-50"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">Bhavesh MB</h1>
        <ul className="flex space-x-6">
          <li><a href="#about" className="nav-link">About</a></li>
          <li><a href="#skills" className="nav-link">Skills</a></li>
          <li><a href="#projects" className="nav-link">Projects</a></li>
          <li><a href="#certifications" className="nav-link">Certifications</a></li>
          <li><a href="#contact" className="nav-link">Contact</a></li>
        </ul>
      </div>
    </motion.nav>
  );
};

export default Navbar;