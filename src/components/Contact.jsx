import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Globe, CheckCircle, Clock, Target, Shield, ArrowRight } from 'lucide-react';
import styles from './Contact.module.css';

const LogoText = ({ size = 'md' }) => (
  <span className={`${styles.logoText} ${styles[`logoText_${size}`]}`}>
    ICON{' '}
    <span style={{ display: 'inline-flex', gap: '0.01em' }}>
      {[['G','#9b51e0'],['R','#4f46e5'],['A','#0ea5e9'],['P','#10b981'],['H','#f59e0b'],['I','#f97316'],['C','#ef4444'],['S','#d946ef']].map(([l, c]) => (
        <span key={l} style={{ color: c }}>{l}</span>
      ))}
    </span>
  </span>
);

const guarantees = [
  { icon: CheckCircle, color: 'var(--c-cyan)', title: 'Premium Quality', desc: 'Unmatched sharpness & vibrant CMYK colors.' },
  { icon: Clock, color: 'var(--c-yellow)', title: 'Timely Delivery', desc: 'Committed to every deadline, always.' },
  { icon: Shield, color: 'var(--c-magenta)', title: 'Customer First', desc: 'Your vision is our top priority.' },
  { icon: Target, color: 'var(--c-blue)', title: 'Precision & Perfection', desc: 'Flawless execution in every print.' },
];

const Contact = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <footer id="contact" className={styles.footer}>
      {/* Gradient top border */}
      <div className={styles.topBorder} />

      {/* Background */}
      <div className={styles.bgMesh} aria-hidden="true" />

      <div className="container">
        {/* Main info + Map */}
        <div className={styles.mainGrid}>
          <motion.div
            className={styles.companyInfo}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7 }}
          >
            {/* Logo */}
            <div className={styles.logo}>
              <svg viewBox="0 0 100 100" width="36" height="36">
                <defs>
                  <linearGradient id="ftLogoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="var(--c-cyan)" />
                    <stop offset="50%" stopColor="var(--c-magenta)" />
                    <stop offset="100%" stopColor="var(--c-yellow)" />
                  </linearGradient>
                </defs>
                <path fillRule="evenodd" clipRule="evenodd"
                  d="M50 4C50 4 8 38 8 68 A42 42 0 0 0 92 68 C92 38 50 4 50 4 Z M50 32C50 32 72 54 72 68 A22 22 0 0 1 28 68 C28 54 50 32 50 32 Z"
                  fill="url(#ftLogoGrad)" />
              </svg>
              <LogoText size="lg" />
            </div>

            <p className={`text-lead ${styles.infoDesc}`}>
              Delivering high-quality multicolor offset printing solutions with precision, consistency, and reliability since 2000.
            </p>

            {/* Contact details */}
            <div className={styles.contactList}>
              {[
                { icon: MapPin, text: 'Opp. Fever Hospital, Nallakunta, Hyderabad — 500044', href: 'https://maps.google.com/maps?q=Fever+Hospital,+Nallakunta,+Hyderabad' },
                { icon: Phone, text: '+91 97041 11234 | +91 90306 41414', href: 'tel:+919704111234' },
                { icon: Mail, text: 'info@icongraphics.co', href: 'mailto:info@icongraphics.co' },
                { icon: Globe, text: 'www.icongraphics.co', href: 'http://www.icongraphics.co' },
              ].map(({ icon: Icon, text, href }, i) => (
                <a key={i} href={href} className={styles.contactItem} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                  <div className={styles.contactIcon}>
                    <Icon size={16} />
                  </div>
                  <span>{text}</span>
                </a>
              ))}
            </div>

            {/* Social links */}
            <div className={styles.socials}>
              <a href="#" className={styles.socialBtn} aria-label="Instagram">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
              <a href="#" className={styles.socialBtn} aria-label="Facebook">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#" className={styles.socialBtn} aria-label="LinkedIn">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            className={styles.mapWrapper}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <div className={styles.mapRing} aria-hidden="true" />
            <iframe
              src="https://maps.google.com/maps?q=Fever%20Hospital,%20Nallakunta,%20Hyderabad&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, display: 'block' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Icon Graphics Location — Nallakunta, Hyderabad"
            />
          </motion.div>
        </div>

        {/* Guarantee Pills */}
        <motion.div
          className={styles.guarantees}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          {guarantees.map(({ icon: Icon, color, title, desc }, i) => (
            <div key={i} className={styles.guaranteeItem}>
              <div className={styles.guaranteeIcon} style={{ background: `${color}18`, border: `1px solid ${color}33` }}>
                <Icon size={18} color={color} />
              </div>
              <div>
                <h4 className={styles.guaranteeTitle}>{title}</h4>
                <p className={styles.guaranteeDesc}>{desc}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Gradient divider */}
        <div className="gradient-divider" />

        {/* Links Grid */}
        <div className={styles.linksGrid}>
          {/* Brand */}
          <div className={styles.brandCol}>
            <div className={styles.logoSmall}>
              <svg viewBox="0 0 100 100" width="24" height="24">
                <path fillRule="evenodd" clipRule="evenodd"
                  d="M50 4C50 4 8 38 8 68 A42 42 0 0 0 92 68 C92 38 50 4 50 4 Z M50 32C50 32 72 54 72 68 A22 22 0 0 1 28 68 C28 54 50 32 50 32 Z"
                  fill="url(#ftLogoGrad)" />
              </svg>
              <LogoText size="sm" />
            </div>
            <p className={styles.brandDesc}>
              Icon Graphics is Hyderabad's top-tier offset printing press — specializing in multicolor commercial printing, books, corporate collateral, and packaging.
            </p>
          </div>

          {/* Services */}
          <div className={styles.linkCol}>
            <h4 className={styles.linkColTitle}>Services</h4>
            <ul className={styles.linkList}>
              {['Offset Printing', 'Cosmetics Packaging', 'Perfect Bindery Books', 'Marketing Brochures', 'Corporate Printing'].map(s => (
                <li key={s}><a href="#services" className={styles.footerLink}>{s}</a></li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className={styles.linkCol}>
            <h4 className={styles.linkColTitle}>Quick Links</h4>
            <ul className={styles.linkList}>
              {[['About Us','#about'],['Services','#services'],['Why Us','#strengths'],['Press','#press'],['Contact','#contact']].map(([name, href]) => (
                <li key={name}><a href={href} className={styles.footerLink}>{name}</a></li>
              ))}
            </ul>
          </div>

          {/* Inquiries */}
          <div className={styles.inquiryCol}>
            <h4 className={styles.linkColTitle}>Get Updates</h4>
            <p className={styles.inquiryText}>Subscribe for print tips and special offers.</p>
            {submitted ? (
              <div className={styles.thankYou}>
                <CheckCircle size={16} color="var(--c-cyan)" />
                <span>Thanks! We'll be in touch.</span>
              </div>
            ) : (
              <form className={styles.inquiryForm} onSubmit={handleSubmit}>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className={styles.inquiryInput}
                  aria-label="Email for updates"
                />
                <button type="submit" className={styles.inquiryBtn} aria-label="Subscribe">
                  <ArrowRight size={16} />
                </button>
              </form>
            )}

            <div className={styles.businessHours}>
              <div className={styles.hoursDot} />
              <span>Mon–Sat: 9AM – 7PM IST</span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} <LogoText size="xs" /> — All Rights Reserved.
          </p>
          <p className={styles.bottomLinks}>
            <a href="#" className={styles.bottomLink}>Privacy Policy</a>
            <span>·</span>
            <a href="#" className={styles.bottomLink}>Terms of Use</a>
            <span>·</span>
            <a href="/sitemap.xml" className={styles.bottomLink}>Sitemap</a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
