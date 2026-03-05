import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiCopy, FiDelete, FiClock } from 'react-icons/fi';
import axios from 'axios';
import toast from 'react-hot-toast';
import HistoryPanel from './HistoryPanel';
import MemoryPanel from './MemoryPanel';

const Calculator = ({ darkMode }) => {
  const [input, setInput] = useState('');
  const [result, setResult] = useState('');
  const [angleMode, setAngleMode] = useState('rad');
  const [memory, setMemory] = useState(0);
  const [history, setHistory] = useState([]);
  const [preview, setPreview] = useState('');
  const [showHistory, setShowHistory] = useState(false);

  // Load history from localStorage on mount
  useEffect(() => {
    const savedHistory = localStorage.getItem('calcHistory');
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, []);

  // Save history to localStorage
  const saveToHistory = (calculation, result) => {
    const newHistory = [
      { calculation, result, timestamp: Date.now() },
      ...history
    ].slice(0, 20); // Keep only last 20
    
    setHistory(newHistory);
    localStorage.setItem('calcHistory', JSON.stringify(newHistory));
  };

  // Clear all history
  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('calcHistory');
    toast.success('History cleared!');
  };

  // Handle button clicks
  const handleButtonClick = (value) => {
    const newInput = input + value;
    setInput(newInput);
    updatePreview(newInput);
  };

  // Handle scientific functions
  const handleScientific = (func) => {
    const functions = {
      sin: 'sin(',
      cos: 'cos(',
      tan: 'tan(',
      log: 'log(',
      ln: 'ln(',
      sqrt: 'sqrt(',
      square: '^2',
      cube: '^3',
      power: '^',
      fact: '!',
      abs: 'abs(',
      pi: Math.PI.toString(),
      e: Math.E.toString(),
      '(': '(',    
      ')': ')'
    };
    
    const newInput = input + (functions[func] || func);
    setInput(newInput);
    updatePreview(newInput);
  };

  // Calculate result
  const calculate = async () => {
    if (!input) {
      toast.error('Please enter an expression');
      return;
    }
    
    // Show loading toast
    const loadingToast = toast.loading('Calculating...');
    
    try {
      // Format the expression for better handling
      let expression = input
        .replace(/π/g, 'pi')           // Replace π with pi
        .replace(/×/g, '*')             // Replace × with *
        .replace(/÷/g, '/')             // Replace ÷ with /
        .replace(/√\(/g, 'sqrt(')       // Replace √( with sqrt(
        .replace(/\^/g, '^')             // Keep ^ as is
        .replace(/x²/g, '^2')            // Replace x² with ^2
        .replace(/x³/g, '^3');           // Replace x³ with ^3
      
      console.log('Sending expression:', expression);
      
      const response = await axios.post('http://localhost:5000/api/calculate', {
        expression: expression,
        angleMode
      });
      
      toast.dismiss(loadingToast);
      
      if (response.data.success) {
        setResult(response.data.result);
        saveToHistory(input, response.data.result);
        toast.success(`Result: ${response.data.result}`);
      }
    } catch (error) {
      toast.dismiss(loadingToast);
      const errorMessage = error.response?.data?.error || 'Calculation error';
      toast.error(errorMessage);
      console.error('Calculation error:', error);
    }
  };

  // Memory functions
  const memoryAdd = () => {
    setMemory(prev => prev + (parseFloat(result) || 0));
    toast.success('Added to memory');
  };

  const memorySubtract = () => {
    setMemory(prev => prev - (parseFloat(result) || 0));
    toast.success('Subtracted from memory');
  };

  const memoryRecall = () => {
    setInput(prev => prev + memory.toString());
    toast.success('Memory recalled');
  };

  const memoryClear = () => {
    setMemory(0);
    toast.success('Memory cleared');
  };

  // Copy result
  const copyResult = () => {
    navigator.clipboard.writeText(result || input);
    toast.success('Copied to clipboard!');
  };

  // Clear input
  const clearInput = () => {
    setInput('');
    setResult('');
    setPreview('');
  };

  // Delete last character
  const deleteLast = () => {
    const newInput = input.slice(0, -1);
    setInput(newInput);
    updatePreview(newInput);
  };

  // Update preview
  const updatePreview = (expr) => {
    try {
      setPreview(expr || 'Enter expression');
    } catch {
      setPreview('Invalid expression');
    }
  };

  // Keyboard support
  useEffect(() => {
    const handleKeyPress = (e) => {
      const key = e.key;
      
      if (/[0-9+\-*/().]/.test(key)) {
        handleButtonClick(key);
      } else if (key === 'Enter') {
        calculate();
      } else if (key === 'Escape') {
        clearInput();
      } else if (key === 'Backspace') {
        deleteLast();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [input]);

  // Button styles
  const buttonStyle = {
    padding: '1.5rem',
    fontSize: '1.2rem',
    border: 'none',
    borderRadius: '10px',
    background: darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
    color: darkMode ? 'white' : '#333',
    cursor: 'pointer',
    transition: 'all 0.3s ease'
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass"
      style={{
        padding: '2rem',
        maxWidth: '800px',
        margin: '0 auto',
        position: 'relative'
      }}
    >
      {/* ========== DISPLAY SECTION - FIXED WITH RESULT UNDER INPUT ========== */}
      <div style={{ marginBottom: '2rem' }}>
        {/* Input Box */}
        <div
          style={{
            background: darkMode ? 'rgba(0,0,0,0.3)' : 'rgba(255,255,255,0.3)',
            padding: '1rem',
            borderRadius: '10px',
            marginBottom: '0.5rem',
            minHeight: '60px',
            fontSize: '1.5rem',
            textAlign: 'right',
            color: darkMode ? 'white' : '#333',
            fontFamily: 'monospace'
          }}
        >
          {input || '0'}
        </div>
        
        {/* Preview Box */}
        <div
          style={{
            background: darkMode ? 'rgba(0,0,0,0.2)' : 'rgba(255,255,255,0.2)',
            padding: '0.5rem',
            borderRadius: '10px',
            fontSize: '1rem',
            textAlign: 'right',
            color: '#ff4d6d',
            fontFamily: 'monospace',
            marginBottom: '0.5rem'
          }}
        >
          {preview}
        </div>

        {/* RESULT BOX - NOW UNDER THE INPUT (FIXED POSITION) */}
        {result && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              padding: '1rem',
              background: darkMode ? 'rgba(255,77,109,0.2)' : 'rgba(255,77,109,0.1)',
              borderRadius: '10px',
              fontSize: '2rem',
              textAlign: 'center',
              color: '#ff4d6d',
              fontWeight: 'bold',
              border: '2px solid #ff4d6d',
              marginTop: '0.5rem'
            }}
          >
            = {result}
          </motion.div>
        )}
      </div>

      {/* Mode Toggles */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setAngleMode(angleMode === 'rad' ? 'deg' : 'rad')}
          style={{
            ...buttonStyle,
            flex: 1,
            background: angleMode === 'rad' ? '#ff4d6d' : 'transparent'
          }}
        >
          {angleMode === 'rad' ? 'RAD' : 'DEG'}
        </motion.button>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={copyResult}
          style={buttonStyle}
        >
          <FiCopy />
        </motion.button>
      </div>

      {/* Memory Panel */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem', marginBottom: '1rem' }}>
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={memoryAdd} style={buttonStyle}>M+</motion.button>
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={memorySubtract} style={buttonStyle}>M-</motion.button>
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={memoryRecall} style={buttonStyle}>MR</motion.button>
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={memoryClear} style={buttonStyle}>MC</motion.button>
      </div>

      {/* Scientific Functions */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '0.5rem', marginBottom: '1rem' }}>
        {['sin', 'cos', 'tan', 'log', 'ln'].map(func => (
          <motion.button
            key={func}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleScientific(func)}
            style={buttonStyle}
          >
            {func}
          </motion.button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '0.5rem', marginBottom: '1rem' }}>
        {['sqrt', 'square', 'cube', 'power', 'fact'].map(func => (
          <motion.button
            key={func}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleScientific(func)}
            style={buttonStyle}
          >
            {func === 'sqrt' ? '√' : 
             func === 'square' ? 'x²' : 
             func === 'cube' ? 'x³' : 
             func === 'power' ? 'xʸ' : 'n!'}
          </motion.button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '0.5rem', marginBottom: '1rem' }}>
        {['pi', 'e', 'abs', '(', ')'].map(func => (
          <motion.button
            key={func}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleScientific(func)}
            style={buttonStyle}
          >
            {func === 'pi' ? 'π' : func === 'abs' ? '|x|' : func}
          </motion.button>
        ))}
      </div>

      {/* Basic Operations */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem' }}>
        {['7', '8', '9', '/'].map(btn => (
          <motion.button
            key={btn}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleButtonClick(btn)}
            style={buttonStyle}
          >
            {btn === '/' ? '÷' : btn}
          </motion.button>
        ))}

        {['4', '5', '6', '*'].map(btn => (
          <motion.button
            key={btn}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleButtonClick(btn)}
            style={buttonStyle}
          >
            {btn === '*' ? '×' : btn}
          </motion.button>
        ))}

        {['1', '2', '3', '-'].map(btn => (
          <motion.button
            key={btn}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleButtonClick(btn)}
            style={buttonStyle}
          >
            {btn}
          </motion.button>
        ))}

        {['0', '.', '=', '+'].map(btn => (
          <motion.button
            key={btn}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={btn === '=' ? calculate : () => handleButtonClick(btn)}
            style={{
              ...buttonStyle,
              background: btn === '=' ? '#ff4d6d' : buttonStyle.background
            }}
          >
            {btn}
          </motion.button>
        ))}

        {/* Clear and Delete */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={clearInput}
          style={{ ...buttonStyle, gridColumn: 'span 2', background: '#c1121f' }}
        >
          Clear
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={deleteLast}
          style={{ ...buttonStyle, gridColumn: 'span 2' }}
        >
          <FiDelete />
        </motion.button>

        {/* History Toggle Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowHistory(!showHistory)}
          style={{
            ...buttonStyle,
            gridColumn: 'span 4',
            background: showHistory ? '#ff4d6d' : buttonStyle.background,
            marginTop: '0.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem'
          }}
        >
          <FiClock /> {showHistory ? 'Hide History' : 'Show History'}
        </motion.button>
      </div>

      {/* History Panel */}
      <HistoryPanel
        history={history}
        onSelect={(item) => {
          setInput(item.calculation);
          setShowHistory(false);
          toast.success('Calculation loaded');
        }}
        onClear={clearHistory}
        onDelete={(timestamp) => {
          const newHistory = history.filter(item => item.timestamp !== timestamp);
          setHistory(newHistory);
          localStorage.setItem('calcHistory', JSON.stringify(newHistory));
          toast.success('Item deleted');
        }}
        darkMode={darkMode}
        isOpen={showHistory}
        onClose={() => setShowHistory(false)}
      />

      {/* Memory Panel */}
      <MemoryPanel
        memory={parseFloat(memory) || 0}
        onMemoryAdd={memoryAdd}
        onMemorySubtract={memorySubtract}
        onMemoryRecall={(value) => {
          setInput(prev => prev + value.toString());
          toast.success('Memory recalled');
        }}
        onMemoryClear={memoryClear}
        darkMode={darkMode}
      />
    </motion.div>
  );
};

export default Calculator;