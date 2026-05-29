import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Globe, Droplets, CheckCircle, Clock, Target } from 'lucide-react';
import styles from './Contact.module.css';

const Contact = () => {
  return (
    <footer id="contact" className={`section ${styles.footer}`}>
      <div className="container">
        <div className={styles.grid}>
          
          <motion.div 
            className={styles.companyInfo}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
          >
            <div className={styles.logo}>
              <Droplets color="var(--color-magenta)" size={32} />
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
            </div>
            <p className="text-lead" style={{ marginTop: '1.5rem', marginBottom: '2rem' }}>
              Delivering high-quality multicolor offset printing solutions with precision, consistency, and reliability.
            </p>
            
            <div className={styles.contactDetails}>
              <div className={styles.contactItem}>
                <MapPin className={styles.icon} size={20} />
                <span>Nallakunta, Opp Fever Hospital, Hyderabad</span>
              </div>
              <div className={styles.contactItem}>
                <Phone className={styles.icon} size={20} />
                <span>
                  <a href="tel:+919704111234" className={styles.contactLink}>+91 9704111234</a>
                  <br />
                  <a href="tel:+919030641414" className={styles.contactLink}>+91 9030641414</a>
                </span>
              </div>
              <div className={styles.contactItem}>
                <Mail className={styles.icon} size={20} />
                <span>
                  <a href="mailto:info@icongraphics.co" className={styles.contactLink}>info@icongraphics.co</a>
                </span>
              </div>
              <div className={styles.contactItem}>
                <Globe className={styles.icon} size={20} />
                <span>
                  <a href="http://www.icongraphics.co" target="_blank" rel="noopener noreferrer" className={styles.contactLink}>www.icongraphics.co</a>
                </span>
              </div>
            </div>
          </motion.div>

          {/* Google Maps Location */}
          <motion.div 
            className={styles.mapContainer}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ borderRadius: '24px', overflow: 'hidden', height: '100%', minHeight: '400px', width: '100%', border: '1px solid rgba(0,0,0,0.05)', boxShadow: '0 10px 30px rgba(0,0,0,0.03)' }}
          >
            <iframe 
              src="https://maps.google.com/maps?q=Fever%20Hospital,%20Nallakunta,%20Hyderabad&t=&z=15&ie=UTF8&iwloc=&output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Maps Location for Icon Graphics"
            ></iframe>
          </motion.div>

        </div>

        <motion.div 
          className={styles.guarantees}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className={`glass-panel ${styles.guaranteeCard}`}>
            <div className={styles.gItem}>
              <div className={styles.gIcon}><CheckCircle size={24} color="var(--color-blue)" /></div>
              <div>
                <h4 className={styles.gTitle}>Premium Quality</h4>
                <p className={styles.gDesc}>Unmatched sharpness and vibrant colors.</p>
              </div>
            </div>
            <div className={styles.gItem}>
              <div className={styles.gIcon}><Clock size={24} color="var(--color-orange)" /></div>
              <div>
                <h4 className={styles.gTitle}>Timely Delivery</h4>
                <p className={styles.gDesc}>Committed to meeting your deadlines.</p>
              </div>
            </div>
            <div className={styles.gItem}>
              <div className={styles.gIcon}><CheckCircle size={24} color="var(--color-cyan)" /></div>
              <div>
                <h4 className={styles.gTitle}>Customer Satisfaction</h4>
                <p className={styles.gDesc}>Your vision is our top priority.</p>
              </div>
            </div>
            <div className={styles.gItem}>
              <div className={styles.gIcon}><Target size={24} color="var(--color-magenta)" /></div>
              <div>
                <h4 className={styles.gTitle}>Precision & Perfection</h4>
                <p className={styles.gDesc}>Flawless execution in every print.</p>
              </div>
            </div>
          </div>
        </motion.div>
        
        <div className={styles.linksGrid}>
          {/* Col 1 */}
          <div className={styles.identityCol}>
            <div className={styles.logo}>
              <Droplets color="var(--color-magenta)" size={24} />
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
            </div>
            <p className={styles.linksDesc}>
              Icon Graphics is a top-tier offset printing press in Hyderabad offering premium design, print, and packaging solutions. Specializing in multicolor commercial printing, books, and corporate prints with over 25 years of excellence.
            </p>
            <div className={styles.socials}>
              <a href="#" className={styles.socialLink} aria-label="Instagram"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg></a>
              <a href="#" className={styles.socialLink} aria-label="Facebook"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg></a>
              <a href="#" className={styles.socialLink} aria-label="LinkedIn"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg></a>
            </div>
          </div>

          {/* Col 2 */}
          <div className={styles.linksCol}>
            <h4 className={styles.columnTitle}>Services</h4>
            <ul className={styles.linksList}>
              <li><a href="#services" className={styles.footerLink}>Offset Printing</a></li>
              <li><a href="#services" className={styles.footerLink}>Cosmetics Packaging</a></li>
              <li><a href="#services" className={styles.footerLink}>Perfect Bindery Books</a></li>
              <li><a href="#services" className={styles.footerLink}>Marketing Brochures</a></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div className={styles.linksCol}>
            <h4 className={styles.columnTitle}>Quick Links</h4>
            <ul className={styles.linksList}>
              <li><a href="#about" className={styles.footerLink}>About Us</a></li>
              <li><a href="#services" className={styles.footerLink}>Services</a></li>
              <li><a href="#strengths" className={styles.footerLink}>Why Us</a></li>
              <li><a href="#press" className={styles.footerLink}>Press</a></li>
              <li><a href="#contact" className={styles.footerLink}>Contact</a></li>
            </ul>
          </div>

          {/* Col 4 */}
          <div className={styles.newsletterCol}>
            <h4 className={styles.columnTitle}>Inquiries</h4>
            <p className={styles.newsletterText}>Subscribe to receive latest updates.</p>
            <form className={styles.newsForm} onSubmit={(e) => e.preventDefault()}>
              <input type="email" required className={styles.newsInput} placeholder="Estimate Email..." />
              <button type="submit" className={styles.newsBtn} aria-label="Subscribe">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
              </button>
            </form>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <p>
            &copy; {new Date().getFullYear()} Icon{' '}
            <span style={{ fontWeight: 'inherit', letterSpacing: 'inherit', display: 'inline-flex', gap: '0.02em' }}>
              <span style={{ color: '#9b51e0' }}>G</span>
              <span style={{ color: '#4f46e5' }}>r</span>
              <span style={{ color: '#0ea5e9' }}>a</span>
              <span style={{ color: '#10b981' }}>p</span>
              <span style={{ color: '#f59e0b' }}>h</span>
              <span style={{ color: '#f97316' }}>i</span>
              <span style={{ color: '#ef4444' }}>c</span>
              <span style={{ color: '#d946ef' }}>s</span>
            </span>
            . All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
