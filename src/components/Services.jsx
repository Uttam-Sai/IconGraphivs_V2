import React from 'react';
import { motion } from 'framer-motion';
import { FileText, BookOpen, Package, Briefcase, Gift, Layers } from 'lucide-react';
import styles from './Services.module.css';

const servicesData = [
  {
    icon: <FileText size={32} color="var(--color-cyan)" />,
    title: "Commercial Printing",
    description: "Brochures, Flyers, Posters",
    image: "/service_commercial.webp"
  },
  {
    icon: <BookOpen size={32} color="var(--color-blue)" />,
    title: "Book & Publication",
    description: "Text Books, Notebooks, Magazines",
    image: "/service_books.webp"
  },
  {
    icon: <Package size={32} color="var(--color-magenta)" />,
    title: "Packaging Printing",
    description: "Medical Boxes, Mono Cartons",
    image: "/service_packaging.webp"
  },
  {
    icon: <Briefcase size={32} color="var(--color-orange)" />,
    title: "Corporate Printing",
    description: "Letterheads, Bill Books",
    image: "/service_corporate.webp"
  },
  {
    icon: <Gift size={32} color="var(--color-yellow)" />,
    title: "Special Printing",
    description: "Calendars, Invitation Cards, Gift",
    image: "/service_special.webp"
  },
  {
    icon: <Layers size={32} color="var(--color-cyan)" />,
    title: "Brochures & Folders",
    description: "Tri-Fold Leaflets, Presentation Folders",
    image: "/service_brochures.webp"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
  }
};

const Services = () => {
  return (
    <section id="services" className="section">
      <div className="container">
        <motion.div 
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="heading-lg">Our <span className="text-gradient">Services</span></h2>
          <p className="text-lead" style={{ marginTop: '1rem' }}>Comprehensive printing solutions for every need.</p>
        </motion.div>

        <motion.div 
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {servicesData.map((service, index) => (
            <motion.div 
              key={index} 
              className={styles.card}
              variants={itemVariants}
            >
              <div className={styles.iconWrapper}>
                {service.icon}
              </div>
              <h3 className={styles.title}>{service.title}</h3>
              <p className={styles.description}>{service.description}</p>
              
              {service.bullets && (
                <ul className={styles.bulletsList}>
                  {service.bullets.map((bullet, idx) => (
                    <li key={idx} className={styles.bulletItem}>
                      <span className={styles.bulletDot}>•</span> {bullet}
                    </li>
                  ))}
                </ul>
              )}

              <div className={styles.imageContainer}>
                <img src={service.image} alt={service.title} className={styles.serviceImage} loading="lazy" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
