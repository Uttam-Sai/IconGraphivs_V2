import React from 'react';
import { motion } from 'framer-motion';
import { Eye, Target } from 'lucide-react';
import styles from './VisionMission.module.css';

const VisionMission = () => {
  return (
    <section className={`section dark-section ${styles.section}`}>
      <div className="container">
        <div className={styles.grid}>
          
          <motion.div 
            className={`glass-panel ${styles.card}`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className={styles.iconHeader}>
              <div className={styles.iconWrapper} style={{ backgroundColor: 'rgba(0, 85, 255, 0.2)' }}>
                <Eye color="var(--color-cyan)" size={32} />
              </div>
              <h3 className="heading-md">Our Vision</h3>
            </div>
            <p className={styles.text}>
              At ICON GRAPHICS, we don't just print — we create impactful impressions that help your brand stand out. Our focus is on Quality, Precision, Speed, and Customer Satisfaction.
            </p>
          </motion.div>

          <motion.div 
            className={`glass-panel ${styles.card}`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className={styles.iconHeader}>
              <div className={styles.iconWrapper} style={{ backgroundColor: 'rgba(229, 0, 127, 0.2)' }}>
                <Target color="var(--color-magenta)" size={32} />
              </div>
              <h3 className="heading-md">Our Mission</h3>
            </div>
            <p className={styles.text}>
              To provide customers with premium printing services using advanced technology and skilled expertise while maintaining high standards of quality and reliability.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default VisionMission;
