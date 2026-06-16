import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Zap, Droplets, Layers, Settings, ArrowRight } from 'lucide-react';
import styles from './PrintingPress.module.css';

const features = [
  {
    icon: Zap,
    color: 'var(--c-cyan)',
    title: 'High-Speed Production',
    desc: 'Advanced DAIYA Multicolor Press for fast & efficient output — thousands of sheets per hour.',
    value: '10K+', metric: 'sheets/hr'
  },
  {
    icon: Droplets,
    color: 'var(--c-magenta)',
    title: 'Superior Print Quality',
    desc: 'Sharp details, vibrant CMYK colors & consistent results across every single print run.',
    value: '4-Color', metric: 'CMYK Process'
  },
  {
    icon: Layers,
    color: 'var(--c-yellow)',
    title: 'Bulk & Custom Printing',
    desc: 'From 100-copy runs to 100,000+ bulk orders — we scale effortlessly to your needs.',
    value: '100+', metric: 'to 100K copies'
  },
  {
    icon: Settings,
    color: 'var(--c-blue)',
    title: 'Advanced Technology',
    desc: 'Modern DAIYA machinery ensuring precision, consistency, and reliability every time.',
    value: '25+', metric: 'years of craft'
  },
];

const words = [
  { text: 'Design.', color: 'var(--c-cyan)', top: '15%', left: '8%' },
  { text: 'Print.', color: 'var(--c-magenta)', top: '45%', left: '12%' },
  { text: 'Package.', color: 'var(--c-yellow)', top: '72%', left: '6%' },
];

const PrintingPress = () => {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const wordsRef = useRef([]);

  // Parallax scroll effect on image
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  // Mouse 3D tilt
  React.useEffect(() => {
    const container = imageRef.current;
    if (!container) return;
    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 25;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 25;
      wordsRef.current.forEach((w, i) => {
        if (w) {
          w.style.transform = `rotateX(${-y * (0.5 + i * 0.3)}deg) rotateY(${x * (0.5 + i * 0.3)}deg) translateZ(${20 + i * 10}px)`;
        }
      });
    };
    const handleLeave = () => {
      wordsRef.current.forEach(w => {
        if (w) w.style.transform = 'rotateX(0) rotateY(0) translateZ(20px)';
      });
    };
    container.addEventListener('mousemove', handleMouseMove, { passive: true });
    container.addEventListener('mouseleave', handleLeave);
    return () => {
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return (
    <section
      id="press"
      ref={sectionRef}
      className={`section ${styles.section}`}
      aria-labelledby="press-heading"
    >
      <div className={styles.bgOrb} aria-hidden="true" />

      <div className="container">
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label">Our Technology</p>
          <h2 id="press-heading" className={`display-md ${styles.heading}`}>
            Our Printing <span className="text-gradient">Press</span>
          </h2>
          <p className="text-lead" style={{ maxWidth: 500 }}>
            Powered by DAIYA Multicolor technology — precision engineering for consistent, vibrant print results at scale.
          </p>
        </motion.div>

        <div className={styles.content}>
          {/* Image panel */}
          <motion.div
            ref={imageRef}
            className={styles.imagePanel}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className={styles.imageRing} aria-hidden="true" />
            <motion.div className={styles.imageWrapper} style={{ y: imageY }}>
              <img
                src="/offset_printing_machine.webp"
                alt="DAIYA Advanced Multicolor Offset Printing Press at Icon Graphics, Hyderabad"
                className={styles.image}
                loading="lazy"
              />
            </motion.div>

            {/* 3D word overlay */}
            <div className={styles.wordOverlay} aria-hidden="true" style={{ perspective: 1000 }}>
              {words.map((w, i) => (
                <div
                  key={i}
                  className={styles.word3d}
                  ref={el => wordsRef.current[i] = el}
                  style={{ top: w.top, left: w.left, color: w.color, '--wc': w.color }}
                >
                  {w.text}
                </div>
              ))}
            </div>

            {/* DAIYA badge */}
            <div className={styles.pressBadge}>
              <div className={styles.pressBadgeDot} />
              <span>DAIYA PRESS</span>
            </div>

            {/* Corner decorators */}
            <div className={`${styles.corner} ${styles.cornerTL}`} />
            <div className={`${styles.corner} ${styles.cornerBR}`} />
          </motion.div>

          {/* Feature cards */}
          <div className={styles.featuresGrid}>
            {features.map((feat, i) => {
              const Icon = feat.icon;
              return (
                <motion.div
                  key={i}
                  className={styles.featureCard}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                >
                  <div className={styles.featureTop}>
                    <div
                      className={styles.featureIcon}
                      style={{ background: `${feat.color}18`, border: `1px solid ${feat.color}33` }}
                    >
                      <Icon size={22} color={feat.color} />
                    </div>
                    <div className={styles.featureStat}>
                      <span className={styles.featureStatVal} style={{ color: feat.color }}>{feat.value}</span>
                      <span className={styles.featureStatMetric}>{feat.metric}</span>
                    </div>
                  </div>
                  <h4 className={styles.featureTitle}>{feat.title}</h4>
                  <p className={styles.featureDesc}>{feat.desc}</p>
                  <div className={styles.featureBar} style={{ background: feat.color }} />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          className={styles.bottomCta}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className={`glass ${styles.ctaCard}`}>
            <div className={styles.ctaText}>
              <p className={styles.ctaTagline}>Your Vision. Our Print.</p>
              <p className="text-body">We bring ideas to life with precision, color and creativity.</p>
            </div>
            <a href="#contact" className="btn btn-gradient">
              Get a Print Quote <ArrowRight size={16} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PrintingPress;
