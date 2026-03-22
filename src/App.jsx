import { Helmet } from 'react-helmet-async';
import { useState } from 'react';
import { motion } from 'framer-motion';
import Hero from './Hero';

function App() {
  const [clickedSection, setClickedSection] = useState(null);

  return (
    <div className="App">
      <Helmet>
        <title>Bhavesh MB | Professional Portfolio</title>
        <meta name="description" content="Bhavesh MB's personal portfolio - Full Stack Developer, LLM Developer, Web Developer, Backend Developer,MERN Stack Developer,Software Developer." />
      </Helmet>

      <Hero />

      <section id="education" className="section-white">
        <h2>Education</h2>
        <div 
          className={`clickable-card education-card ${clickedSection === 'education-0' ? 'card-clicked' : clickedSection !== null ? 'card-dimmed' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            setClickedSection(clickedSection === 'education-0' ? null : 'education-0');
          }}
        >
          <h3>St. Joseph's Institute of Technology (2022-2026)</h3>
          <p>Bachelor of Technology, Artificial Intelligence & Data Science (CGPA: 7.36/10)</p>
        </div>
      </section>

      <section id="projects" className="section-white">
        <h2>Projects</h2>
        <div className="case-grid">
          <motion.div 
            className={`clickable-card case-card ${clickedSection === 'project-0' ? 'card-clicked' : clickedSection !== null ? 'card-dimmed' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              setClickedSection(clickedSection === 'project-0' ? null : 'project-0');
            }}
            whileHover={clickedSection === null || clickedSection === 'project-0' ? { scale: 1.05, y: -5, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" } : {}}
          >
            <h3>Smart Parking System</h3>
            <p>Web-based MERN stack project. Feature a responsive interface with real-time availability, booking, and payment integration.</p>
            <a href="#" className="case-link">Live Demo</a>
          </motion.div>
          <motion.div 
            className={`clickable-card case-card ${clickedSection === 'project-1' ? 'card-clicked' : clickedSection !== null ? 'card-dimmed' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              setClickedSection(clickedSection === 'project-1' ? null : 'project-1');
            }}
            whileHover={clickedSection === null || clickedSection === 'project-1' ? { scale: 1.05, y: -5, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" } : {}}
          >
            <h3>CCTV & Drone Weapon Detection</h3>
            <p>Python & ML project. Highlight the frontend dashboard for live video alerts and system updates.</p>
            <a href="#" className="case-link">Live Demo</a>
          </motion.div>
        </div>
      </section>

      <section id="skills" className="section-white">
        <h2>Technical Skills</h2>
        <div className="skills-container">
          <div className="skill-category">
            <h3>Languages & Frameworks</h3>
            <div className="skill-badges">
              <motion.div className="skill-badge" whileHover={{ scale: 1.05, y: -5, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}>HTML5</motion.div>
              <motion.div className="skill-badge" whileHover={{ scale: 1.05, y: -5, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}>CSS3</motion.div>
              <motion.div className="skill-badge" whileHover={{ scale: 1.05, y: -5, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}>JavaScript (ES6+)</motion.div>
              <motion.div className="skill-badge" whileHover={{ scale: 1.05, y: -5, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}>React.js</motion.div>
              <motion.div className="skill-badge" whileHover={{ scale: 1.05, y: -5, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}>Bootstrap</motion.div>
              <motion.div className="skill-badge" whileHover={{ scale: 1.05, y: -5, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}>Tailwind CSS</motion.div>
            </div>
          </div>
          <div className="skill-category">
            <h3>UI/UX & Design</h3>
            <div className="skill-badges">
              <motion.div className="skill-badge" whileHover={{ scale: 1.05, y: -5, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}>Responsive Web Design</motion.div>
              <motion.div className="skill-badge" whileHover={{ scale: 1.05, y: -5, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}>UI/UX Design Principles</motion.div>
              <motion.div className="skill-badge" whileHover={{ scale: 1.05, y: -5, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}>Figma</motion.div>
              <motion.div className="skill-badge" whileHover={{ scale: 1.05, y: -5, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}>Layout & Color Theory</motion.div>
            </div>
          </div>
          <div className="skill-category">
            <h3>Tools & Platforms</h3>
            <div className="skill-badges">
              <motion.div className="skill-badge" whileHover={{ scale: 1.05, y: -5, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}>Git</motion.div>
              <motion.div className="skill-badge" whileHover={{ scale: 1.05, y: -5, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}>GitHub</motion.div>
              <motion.div className="skill-badge" whileHover={{ scale: 1.05, y: -5, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}>VS Code</motion.div>
              <motion.div className="skill-badge" whileHover={{ scale: 1.05, y: -5, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}>Chrome DevTools</motion.div>
              <motion.div className="skill-badge" whileHover={{ scale: 1.05, y: -5, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}>NPM</motion.div>
            </div>
          </div>
          <div className="skill-category">
            <h3>Frontend Integration</h3>
            <div className="skill-badges">
              <motion.div className="skill-badge" whileHover={{ scale: 1.05, y: -5, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}>REST API Integration</motion.div>
              <motion.div className="skill-badge" whileHover={{ scale: 1.05, y: -5, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}>JSON Handling</motion.div>
              <motion.div className="skill-badge" whileHover={{ scale: 1.05, y: -5, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}>Fetch API / Axios</motion.div>
            </div>
          </div>
          <div className="skill-category">
            <h3>Performance & Quality</h3>
            <div className="skill-badges">
              <motion.div className="skill-badge" whileHover={{ scale: 1.05, y: -5, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}>Cross-Browser Compatibility</motion.div>
              <motion.div className="skill-badge" whileHover={{ scale: 1.05, y: -5, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}>Web Accessibility (A11y)</motion.div>
              <motion.div className="skill-badge" whileHover={{ scale: 1.05, y: -5, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}>SEO Basics</motion.div>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="section-white">
        <h2>Experience</h2>
        <div className="experience-grid">
          <motion.div className="experience-card" whileHover={{ scale: 1.02, y: -5, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}>
            <h3>Full Stack Development Intern</h3>
            <p className="company">@ Eagle Hitech Pvt Ltd</p>
            <p>Built a web app for a toy car company using PHP, JS, and SQL.</p>
          </motion.div>
          <motion.div className="experience-card" whileHover={{ scale: 1.02, y: -5, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}>
            <h3>Data Handling Intern</h3>
            <p className="company">@ Anna University</p>
            <p>Managed climate data and disaster analysis.</p>
          </motion.div>
        </div>
      </section>

      <section id="certifications" className="section-white">
        <h2>Certifications</h2>
        <ul className="certifications-list">
          <li 
            className={`clickable-card ${clickedSection === 'cert-0' ? 'card-clicked' : clickedSection !== null ? 'card-dimmed' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              setClickedSection(clickedSection === 'cert-0' ? null : 'cert-0');
            }}
          >
            Front-End Developer Bootcamp (HTML, CSS, JS & React)
          </li>
          <li 
            className={`clickable-card ${clickedSection === 'cert-1' ? 'card-clicked' : clickedSection !== null ? 'card-dimmed' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              setClickedSection(clickedSection === 'cert-1' ? null : 'cert-1');
            }}
          >
            Java and PHP Full Course
          </li>
          <li 
            className={`clickable-card ${clickedSection === 'cert-2' ? 'card-clicked' : clickedSection !== null ? 'card-dimmed' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              setClickedSection(clickedSection === 'cert-2' ? null : 'cert-2');
            }}
          >
            Web Development Wizardry
          </li>
          <li 
            className={`clickable-card ${clickedSection === 'cert-3' ? 'card-clicked' : clickedSection !== null ? 'card-dimmed' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              setClickedSection(clickedSection === 'cert-3' ? null : 'cert-3');
            }}
          >
            Hugging Face Course on Transformers
          </li>
        </ul>
      </section>

      <section id="contact" className="footer-section">
        <h2>Get in touch</h2>
        <p>Let's build something exceptional together.</p>
        <div className="contact-actions">
          <a href="mailto:bhaveshmari26@gmail.com" className="btn-primary">Gmail</a>
          <a href="https://www.linkedin.com/in/bhaveshmari26" className="btn-secondary" target="_blank">LinkedIn</a>
        </div>
        <p className="copyright">© {new Date().getFullYear()} Bhavesh MB. All rights reserved.</p>
      </section>
    </div>
  );
}

export default App;
