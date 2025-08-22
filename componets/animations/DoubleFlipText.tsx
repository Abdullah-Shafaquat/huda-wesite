// components/DoubleFlipText.jsx
'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export default function DoubleFlipText({text }:{text: string}) {
  const [isHovered, setIsHovered] = useState(false);
  const [flipStage, setFlipStage] = useState(0); // 0: Seedha, 1: Udta, 2: Seedha

  const handleMouseEnter = () => {
    setIsHovered(true);
    setFlipStage(1); // First flip to Udta
    setTimeout(() => setFlipStage(2), 400); // Then flip back to Seedha
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setFlipStage(1); // First flip to Udta
    setTimeout(() => setFlipStage(0), 400); // Then flip back to Seedha
  };

  return (
    <div 
      className="flex items-center gap-2 cursor-pointer"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      
      
      <motion.span
        animate={{ 
          rotate: isHovered ? [0, 180, 360] : [360, 180, 0],
        }}
        transition={{ 
          duration: 0.8,
          times: [0, 0.5, 1],
          ease: "easeInOut"
        }}
      >
        {text}
      </motion.span>
    </div>
  );
}