import React from 'react';
import { motion } from 'framer-motion';
import styles from './Hero.module.css';

const Hero = () => {
  React.useEffect(() => {
    const handleMouseMove = (e) => {
      const words = document.querySelectorAll(`.${styles.word3d}`);
      const x = (e.clientX / window.innerWidth - 0.5) * 30;
      const y = (e.clientY / window.innerHeight - 0.5) * 30;
      words.forEach(w => {
        w.style.transform = `rotateX(${-y}deg) rotateY(${x}deg) translateZ(15px)`;
      });
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className={styles.heroSection}>
      <div className={`container ${styles.heroContainer}`}>
        <div className={styles.heroContent}>
          <motion.h1 
            className={styles.heroTitle}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className={styles.heroLine1}>We Print Your</div>
            <div className={styles.heroLine2}>
              <span className={`${styles.word3d} ${styles.gradientVision}`} data-text="Vision">Vision</span> into
            </div>
            <div className={styles.heroLine3}>
              <span className={`${styles.word3d} ${styles.pinkReality}`} data-text="Reality">Reality</span>
            </div>
          </motion.h1>
          
          <motion.p 
            className={`text-lead ${styles.heroSubtitle}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            ICON GRAPHICS provides high-quality multicolor offset printing solutions with precision, consistency, and reliability.
          </motion.p>
          
          <motion.div 
            className={styles.heroActions}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <a href="#services" className="btn btn-primary">Explore Services</a>
            <a href="#contact" className="btn btn-secondary">Contact Us</a>
          </motion.div>
        </div>

        <motion.div 
          className={styles.heroVisual}
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className={styles.heroImageWrapper}>
            <img 
              src="/hero_printing.webp" 
              alt="Offset Printing Machine" 
              className={styles.heroImage} 
            />
            
            {/* Animated Printing Effect Overlay */}
            <div className={styles.paperSlot}>
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className={styles.printingPaper}
                  initial={{ y: -60, x: -60, scale: 0.2, rotateZ: 20, rotateX: 75, opacity: 0 }}
                  animate={{ 
                    y: [ -60, 150, 420 - (i * 2), 420 - (i * 2) ],
                    x: [ -60, 200, 500 - (i * 2), 500 - (i * 2) ],
                    scale: [ 0.2, 0.8, 1.3, 1.3 ],
                    rotateZ: [ 20, 20, 20, 20 ],
                    rotateX: [ 75, 40, 10, 10 ],
                    opacity: [ 0, 1, 1, 0 ]
                  }}
                  transition={{ 
                    duration: 4, 
                    times: [0, 0.4, 0.8, 1],
                    repeat: Infinity, 
                    delay: i * 0.5,
                    ease: "easeOut"
                  }}
                  style={{
                    background: `linear-gradient(135deg, ${
                      i % 2 === 0 ? 'var(--color-cyan), var(--color-blue)' : 
                      i % 3 === 0 ? 'var(--color-magenta), var(--color-orange)' : 
                      'var(--color-yellow), var(--color-orange)'
                    })`
                  }}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
