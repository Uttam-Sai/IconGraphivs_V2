import React from 'react';
import { motion } from 'framer-motion';
import { Eye, Target, Sparkles } from 'lucide-react';
import styles from './VisionMission.module.css';

const cards = [
  {
    icon: Eye,
    iconColor: 'var(--c-cyan)',
    bgColor: 'rgba(0, 212, 255, 0.12)',
    label: 'Our Vision',
    title: 'To Be the Most Trusted Print Partner',
    text: 'At ICON GRAPHICS, we create impactful impressions that help your brand stand out. Our relentless focus on Quality, Precision, Speed, and Customer Satisfaction drives everything we do.',
    grad: 'linear-gradient(135deg, var(--c-cyan), var(--c-blue))',
    delay: 0,
  },
  {
    icon: Target,
    iconColor: 'var(--c-magenta)',
    bgColor: 'rgba(255, 0, 128, 0.12)',
    label: 'Our Mission',
    title: 'Premium Printing, Delivered Flawlessly',
    text: 'To provide customers with premium printing services using advanced technology and skilled expertise, while maintaining the highest standards of quality, reliability, and on-time delivery.',
    grad: 'linear-gradient(135deg, var(--c-magenta), var(--c-yellow))',
    delay: 0.15,
  },
];

const VisionMission = () => (
  <section className={`section ${styles.section}`} aria-labelledby="vision-heading">
    {/* Animated mesh background */}
    <div className={styles.meshBg} aria-hidden="true" />
    <div className={styles.orb1} aria-hidden="true" />
    <div className={styles.orb2} aria-hidden="true" />

    <div className="container">
      {/* Section header */}
      <motion.div
        className={styles.header}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="section-label">Our Philosophy</p>
        <h2 id="vision-heading" className={`display-md ${styles.heading}`}>
          Vision & <span className="text-gradient-cyan">Mission</span>
        </h2>
      </motion.div>

      {/* Cards */}
      <div className={styles.grid}>
        {cards.map((card, i) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={i}
              className={`glass-strong ${styles.card}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, delay: card.delay, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6 }}
            >
              {/* Top gradient line */}
              <div className={styles.cardLine} style={{ background: card.grad }} />

              {/* Icon */}
              <div className={styles.iconRow}>
                <div className={styles.iconBubble} style={{ background: card.bgColor }}>
                  <Icon size={28} color={card.iconColor} />
                </div>
                <span className={styles.cardLabel} style={{ color: card.iconColor }}>
                  {card.label}
                </span>
              </div>

              {/* Text */}
              <h3 className={`heading-md ${styles.cardTitle}`}>{card.title}</h3>
              <p className={`text-body ${styles.cardText}`}>{card.text}</p>

              {/* Decorative sparkle */}
              <div className={styles.sparkle} aria-hidden="true">
                <Sparkles size={16} color={card.iconColor} opacity={0.3} />
              </div>

              {/* Glow bg */}
              <div
                className={styles.cardGlow}
                style={{ background: `radial-gradient(circle at 30% 30%, ${card.bgColor}, transparent 70%)` }}
              />
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);

export default VisionMission;
