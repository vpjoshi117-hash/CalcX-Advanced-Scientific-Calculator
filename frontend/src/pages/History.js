import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiTrash2, FiClock, FiX, FiFilter } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const History = ({ darkMode }) => {
  const [history, setHistory] = useState([]);
  const [filter, setFilter] = useState('');
  const [showFilter, setShowFilter] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = () => {
    const savedHistory = localStorage.getItem('calcHistory');
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  };

  const clearHistory = () => {
    localStorage.removeItem('calcHistory');
    setHistory([]);
    toast.success('History cleared!');
  };

  const deleteItem = (timestamp) => {
    const newHistory = history.filter(item => item.timestamp !== timestamp);
    setHistory(newHistory);
    localStorage.setItem('calcHistory', JSON.stringify(newHistory));
    toast.success('Item deleted');
  };

  const handleUseCalculation = (calculation) => {
    navigate('/', { state: { calculation } });
    toast.success('Calculation loaded');
  };

  const filteredHistory = history.filter(item =>
    item.calculation.toLowerCase().includes(filter.toLowerCase()) ||
    item.result.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="main-content"
      style={{ padding: '20px' }}
    >
      <motion.div
        className="glass"
        style={{ padding: '2rem' }}
        initial={{ y: 20 }}
        animate={{ y: 0 }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '2rem',
            flexWrap: 'wrap',
            gap: '1rem'
          }}
        >
          <h1 style={{ color: '#ff4d6d' }}>Calculation History</h1>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowFilter(!showFilter)}
              style={{
                padding: '0.5rem 1rem',
                border: 'none',
                borderRadius: '10px',
                background: showFilter ? '#ff4d6d' : 'transparent',
                color: 'white',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              <FiFilter /> Filter
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={clearHistory}
              style={{
                padding: '0.5rem 1rem',
                border: 'none',
                borderRadius: '10px',
                background: '#c1121f',
                color: 'white',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              <FiTrash2 />
              Clear All
            </motion.button>
          </div>
        </div>

        {/* Filter Input */}
        <AnimatePresence>
          {showFilter && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              style={{ marginBottom: '1rem', overflow: 'hidden' }}
            >
              <input
                type="text"
                placeholder="Filter by calculation or result..."
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                style={{
                  width: '100%',
                  padding: '1rem',
                  border: 'none',
                  borderRadius: '10px',
                  background: darkMode
                    ? 'rgba(255,255,255,0.1)'
                    : 'rgba(0,0,0,0.05)',
                  color: darkMode ? 'white' : '#333',
                  fontSize: '1rem'
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* ✅ History Stats - FIXED */}
        <div
          style={{
            marginBottom: '1rem',
            color: darkMode ? '#ccc' : '#555', // darker in light mode
            display: 'flex',
            justifyContent: 'space-between'
          }}
        >
          <span>Total: {filteredHistory.length} calculations</span>
          {filter && (
            <span>
              Filtered: {filteredHistory.length} of {history.length}
            </span>
          )}
        </div>

        {/* History List */}
        {filteredHistory.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              textAlign: 'center',
              padding: '3rem',
              color: darkMode ? '#ccc' : '#666'
            }}
          >
            <FiClock size={50} color="#ff4d6d" />
            <p style={{ marginTop: '1rem', fontSize: '1.2rem' }}>
              {history.length === 0
                ? 'No history yet'
                : 'No matching results'}
            </p>
          </motion.div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <AnimatePresence>
              {filteredHistory.map((item, index) => (
                <motion.div
                  key={item.timestamp}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{
                    scale: 1.02,
                    boxShadow: '0 0 15px rgba(255,77,109,0.3)'
                  }}
                  style={{
                    padding: '1rem',
                    background: darkMode
                      ? 'rgba(255,255,255,0.05)'
                      : 'rgba(0,0,0,0.02)',
                    borderRadius: '10px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    cursor: 'pointer',
                    border: '1px solid transparent',
                    transition: 'all 0.3s ease'
                  }}
                  onClick={() =>
                    handleUseCalculation(item.calculation)
                  }
                >
                  <div>
                    <p
                      style={{
                        fontSize: '1.2rem',
                        marginBottom: '0.3rem',
                        fontFamily: 'monospace'
                      }}
                    >
                      {item.calculation}
                    </p>

                    <p
                      style={{
                        color: '#ff4d6d',
                        fontSize: '1.1rem',
                        fontWeight: 'bold'
                      }}
                    >
                      = {item.result}
                    </p>

                    <p
                      style={{
                        fontSize: '0.8rem',
                        color: darkMode ? '#ccc' : '#666'
                      }}
                    >
                      {new Date(item.timestamp).toLocaleString()}
                    </p>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteItem(item.timestamp);
                    }}
                    style={{
                      padding: '0.5rem',
                      border: 'none',
                      borderRadius: '5px',
                      background: 'transparent',
                      color: '#c1121f',
                      cursor: 'pointer',
                      fontSize: '1.2rem'
                    }}
                  >
                    <FiX />
                  </motion.button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};

export default History;