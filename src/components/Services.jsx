import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { FileText, BookOpen, Package, Briefcase, Gift, Layers } from 'lucide-react';
import { useRef } from 'react';
import styles from './Services.module.css';

const services = [
  {
    icon: FileText,
    title: 'Commercial Printing',
    description: 'Brochures, Flyers, Posters',
    detail: 'High-impact marketing materials printed with vivid CMYK precision. Perfect for campaigns, promotions, and events.',
    image: '/service_commercial.webp',
    color: 'var(--c-cyan)',
    grad: 'linear-gradient(135deg, var(--c-cyan), var(--c-blue))',
  },
  {
    icon: BookOpen,
    title: 'Book & Publication',
    description: 'Text Books, Notebooks, Magazines',
    detail: 'From educational textbooks to premium coffee-table books — we handle binding, layout, and bulk print runs.',
    image: '/service_books.webp',
    color: 'var(--c-blue)',
    grad: 'linear-gradient(135deg, var(--c-blue), var(--c-violet))',
  },
  {
    icon: Package,
    title: 'Packaging Printing',
    description: 'Medical Boxes, Mono Cartons',
    detail: 'Precision packaging for pharmaceuticals, cosmetics, and retail brands. Crisp cuts, premium finishes.',
    image: '/service_packaging.webp',
    color: 'var(--c-magenta)',
    grad: 'linear-gradient(135deg, var(--c-magenta), var(--c-orange))',
  },
  {
    icon: Briefcase,
    title: 'Corporate Printing',
    description: 'Letterheads, Bill Books',
    detail: 'Professional stationery and corporate collateral that strengthen your brand identity.',
    image: '/service_corporate.webp',
    color: 'var(--c-orange)',
    grad: 'linear-gradient(135deg, var(--c-orange), var(--c-yellow))',
  },
  {
    icon: Gift,
    title: 'Special Printing',
    description: 'Calendars, Invitation Cards, Gifts',
    detail: 'Unique occasions deserve unique print. Calendars, wedding invitations, and custom gift packaging.',
    image: '/service_special.webp',
    color: 'var(--c-yellow)',
    grad: 'linear-gradient(135deg, var(--c-yellow), var(--c-cyan))',
  },
  {
    icon: Layers,
    title: 'Brochures & Folders',
    description: 'Tri-Fold Leaflets, Presentation Folders',
    detail: 'Professional brochures and presentation folders that make lasting first impressions.',
    image: '/service_brochures.webp',
    color: 'var(--c-violet)',
    grad: 'linear-gradient(135deg, var(--c-violet), var(--c-magenta))',
  },
];

// Magnetic tilt card
const ServiceCard = ({ service, index }) => {
  const cardRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 300, damping: 30 });

  const handleMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const Icon = service.icon;

  return (
    <motion.article
      ref={cardRef}
      className={styles.card}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.02 }}
      aria-label={service.title}
    >
      {/* Gradient top border */}
      <div className={styles.cardTopBorder} style={{ background: service.grad }} />

      {/* Image */}
      <div className={styles.cardImage}>
        <img
          src={service.image}
          alt={service.title}
          loading="lazy"
          className={styles.img}
        />
        <div className={styles.cardImageOverlay} style={{ background: `${service.color}22` }} />
      </div>

      {/* Content */}
      <div className={styles.cardContent} style={{ transform: 'translateZ(20px)' }}>
        <div className={styles.iconWrapper} style={{ background: `${service.color}18`, border: `1px solid ${service.color}33` }}>
          <Icon size={24} color={service.color} />
        </div>

        <div>
          <h3 className={styles.cardTitle}>{service.title}</h3>
          <p className={styles.cardDesc}>{service.description}</p>
        </div>

        <p className={styles.cardDetail}>{service.detail}</p>

        <div className={styles.cardFooter}>
          <span className={styles.cardLink} style={{ color: service.color }}>
            Learn more →
          </span>
          <div className={styles.cardDot} style={{ background: service.color }} />
        </div>
      </div>

      {/* Glow effect */}
      <div className={styles.cardGlow} style={{ background: service.color }} />
    </motion.article>
  );
};

const Services = () => (
  <section id="services" className={`section ${styles.section}`} aria-labelledby="services-heading">
    <div className={styles.bgPattern} aria-hidden="true" />

    <div className="container">
      <motion.div
        className={styles.header}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="section-label">What We Offer</p>
        <h2 id="services-heading" className={`display-md ${styles.heading}`}>
          Our <span className="text-gradient">Services</span>
        </h2>
        <p className="text-lead" style={{ maxWidth: 540 }}>
          Comprehensive offset printing solutions — from commercial to specialty — delivered with unmatched precision.
        </p>
      </motion.div>

      <div className={styles.grid}>
        {services.map((service, i) => (
          <ServiceCard key={service.title} service={service} index={i} />
        ))}
      </div>
    </div>
  </section>
);

export default Services;
