import React from 'react';
import { motion } from 'framer-motion';
import styles from './PostPress.module.css';

const processes = [
  {
    number: '01',
    title: 'Lamination',
    subtitle: 'Surface Protection & Finish',
    description:
      'A thin protective film bonded to printed sheets using heat and pressure. Available in Gloss, Matte, and Soft-Touch finishes — enhancing durability, colour depth, and giving packaging a premium tactile feel.',
    tags: ['Gloss Lamination', 'Matte Lamination', 'Soft-Touch', 'Thermal Bond'],
    image: '/finishing_lamination.webp',
    imageAlt: 'Lamination film rollers in print factory',
  },
  {
    number: '02',
    title: 'Lock Bottom',
    subtitle: 'Auto-Lock Box Construction',
    description:
      'A precision die-cut base where four interlocking flaps snap together without glue — providing superior strength under load. Ideal for pharmaceutical, retail, and FMCG packaging.',
    tags: ['Auto-Lock Base', 'Crash Lock', 'Die-Cut Precision', 'Load Bearing'],
    image: '/finishing_lockbottom.webp',
    imageAlt: 'Lock bottom auto-lock carton box assembly',
  },
  {
    number: '03',
    title: 'Pasting',
    subtitle: 'Adhesive Bonding & Assembly',
    description:
      'Controlled application of adhesive to fold and bond printed carton blanks into finished boxes. High-speed gluing lines ensure uniform bond strength, clean edges, and consistent accuracy on every run.',
    tags: ['Hot Melt Gluing', 'Cold Glue', 'Straight-Line', 'Crash-Lock'],
    image: '/finishing_pasting.webp',
    imageAlt: 'Hot melt glue pasting machine for cartons',
  },
  {
    number: '04',
    title: 'Packaging',
    subtitle: 'End-to-End Box Solutions',
    description:
      'Full-service carton and box manufacturing — from mono cartons and folding boxes to rigid set-up boxes. We handle structural design, material selection, print, and finishing in a single integrated workflow.',
    tags: ['Mono Cartons', 'Rigid Boxes', 'Folding Cartons', 'Medical Packaging'],
    image: '/finishing_packaging.webp',
    imageAlt: 'Premium pharmaceutical and retail packaging boxes',
  },
  {
    number: '05',
    title: 'Punching',
    subtitle: 'Die-Cutting & Creasing',
    description:
      'High-force flatbed and rotary die-cutting stamps sheets into precise box blanks, shaped mailers, and window cut-outs. Simultaneously applies crease lines for clean, uniform folding.',
    tags: ['Flatbed Die-Cut', 'Rotary Punching', 'Creasing Rules', 'Window Patching'],
    image: '/finishing_punching.webp',
    imageAlt: 'Flatbed die-cutting machine punching cardboard sheets',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] },
  }),
};

const PostPress = () => (
  <section id="finishing" className={`section ${styles.section}`}>
    <div className="container">

      {/* Header */}
      <motion.div
        className={styles.header}
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="section-label">Post-Press Operations</p>
        <h2 className={`display-md ${styles.heading}`} id="finishing-heading">
          Finishing &amp; <em className={styles.em}>Fabrication</em>
        </h2>
        <p className={`text-lead ${styles.lead}`}>
          Precision processes that transform printed sheets into market-ready
          products — with exacting quality at every stage.
        </p>
      </motion.div>

      {/* Top rule */}
      <motion.div
        className={styles.rule}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Rows */}
      <div className={styles.list}>
        {processes.map((p, i) => (
          <motion.article
            key={p.number}
            className={styles.row}
            custom={i}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
          >
            {/* Left: index + title */}
            <div className={styles.left}>
              <span className={styles.num}>{p.number}</span>
              <div>
                <h3 className={styles.title}>{p.title}</h3>
                <span className={styles.sub}>{p.subtitle}</span>
              </div>
            </div>

            {/* Vertical rule */}
            <div className={styles.vr} aria-hidden="true" />

            {/* Right: body */}
            <div className={styles.right}>
              <p className={styles.desc}>{p.description}</p>
              <div className={styles.tags}>
                {p.tags.map((t) => (
                  <span key={t} className={styles.tag}>{t}</span>
                ))}
              </div>
              <div className={styles.imgWrap}>
                <img
                  src={p.image}
                  alt={p.imageAlt}
                  className={styles.img}
                  loading="lazy"
                  decoding="async"
                  width="600"
                  height="210"
                />
              </div>
            </div>
          </motion.article>
        ))}
      </div>

    </div>
  </section>
);

export default PostPress;
