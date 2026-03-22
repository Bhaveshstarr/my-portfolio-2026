import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Hero = () => {
  const roles = ['Full Stack Developer', 'LLM Developer', 'Web Developer', 'Frontend Developer'];
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [clickedCard, setClickedCard] = useState(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  // Role cycling at 2.5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRoleIndex((prevIndex) => (prevIndex + 1) % roles.length);
    }, 2500); 
    return () => clearInterval(interval);
  }, [roles.length]);

  // Set hasAnimated to true after entrance animation completes
  useEffect(() => {
    const timer = setTimeout(() => {
      setHasAnimated(true);
    }, 1500); // Approximate time for all cards to finish animating
    return () => clearTimeout(timer);
  }, []);

  // Handle click outside to reset clicked card
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (e.target.closest('.glassmorphism-card') === null) {
        setClickedCard(null);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const statsCards = [
    { title: '4+ Projects', subtext: 'Built with MERN & Python', delay: 0 },
    { title: 'MERN Stack Expert', subtext: 'React, Node, Express, MongoDB', delay: 0.15 },
    { title: 'Software Developer', subtext: 'Scalable Logic & Clean Code', delay: 0.3 },
  ];

  // FIXED COMPONENT: Entrance animation only once, then locked
  const GlassmorphismCard = ({ title, subtext, delay, index, isClicked, onCardClick }) => {
    const initialState = hasAnimated ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 };
    const animateState = { opacity: 1, x: 0 };

    return (
      <motion.div
        className={`glassmorphism-card ${isClicked ? 'card-clicked' : clickedCard !== null ? 'card-dimmed' : ''}`}
        
        // Entrance animation only if not hasAnimated
        initial={initialState}
        animate={animateState}
        transition={hasAnimated ? {} : { 
          duration: 0.7, 
          delay: 0.3 + delay, 
          ease: 'easeOut' 
        }}
        
        // Independent hover logic
        whileHover={{ 
          scale: 1.1, 
          zIndex: 50,
          backgroundColor: "rgba(255, 255, 255, 0.15)",
          transition: { duration: 0.2 } 
        }}
        
        onClick={(e) => {
          e.stopPropagation();
          onCardClick(index);
        }}
        
        style={{ position: 'relative' }} // Essential for zIndex to work
      >
        <div className="card-content">
          <h3 className="card-title">{title}</h3>
          <p className="card-subtext">{subtext}</p>
        </div>
      </motion.div>
    );
  };

  return (
    <section id="home" className="hero-section" style={{ background: '#020717' }}>
      <div className="hero-wrapper">
        {/* LEFT COLUMN */}
        <div className="hero-left">
          <div className="hero-heading">
            <h1 className="hello-text">Hello, I am</h1>
            {/* FORCED WHITE COLOR */}
            <h2 className="name-text" style={{ color: '#ffffff', fontWeight: '900' }}>
              BHAVESH MB
            </h2>
          </div>

          <div style={{ height: '40px', marginTop: '10px' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentRoleIndex}
                className="role-text"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5 }}
                style={{ fontSize: '1.5rem', color: '#9ca3af' }}
              >
                {roles[currentRoleIndex]}
              </motion.div>
            </AnimatePresence>
          </div>

          <p className="career-objective">
            Full Stack Developer dedicated to building highly interactive MERN stack applications. 
            Focused on performance, clean code, and user-centered design.
          </p>

          <div className="hero-links">
            <a href="mailto:bhaveshmari26@gmail.com?subject=Inquiry%20from%20Portfolio&body=Hi%20Bhavesh%2C" className="email-btn">Email</a>
            <a href="https://www.linkedin.com/in/bhaveshmari26" target="_blank" className="linkedin-btn">LinkedIn</a>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="hero-right">
          <div className="cards-container" style={{ perspective: '1000px' }}>
            {statsCards.map((card, idx) => (
              <GlassmorphismCard
                key={idx}
                {...card}
                index={idx}
                isClicked={clickedCard === idx}
                onCardClick={(index) => setClickedCard(clickedCard === index ? null : index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;