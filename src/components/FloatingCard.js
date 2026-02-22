import { motion } from 'framer-motion';
import styles from './FloatingCard.module.css';

const colorClasses = {
  blue: styles.blue,
  orange: styles.orange,
  dark: styles.dark,
  lavender: styles.lavender,
};

const floatVariants = {
  animate: (custom) => ({
    y: [0, -custom.y, 0],
    transition: {
      duration: custom.duration,
      repeat: Infinity,
      ease: 'easeInOut',
      delay: custom.delay,
    },
  }),
};

const entranceVariant = {
  hidden: { opacity: 0, scale: 0.8, y: 20 },
  visible: (delay) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: 'easeOut' },
  }),
};

/**
 * FloatingCard — reusable pill card
 * Props: color, rotation, icon (LucideIcon), label, delay, float (object with y/duration/delay)
 */
function FloatingCard({ color, rotation, icon: Icon, label, delay = 0, float = { y: 12, duration: 6, delay: 0 }, className = '' }) {
  return (
    <motion.div
      custom={float}
      variants={floatVariants}
      animate="animate"
      style={{ position: 'absolute' }}
      className={className}
    >
      <motion.div
        custom={delay}
        variants={entranceVariant}
        initial="hidden"
        animate="visible"
        whileHover={{ scale: 1.06, transition: { duration: 0.2 } }}
        style={{ rotate: rotation }}
        className={`${styles.pill} ${colorClasses[color]}`}
      >
        <Icon size={22} strokeWidth={2} />
        <span>{label}</span>
      </motion.div>
    </motion.div>
  );
}

/**
 * PortalCard — special variant for the message/notification card
 * Props: rotation, delay, float, className
 */
function PortalCard({ rotation, delay = 0, float = { y: 10, duration: 8, delay: 1 }, className = '' }) {
  return (
    <motion.div
      custom={float}
      variants={floatVariants}
      animate="animate"
      style={{ position: 'absolute' }}
      className={className}
    >
      <motion.div
        custom={delay}
        variants={entranceVariant}
        initial="hidden"
        animate="visible"
        whileHover={{ scale: 1.04, transition: { duration: 0.2 } }}
        style={{ rotate: rotation }}
        className={styles.portalCard}
      >
        <div className={styles.portalInner}>
          <div className={styles.avatarWrap}>
            <div className={styles.accentBar} />
            <div className={styles.avatar}>JD</div>
          </div>
          <div className={styles.portalText}>
            <p className={styles.portalName}>John Doe - Portal</p>
            <p className={styles.portalMsg}>Hey! Could you please review a document for me?</p>
            <p className={styles.portalMeta}>MAT-2233 · 2 h ago</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export { FloatingCard, PortalCard };
