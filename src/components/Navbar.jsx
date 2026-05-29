import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import styles from './Navbar.module.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Why Us', href: '#strengths' },
    { name: 'Press', href: '#press' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.navContainer}`}>
        <a href="#" className={styles.logo}>
          <motion.div 
            className={styles.logoMark}
            style={{ perspective: 1000 }}
          >
            <motion.svg 
              viewBox="0 0 100 100" 
              className={styles.logoSvg}
              animate={{ rotateY: [0, 360] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              style={{ transformStyle: "preserve-3d" }}
            >
               <path 
                 fillRule="evenodd" clipRule="evenodd"
                 d="M50 0 C50 0, 10 40, 10 70 A40 40 0 0 0 90 70 C90 40, 50 0, 50 0 Z M50 30 C50 30, 75 55, 75 70 A25 25 0 0 1 25 70 C25 55, 50 30, 50 30 Z" 
                 fill="url(#logoGradient)"
               />
               <defs>
                 <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                   <stop offset="0%" stopColor="var(--color-cyan)" />
                   <stop offset="25%" stopColor="var(--color-blue)" />
                   <stop offset="50%" stopColor="var(--color-magenta)" />
                   <stop offset="75%" stopColor="var(--color-orange)" />
                   <stop offset="100%" stopColor="var(--color-yellow)" />
                 </linearGradient>
               </defs>
            </motion.svg>
          </motion.div>
          <span className={styles.logoText}>
            ICON{' '}
            <span style={{ fontWeight: 'inherit', letterSpacing: 'inherit', display: 'inline-flex', gap: '0.02em' }}>
              <span style={{ color: '#9b51e0' }}>G</span>
              <span style={{ color: '#4f46e5' }}>R</span>
              <span style={{ color: '#0ea5e9' }}>A</span>
              <span style={{ color: '#10b981' }}>P</span>
              <span style={{ color: '#f59e0b' }}>H</span>
              <span style={{ color: '#f97316' }}>I</span>
              <span style={{ color: '#ef4444' }}>C</span>
              <span style={{ color: '#d946ef' }}>S</span>
            </span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className={styles.desktopNav}>
          <ul className={styles.navLinks}>
            {navLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href} className={styles.navLink}>{link.name}</a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className={styles.mobileToggle} 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className={styles.mobileNav}
        >
          <ul className={styles.mobileNavLinks}>
            {navLinks.map((link) => (
              <li key={link.name}>
                <a 
                  href={link.href} 
                  className={styles.mobileNavLink}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      )}
    </header>
  );
};

export default Navbar;
