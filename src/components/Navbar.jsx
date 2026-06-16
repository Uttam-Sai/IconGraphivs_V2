import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';
import styles from './Navbar.module.css';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Post-Press', href: '#finishing' },
  { name: 'Why Us', href: '#strengths' },
  { name: 'Press', href: '#press' },
  { name: 'Contact', href: '#contact' },
];

const LogoMark = () => (
  <a href="#" className={styles.logo} aria-label="Icon Graphics Home">
    <div className={styles.logoIcon}>
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.logoSvg}>
        <defs>
          <linearGradient id="navLogoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--c-cyan)" />
            <stop offset="33%" stopColor="var(--c-blue)" />
            <stop offset="66%" stopColor="var(--c-magenta)" />
            <stop offset="100%" stopColor="var(--c-yellow)" />
          </linearGradient>
        </defs>
        <path
          fillRule="evenodd" clipRule="evenodd"
          d="M50 4C50 4, 8 38, 8 68 A42 42 0 0 0 92 68 C92 38, 50 4, 50 4 Z M50 32C50 32, 72 54, 72 68 A22 22 0 0 1 28 68 C28 54, 50 32, 50 32 Z"
          fill="url(#navLogoGrad)"
        />
      </svg>
    </div>
    <div className={styles.logoText}>
      <span className={styles.logoIcon_text}>ICON</span>
      <span className={styles.logoGraphics}>
        {['G','R','A','P','H','I','C','S'].map((l, i) => (
          <span key={i} style={{ color: ['#9b51e0','#4f46e5','#0ea5e9','#10b981','#f59e0b','#f97316','#ef4444','#d946ef'][i] }}>
            {l}
          </span>
        ))}
      </span>
    </div>
  </a>
);

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 30);
  });

  // Active section tracking
  useEffect(() => {
    const sections = navLinks.map(l => l.href.replace('#', ''));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const handleNavClick = () => setMobileOpen(false);

  return (
    <>
      <motion.header
        className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className={`container ${styles.nav}`}>
          <LogoMark />

          {/* Desktop Navigation */}
          <nav className={styles.desktopNav} aria-label="Main navigation">
            <ul className={styles.navList}>
              {navLinks.map((link) => (
                <li key={link.name} className={styles.navItem}>
                  <a
                    href={link.href}
                    className={`${styles.navLink} ${activeSection === link.href.replace('#', '') ? styles.active : ''}`}
                  >
                    {link.name}
                    <span className={styles.navLinkUnderline} />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.navActions}>
            <a href="#contact" className={`btn btn-primary ${styles.ctaBtn}`}>
              Get Quote
            </a>
            <button
              className={styles.mobileToggle}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={mobileOpen ? 'close' : 'open'}
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 90 }}
                  transition={{ duration: 0.2 }}
                >
                  {mobileOpen ? <X size={22} /> : <Menu size={22} />}
                </motion.div>
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* Progress bar */}
        <motion.div className={styles.progressBar} style={{ scaleX: scrollY }} />
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className={styles.mobileOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMobileOpen(false)}
          >
            <motion.nav
              className={styles.mobileMenu}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onClick={e => e.stopPropagation()}
              aria-label="Mobile navigation"
            >
              <div className={styles.mobileMenuHeader}>
                <LogoMark />
                <button
                  className={styles.mobileClose}
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                >
                  <X size={24} />
                </button>
              </div>

              <ul className={styles.mobileNavList}>
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.name}
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <a
                      href={link.href}
                      className={styles.mobileNavLink}
                      onClick={handleNavClick}
                    >
                      <span className={styles.mobileNavNum}>0{i + 1}</span>
                      {link.name}
                    </a>
                  </motion.li>
                ))}
              </ul>

              <div className={styles.mobileFooter}>
                <a href="tel:+919704111234" className={styles.mobileContact}>
                  +91 97041 11234
                </a>
                <a href="#contact" className="btn btn-gradient" onClick={handleNavClick}>
                  Get a Quote
                </a>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
