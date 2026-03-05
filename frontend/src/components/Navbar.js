import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiSun, FiMoon } from 'react-icons/fi';

const Navbar = ({ darkMode, setDarkMode }) => {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="glass"
      style={{
        padding: '1rem 2rem',
        margin: '1rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}
    >
      <Link to="/" style={{ textDecoration: 'none' }}>
        <h1 style={{ color: '#ff4d6d', fontSize: '2rem' }}>CalcX</h1>
      </Link>

      <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
        <Link to="/formulas" style={{ color: 'white', textDecoration: 'none' }}>Formulas</Link>
        <Link to="/history" style={{ color: 'white', textDecoration: 'none' }}>History</Link>
        
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setDarkMode(!darkMode)}
          style={{
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            fontSize: '1.5rem',
            color: 'white'
          }}
        >
          {darkMode ? <FiSun /> : <FiMoon />}
        </motion.button>
      </div>
    </motion.nav>
  );
};

export default Navbar;