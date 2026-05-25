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
              <span className={styles.logoText}>ICON GRAPHICS</span>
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
                <span>+91 9704111234<br/>+91 9030641414</span>
              </div>
              <div className={styles.contactItem}>
                <Mail className={styles.icon} size={20} />
                <span>info@icongraphics.co</span>
              </div>
              <div className={styles.contactItem}>
                <Globe className={styles.icon} size={20} />
                <span>www.icongraphics.co</span>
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
        
        <div className={styles.bottomBar}>
          <p>&copy; {new Date().getFullYear()} Icon Graphics. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
