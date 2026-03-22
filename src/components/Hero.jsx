import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sphere } from '@react-three/drei';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-black overflow-hidden pt-20">
      <Canvas className="absolute inset-0">
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />
        <Sphere args={[1, 64, 64]}>
          <meshStandardMaterial color="#00ffff" wireframe />
        </Sphere>
        <OrbitControls enableZoom={false} autoRotate />
      </Canvas>
      <div className="relative z-10 text-center text-white px-4">
        <motion.h1
          className="text-4xl md:text-6xl font-bold mb-4 hero-title"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Bhavesh MB | Engineering the Future of AI & Web
        </motion.h1>
        <motion.p
          className="text-lg md:text-xl mb-8 hero-subtitle"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          Full Stack Developer & LLM Specialist | Final Year B.Tech in AI & Data Science at St. Joseph's Institute of Technology
        </motion.p>
        <motion.a
          href="#projects"
          className="inline-block btn-primary rounded-lg"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 1 }}
        >
          View My Work
        </motion.a>
      </div>
    </section>
  );
};

export default Hero;