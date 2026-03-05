import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      className="glass"
      style={{
        padding: '1rem',
        margin: '1rem',
        textAlign: 'center',
        color: 'white'
      }}
    >
      <p>Made with ❤️ by <span style={{ color: '#ff4d6d' }}><b>Vishwa Joshi</b></span></p>
      <p style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>
        © 2026 CalcX - Advanced Scientific Calculator
      </p>
    </motion.footer>
  );
};

export default Footer;