
import React from 'react';
import { AWARDS } from '../constants.ts';
import AwardCard from '../components/AwardCard.tsx';
import { motion, Variants } from 'framer-motion';

const pageVariants: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3, ease: 'easeIn' } },
};

const Awards: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  };

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <motion.div variants={itemVariants} className="text-center">
        <h1 className="text-4xl font-bold text-center mb-4">Honors & Awards</h1>
        <p className="text-lg text-secondary text-center mb-12 max-w-3xl mx-auto">
          A collection of my professional and academic achievements.
        </p>
      </motion.div>

      <motion.div
        className="grid md:grid-cols-1 lg:grid-cols-2 gap-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {AWARDS.map((award, index) => (
          <motion.div key={index} variants={itemVariants}>
            <AwardCard award={award} />
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default Awards;