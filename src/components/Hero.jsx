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

// CMYK ink-drop particle system
const InkParticles = () => (
  <div className={styles.particles} aria-hidden="true">
    {Array.from({ length: 20 }).map((_, i) => (
      <div
        key={i}
        className={styles.particle}
        style={{
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          animationDelay: `${Math.random() * 6}s`,
          animationDuration: `${4 + Math.random() * 6}s`,
          '--color': ['var(--c-cyan)','var(--c-magenta)','var(--c-yellow)','var(--c-blue)','var(--c-violet)'][i % 5],
          width: `${3 + Math.random() * 5}px`,
          height: `${3 + Math.random() * 5}px`,
        }}
      />
    ))}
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
      {/* Background layers */}
      <div className={styles.bgGrid} aria-hidden="true" />
      <InkBlobs />
      <InkParticles />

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

            {/* Animated printing papers */}
            <div className={styles.paperSlot} aria-hidden="true">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className={styles.paper}
                  initial={{ y: -80, x: -60, scale: 0.15, rotateZ: 18, rotateX: 80, opacity: 0 }}
                  animate={{
                    y: [-80, 120, 400 - i * 3, 400 - i * 3],
                    x: [-60, 180, 460 - i * 3, 460 - i * 3],
                    scale: [0.15, 0.75, 1.2, 1.2],
                    rotateZ: [18, 18, 18, 18],
                    rotateX: [80, 42, 8, 8],
                    opacity: [0, 1, 1, 0],
                  }}
                  transition={{
                    duration: 4.5,
                    times: [0, 0.38, 0.78, 1],
                    repeat: Infinity,
                    delay: i * 0.6,
                    ease: 'easeOut',
                  }}
                  style={{
                    background: `linear-gradient(135deg, ${
                      i % 3 === 0 ? 'var(--c-cyan), var(--c-blue)' :
                      i % 3 === 1 ? 'var(--c-magenta), var(--c-violet)' :
                      'var(--c-yellow), var(--c-orange)'
                    })`,
                  }}
                />
              ))}
            </div>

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
