import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container">
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <motion.h2 
            className="heading-lg"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            style={{ marginBottom: '2rem' }}
          >
            About <span className="text-gradient">Us</span>
          </motion.h2>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', fontSize: '1.125rem', color: 'var(--text-secondary)' }}
          >
            <p>
              <strong style={{ color: 'var(--text-primary)' }}>ICON GRAPHICS</strong> is a professionally managed offset printing press delivering high-quality multicolor printing solutions with precision, consistency, and reliability.
            </p>
            <p>
              With over 25+ years of rich industry experience, we have built a strong reputation for premium print quality, timely delivery, and customer satisfaction.
            </p>
            <p>
              Equipped with advanced technology, we specialize in handling both bulk production and customized printing requirements.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
