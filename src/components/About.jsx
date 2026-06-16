import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import styles from './About.module.css';

// Animated counter hook
const useCounter = (target, duration = 2000, enabled = false) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!enabled) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration, enabled]);
  return count;
};

const StatCard = ({ value, suffix, label, color, delay }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const count = useCounter(value, 1800, inView);

  return (
    <motion.div
      ref={ref}
      className={styles.statCard}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      style={{ '--card-color': color }}
    >
      <div className={styles.statNumber}>
        <span className={styles.statCount}>{count}</span>
        <span className={styles.statSuffix}>{suffix}</span>
      </div>
      <div className={styles.statLabel}>{label}</div>
      <div className={styles.statBar} />
    </motion.div>
  );
};

const stats = [
  { value: 25, suffix: '+', label: 'Years of Excellence', color: 'var(--c-cyan)', delay: 0 },
  { value: 1000, suffix: '+', label: 'Projects Delivered', color: 'var(--c-magenta)', delay: 0.1 },
  { value: 6, suffix: '', label: 'Print Specializations', color: 'var(--c-yellow)', delay: 0.2 },
  { value: 100, suffix: '%', label: 'Client Satisfaction', color: 'var(--c-blue)', delay: 0.3 },
];

const About = () => {
  return (
    <section id="about" className={`section ${styles.section}`} aria-labelledby="about-heading">
      {/* Background orb */}
      <div className={styles.bgOrb} aria-hidden="true" />

      <div className="container">
        <div className={styles.grid}>
          {/* Left: Text */}
          <motion.div
            className={styles.textSide}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="section-label">Who We Are</p>

            <h2 id="about-heading" className={`display-md ${styles.heading}`}>
              Crafting Print
              <br />
              <span className="text-gradient">Excellence</span>
              <br />
              Since 2000
            </h2>

            <div className={styles.textBlocks}>
              <p className="text-lead">
                <strong style={{ color: 'var(--text-primary)', fontWeight: 700 }}>ICON GRAPHICS</strong> is a
                professionally managed offset printing press delivering high-quality multicolor
                printing solutions with precision, consistency, and reliability.
              </p>
              <p className="text-body">
                With over <strong style={{ color: 'var(--c-cyan)' }}>25+ years</strong> of rich industry
                experience, we've built a strong reputation for premium print quality, timely delivery,
                and customer satisfaction across Hyderabad and Telangana.
              </p>
              <p className="text-body">
                Equipped with advanced <strong style={{ color: 'var(--c-yellow)' }}>DAIYA Multicolor Press</strong> technology,
                we specialize in handling bulk production and fully customized printing requirements.
              </p>
            </div>

            <div className={styles.highlights}>
              {['Nallakunta, Hyderabad', 'Telangana & A.P. Wide Reach', 'ISO-Quality Standards'].map((item, i) => (
                <div key={i} className={styles.highlightItem}>
                  <div className={styles.highlightDot} />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <a href="#services" className={`btn btn-ghost ${styles.cta}`}>
              Explore Our Services
            </a>
          </motion.div>

          {/* Right: Stats */}
          <div className={styles.statsSide}>
            <div className={styles.statsGrid}>
              {stats.map((s, i) => (
                <StatCard key={i} {...s} />
              ))}
            </div>

            {/* Quote card */}
            <motion.div
              className={`glass ${styles.quoteCard}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className={styles.quoteMark}>"</div>
              <p className={styles.quoteText}>
                We don't just print — we create impactful impressions that help your brand stand out.
              </p>
              <div className={styles.quoteAuthor}>— Icon Graphics Team</div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
