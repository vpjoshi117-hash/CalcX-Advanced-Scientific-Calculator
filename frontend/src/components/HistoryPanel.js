import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiClock, FiX, FiTrash2 } from 'react-icons/fi';
// Removed unused toast import

const HistoryPanel = ({ history, onSelect, onClear, onDelete, darkMode, isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ x: 300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 300, opacity: 0 }}
      transition={{ type: "spring", damping: 20 }}
      className="glass"
      style={{
        position: 'fixed',
        right: '20px',
        top: '100px',
        width: '300px',
        maxHeight: '500px',
        overflowY: 'auto',
        padding: '1.5rem',
        zIndex: 1000,
        borderLeft: `4px solid #ff4d6d`
      }}
    >
      {/* ... rest of the component remains the same ... */}
      {/* Keep all the existing JSX from your HistoryPanel */}
    </motion.div>
  );
};

export default HistoryPanel;