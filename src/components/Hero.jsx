import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Zap, Award } from 'lucide-react';
import styles from './Hero.module.css';

// Ink blob particles
const InkBlobs = () => (
  <div className={styles.blobContainer} aria-hidden="true">
    <div className={`${styles.blob} ${styles.blob1}`} />
    <div className={`${styles.blob} ${styles.blob2}`} />
    <div className={`${styles.blob} ${styles.blob3}`} />
    <div className={`${styles.blob} ${styles.blob4}`} />
  </div>
);


// Floating stat badges
const statBadges = [
  { icon: <Award size={14} />, label: '25+ Years', sub: 'Experience' },
  { icon: <Star size={14} />, label: '1000+', sub: 'Projects Delivered' },
  { icon: <Zap size={14} />, label: 'DAIYA', sub: 'Multicolor Press' },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
};

const Hero = () => {
  const wordsRef = useRef([]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      wordsRef.current.forEach((w, i) => {
        if (w) {
          const depth = 1 + i * 0.5;
          w.style.transform = `rotateX(${-y * depth * 0.5}deg) rotateY(${x * depth * 0.5}deg) translateZ(${10 + i * 5}px)`;
        }
      });
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className={styles.hero} aria-label="Hero section">
      <div className={styles.bgGrid} aria-hidden="true" />
      <InkBlobs />

      <div className={`container ${styles.container}`}>
        {/* Left: Content */}
        <motion.div
          className={styles.content}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Eyebrow */}
          <motion.div variants={itemVariants} className={styles.eyebrow}>
            <span className="section-label">Hyderabad's Premier Print House</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1 variants={itemVariants} className={styles.title}>
            <div className={styles.titleRow}>
              <span>We Print Your</span>
            </div>
            <div className={styles.titleRow}>
              <span
                className={`${styles.word3d} ${styles.wordVision}`}
                ref={el => wordsRef.current[0] = el}
                data-text="Vision"
              >
                Vision
              </span>
              <span className={styles.titleInto}> into</span>
            </div>
            <div className={styles.titleRow}>
              <span
                className={`${styles.word3d} ${styles.wordReality}`}
                ref={el => wordsRef.current[1] = el}
                data-text="Reality."
              >
                Reality.
              </span>
            </div>
          </motion.h1>

          {/* Subtitle */}
          <motion.p variants={itemVariants} className={`text-lead ${styles.subtitle}`}>
            ICON GRAPHICS delivers high-quality multicolor offset printing solutions — brochures, books, packaging, corporate, and beyond — with precision, consistency, and passion.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className={styles.actions}>
            <a href="#services" className={`btn btn-gradient ${styles.btnPrimary}`}>
              Explore Services <ArrowRight size={16} />
            </a>
            <a href="#contact" className={`btn btn-secondary`}>
              Get a Quote
            </a>
          </motion.div>

          {/* Stat Badges */}
          <motion.div variants={itemVariants} className={styles.badges}>
            {statBadges.map((b, i) => (
              <div key={i} className={styles.badge}>
                <span className={styles.badgeIcon}>{b.icon}</span>
                <div>
                  <div className={styles.badgeLabel}>{b.label}</div>
                  <div className={styles.badgeSub}>{b.sub}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right: Visual */}
        <motion.div
          className={styles.visual}
          initial={{ opacity: 0, scale: 0.9, x: 60 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className={styles.imageFrame}>
            {/* Gradient border ring */}
            <div className={styles.imageRing} aria-hidden="true" />

            <img
              src="/hero_printing.webp"
              alt="Premium Offset Printing Machine at Icon Graphics, Hyderabad"
              className={styles.heroImage}
              loading="eager"
              fetchPriority="high"
            />

            {/* Floating overlay label */}
            <div className={styles.overlayBadge} aria-hidden="true">
              <span className={styles.overlayBadgeText}>DAIYA PRESS</span>
            </div>
          </div>

          {/* Floating accent cards */}
          <motion.div
            className={`${styles.floatingCard} ${styles.floatingCardLeft}`}
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
          >
            <div className={styles.floatingCardDot} style={{ background: 'var(--c-cyan)' }} />
            <div>
              <div className={styles.floatingCardTitle}>Print Quality</div>
              <div className={styles.floatingCardSub}>Superior Offset</div>
            </div>
          </motion.div>

          <motion.div
            className={`${styles.floatingCard} ${styles.floatingCardRight}`}
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
            aria-hidden="true"
          >
            <div className={styles.floatingCardDot} style={{ background: 'var(--c-magenta)' }} />
            <div>
              <div className={styles.floatingCardTitle}>On-Time</div>
              <div className={styles.floatingCardSub}>Every Delivery</div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className={styles.bottomFade} aria-hidden="true" />
    </section>
  );
};

export default Hero;
