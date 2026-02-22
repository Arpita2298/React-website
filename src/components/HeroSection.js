import { motion } from 'framer-motion';
import { Receipt, Home, CheckSquare, FileText } from 'lucide-react';
import { FloatingCard, PortalCard } from './FloatingCard';
import styles from './HeroSection.module.css';

const textVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: 'easeOut' },
  }),
};

function HeroSection() {
  return (
    <section className={styles.hero}>
      {/* Background blobs */}
      <div className={styles.blobContainer} aria-hidden="true">
        <div className={`${styles.blob} ${styles.blobTopRight}`} />
        <div className={`${styles.blob} ${styles.blobMidRight}`} />
        <div className={`${styles.blob} ${styles.blobBottomLeft}`} />
        <div className={`${styles.blob} ${styles.blobCenter}`} />
      </div>

      <div className={styles.inner}>
        {/* Left: Text */}
        <div className={styles.textCol}>
          <motion.h1
            className={styles.heading}
            custom={0}
            variants={textVariants}
            initial="hidden"
            animate="visible"
          >
            A single platform to{' '}
            <strong>manage</strong> every part of your{' '}
            <strong>legal work</strong>
          </motion.h1>

          <motion.p
            className={styles.subtext}
            custom={0.15}
            variants={textVariants}
            initial="hidden"
            animate="visible"
          >
            Track matters, coordinate schedules, manage clients, centralize
            documents, and handle communication – all in one system.
          </motion.p>

          <motion.div
            className={styles.ctaRow}
            custom={0.3}
            variants={textVariants}
            initial="hidden"
            animate="visible"
          >
            <button className={styles.btnPrimary}>Get Started Free</button>
            <button className={styles.btnOutline}>See Demo</button>
          </motion.div>
        </div>

        {/* Right: Floating cards */}
        <div className={styles.cardsCol}>
          {/* Billing — top right */}
          <FloatingCard
            color="blue"
            rotation={6}
            icon={Receipt}
            label="Billing"
            delay={0.4}
            float={{ y: 12, duration: 6, delay: 0 }}
            className={styles.posBilling}
          />

          {/* Matters — left center */}
          <FloatingCard
            color="orange"
            rotation={-8}
            icon={Home}
            label="Matters"
            delay={0.55}
            float={{ y: 16, duration: 7, delay: 0.5 }}
            className={styles.posMatters}
          />

          {/* Portal message card — center right */}
          <PortalCard
            rotation={3}
            delay={0.65}
            float={{ y: 10, duration: 8, delay: 1 }}
            className={styles.posPortal}
          />

          {/* Tasks — center bottom */}
          <FloatingCard
            color="dark"
            rotation={-4}
            icon={CheckSquare}
            label="Tasks"
            delay={0.7}
            float={{ y: 14, duration: 5.5, delay: 0.2 }}
            className={styles.posTasks}
          />

          {/* Documents — bottom right */}
          <FloatingCard
            color="dark"
            rotation={10}
            icon={FileText}
            label="Documents"
            delay={0.8}
            float={{ y: 8, duration: 9, delay: 0.8 }}
            className={styles.posDocs}
          />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
