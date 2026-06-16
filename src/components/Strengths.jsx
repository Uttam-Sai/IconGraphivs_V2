import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Clock, Star, Zap, Users, Award, Printer, Shield } from 'lucide-react';
import styles from './Strengths.module.css';

const strengths = [
  { icon: Award, label: '25+ Years Industry Experience', color: 'var(--c-cyan)' },
  { icon: Printer, label: 'High-Speed DAIYA Multicolor Press', color: 'var(--c-magenta)' },
  { icon: Star, label: 'Superior Print Quality & Color Accuracy', color: 'var(--c-yellow)' },
  { icon: Clock, label: 'On-Time Delivery Commitment', color: 'var(--c-blue)' },
  { icon: Zap, label: 'Competitive Pricing', color: 'var(--c-orange)' },
  { icon: Users, label: 'Strong Client Relationships', color: 'var(--c-violet)' },
];

// Infinite marquee trust items
const marqueeItems = [
  'Offset Printing', 'Packaging', 'Book Printing', 'Corporate Collateral',
  'Brochures', 'Calendars', 'Medical Boxes', 'Wedding Cards',
  'Marketing Materials', 'Mono Cartons', 'Bulk Printing', 'Fast Delivery',
];

const Strengths = () => (
  <section id="strengths" className={`section ${styles.section}`} aria-labelledby="strengths-heading">
    {/* Background */}
    <div className={styles.bgOrb} aria-hidden="true" />

    {/* Marquee Banner */}
    <div className={styles.marqueeWrapper} aria-hidden="true">
      <div className={styles.marqueeTrack}>
        {[...marqueeItems, ...marqueeItems].map((item, i) => (
          <span key={i} className={styles.marqueeItem}>
            <span className={styles.marqueeDot}>✦</span>
            {item}
          </span>
        ))}
      </div>
    </div>

    <div className="container">
      <div className={styles.grid}>
        {/* Left Content */}
        <motion.div
          className={styles.textSide}
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="section-label">Why Choose Us</p>
          <h2 id="strengths-heading" className={`display-md ${styles.heading}`}>
            Built on
            <br />
            <span className="text-gradient">Trust &</span>
            <br />
            Excellence
          </h2>
          <p className="text-lead">
            At ICON GRAPHICS, we don't just print — we create impactful impressions that help your brand stand out. Our focus is on Quality, Precision, Speed, and Customer Satisfaction.
          </p>
          <p className="text-body">
            Every print job we take on is treated with the same level of care and expertise — whether it's a 100-copy brochure or a 50,000-copy book run.
          </p>

          <a href="#contact" className={`btn btn-primary ${styles.cta}`}>
            Start Your Print Project
          </a>
        </motion.div>

        {/* Right Strength Cards */}
        <motion.div
          className={styles.strengthsSide}
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className={`glass-strong ${styles.strengthsCard}`}>
            <h3 className={`heading-sm ${styles.cardHeading}`}>Our Strengths</h3>
            <ul className={styles.list}>
              {strengths.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.li
                    key={i}
                    className={styles.listItem}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.09, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className={styles.listIcon} style={{ background: `${item.color}18`, border: `1px solid ${item.color}33` }}>
                      <Icon size={16} color={item.color} />
                    </div>
                    <span className={styles.listText}>{item.label}</span>
                    <div className={styles.listCheck}>
                      <CheckCircle2 size={14} color={item.color} />
                    </div>
                  </motion.li>
                );
              })}
            </ul>

            {/* Decorative bar */}
            <div className={styles.cardDecor} />
          </div>
        </motion.div>
      </div>
    </div>

    {/* Bottom Marquee */}
    <div className={`${styles.marqueeWrapper} ${styles.marqueeBottom}`} aria-hidden="true">
      <div className={`${styles.marqueeTrack} ${styles.marqueeReverse}`}>
        {[...marqueeItems.slice(6), ...marqueeItems, ...marqueeItems.slice(6)].map((item, i) => (
          <span key={i} className={`${styles.marqueeItem} ${styles.marqueeItemAlt}`}>
            <span className={styles.marqueeDot}>◆</span>
            {item}
          </span>
        ))}
      </div>
    </div>
  </section>
);

export default Strengths;
