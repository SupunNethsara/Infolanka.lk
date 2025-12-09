import React from 'react';
import { motion } from 'framer-motion';

const dotVariants = {
  initial: {
    y: 0,
  },
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 0.6,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

const HorizontalLoader = () => {
  return (
    <div className="flex justify-center items-center space-x-2 py-20">
      <motion.div
        variants={dotVariants}
        initial="initial"
        animate="animate"
        style={{ transitionDelay: '0s' }}
        className="w-4 h-4 bg-green-500 rounded-full"
      />
      <motion.div
        variants={dotVariants}
        initial="initial"
        animate="animate"
        transition={{...dotVariants.animate.transition, delay: 0.15}}
        className="w-4 h-4 bg-blue-500 rounded-full"
      />
      <motion.div
        variants={dotVariants}
        initial="initial"
        animate="animate"
        transition={{...dotVariants.animate.transition, delay: 0.3}}
        className="w-4 h-4 bg-yellow-500 rounded-full"
      />
    </div>
  );
};

export default HorizontalLoader;