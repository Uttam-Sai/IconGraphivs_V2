import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import styles from './Strengths.module.css';

const strengthsList = [
  "25+ Years Industry Experience",
  "High-Speed Mitsubishi Offset Machine",
  "Superior Print Quality & Color Accuracy",
  "On-Time Delivery Commitment",
  "Competitive Pricing",
  "Strong Client Relationships"
];

const Strengths = () => {
  return (
    <section id="strengths" className={`section ${styles.strengthsSection}`}>
      <div className="container">
        <div className={styles.grid}>
          
          <motion.div 
            className={styles.content}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="heading-lg">Why Choose <br/><span className="text-gradient">Icon Graphics?</span></h2>
            <p className="text-lead" style={{ marginTop: '1.5rem', marginBottom: '1.5rem' }}>
              At ICON GRAPHICS, we don't just print — we create impactful impressions that help your brand stand out.
            </p>
            <p className="text-lead">
              Our focus is on <strong>Quality, Precision, Speed,</strong> and <strong>Customer Satisfaction.</strong>
            </p>
          </motion.div>

          <motion.div 
            className={styles.listContainer}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className={`glass-panel ${styles.listCard}`}>
              <h3 className="heading-md" style={{ marginBottom: '2rem' }}>Our Strengths</h3>
              <ul className={styles.list}>
                {strengthsList.map((item, index) => (
                  <motion.li 
                    key={index} 
                    className={styles.listItem}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + (index * 0.1) }}
                  >
                    <CheckCircle2 color="var(--color-cyan)" size={24} className={styles.checkIcon} />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Strengths;
