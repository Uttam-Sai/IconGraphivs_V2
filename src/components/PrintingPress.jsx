import React from 'react';
import { motion } from 'framer-motion';
import { Settings, Droplets, Layers, Zap } from 'lucide-react';
import styles from './PrintingPress.module.css';

const features = [
  {
    icon: <Zap size={28} color="var(--color-cyan)" />,
    title: "High-Speed Production",
    desc: "Advanced DAIYA Multicolor Press for fast & efficient output."
  },
  {
    icon: <Droplets size={28} color="var(--color-magenta)" />,
    title: "Superior Print Quality",
    desc: "Sharp details, vibrant colors & consistent results every time."
  },
  {
    icon: <Layers size={28} color="var(--color-blue)" />,
    title: "Bulk & Custom Printing",
    desc: "From small runs to large volumes — we handle it all."
  },
  {
    icon: <Settings size={28} color="var(--color-orange)" />,
    title: "Advanced Technology",
    desc: "Modern machinery for precision, quality & reliability."
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const PrintingPress = () => {
  React.useEffect(() => {
    const container = document.querySelector(`.${styles.imageContainer}`);
    if (!container) return;
    
    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const words = container.querySelectorAll(`.${styles.word3d}`);
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 30;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 30;
      words.forEach(w => {
        w.style.transform = `rotateX(${-y}deg) rotateY(${x}deg) translateZ(15px)`;
      });
    };
    
    container.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => container.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="press" className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container">
        
        <motion.div 
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="heading-lg">Our Printing <span className="text-gradient">Press</span></h2>
        </motion.div>

        <div className={styles.content}>
          <motion.div 
            className={styles.imageContainer}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            {/* The generated image will be placed here. Adjust path if necessary. */}
            <img src="/offset_printing_machine.webp" alt="Advanced DAIYA Multicolor Press" className={styles.image} loading="lazy" />
            
            <div className={styles.wordOverlay}>
              <span className={`${styles.word3d} ${styles.word3dDesign}`} data-text="Design.">Design.</span>
              <span className={`${styles.word3d} ${styles.word3dPrint}`} data-text="Print.">Print.</span>
              <span className={`${styles.word3d} ${styles.word3dPackage}`} data-text="Package.">Package.</span>
            </div>

            <div className={styles.imageOverlay}>
              <span className={styles.tag}>DAIYA</span>
            </div>
          </motion.div>

          <motion.div 
            className={styles.featuresGrid}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {features.map((feature, idx) => (
              <motion.div key={idx} className={styles.featureCard} variants={itemVariants}>
                <div className={styles.iconWrapper}>
                  {feature.icon}
                </div>
                <h4 className={styles.featureTitle}>{feature.title}</h4>
                <p className={styles.featureDesc}>{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
          
          <motion.div 
            className={styles.footer}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <p className="text-lead" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
              We bring ideas to life with precision, color and creativity.
            </p>
            <p className="text-lead" style={{ color: 'var(--color-orange)', fontWeight: 700, marginTop: '0.5rem' }}>
              Your Vision. Our Print.
            </p>
          </motion.div>
        </div>
        
      </div>
    </section>
  );
};

export default PrintingPress;
