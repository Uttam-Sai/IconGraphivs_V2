import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import styles from './ScrollToTop.module.css';

const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  useEffect(() => {
    const unsub = scrollYProgress.on('change', (v) => setVisible(v > 0.15));
    return unsub;
  }, [scrollYProgress]);

  const scrollUp = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          className={styles.btn}
          onClick={scrollUp}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          aria-label="Scroll to top"
          title="Back to top"
        >
          {/* SVG Progress Ring */}
          <svg className={styles.ring} viewBox="0 0 48 48" aria-hidden="true">
            <circle
              className={styles.ringTrack}
              cx="24" cy="24" r="20"
              strokeWidth="2.5"
              fill="none"
            />
            <motion.circle
              className={styles.ringProgress}
              cx="24" cy="24" r="20"
              strokeWidth="2.5"
              fill="none"
              strokeDasharray="125.66"
              style={{ pathLength: progress }}
            />
          </svg>

          {/* Arrow icon */}
          <ArrowUp size={18} className={styles.arrow} />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default ScrollToTop;
