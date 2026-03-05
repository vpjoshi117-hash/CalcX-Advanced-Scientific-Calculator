import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCpu, FiPlus, FiMinus, FiRotateCcw, FiX } from 'react-icons/fi'; // Removed FiSave
import toast from 'react-hot-toast';

const MemoryPanel = ({ memory, onMemoryAdd, onMemorySubtract, onMemoryRecall, onMemoryClear, darkMode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [memorySlots, setMemorySlots] = useState([
    { id: 1, value: 0, label: 'M1' },
    { id: 2, value: 0, label: 'M2' },
    { id: 3, value: 0, label: 'M3' }
  ]);

  const updateMemorySlot = (id, value) => {
    setMemorySlots(slots =>
      slots.map(slot =>
        slot.id === id ? { ...slot, value } : slot
      )
    );
  };

  const handleSlotOperation = (id, operation) => {
    const slot = memorySlots.find(s => s.id === id);
    let newValue = slot.value;

    switch (operation) {
      case 'add':
        newValue += memory;
        toast.success(`Added to ${slot.label}`);
        break;
      case 'subtract':
        newValue -= memory;
        toast.success(`Subtracted from ${slot.label}`);
        break;
      case 'recall':
        onMemoryRecall(newValue);
        toast.success(`Recalled ${slot.label}`);
        break;
      case 'clear':
        newValue = 0;
        toast.success(`Cleared ${slot.label}`);
        break;
      default:
        // Do nothing for unknown operations
        break;
    }

    updateMemorySlot(id, newValue);
  };

  // ... rest of the component remains the same ...
  // Keep all the existing JSX from your MemoryPanel
};

export default MemoryPanel;