import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import styles from './DarkModeToggle.module.css';

function DarkModeToggle({ isDark, onToggle }) {
  return (
    <motion.button
      onClick={onToggle}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className={styles.toggle}
      aria-label="Toggle dark mode"
    >
      {isDark ? <Sun size={18} /> : <Moon size={18} />}
    </motion.button>
  );
}

export default DarkModeToggle;
