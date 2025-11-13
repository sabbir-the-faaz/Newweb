
import React, { useState, useMemo } from 'react';
import { PROJECTS } from '../constants.ts';
import ProjectCard from '../components/ProjectCard.tsx';
import { motion, Variants } from 'framer-motion';

const pageVariants: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3, ease: 'easeIn' } },
};

const Portfolio: React.FC = () => {
  const [filter, setFilter] = useState('All');

  const categories = useMemo(() => {
    const cats = PROJECTS.map(p => p.category);
    return ['All', ...Array.from(new Set(cats))];
  }, []);

  const filteredProjects = useMemo(() => {
    if (filter === 'All') {
      return PROJECTS;
    }
    return PROJECTS.filter(p => p.category === filter);
  }, [filter]);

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
      <motion.div
        className="mb-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <img
          src="https://i.imgur.com/Th0OGFa.png"
          alt="Portfolio Banner"
          className="w-full h-auto rounded-lg shadow-xl"
        />
      </motion.div>
      
      <div className="flex justify-center flex-wrap gap-2 mb-10">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setFilter(category)}
            className={`px-4 py-2 text-sm font-semibold rounded-full transition-colors duration-300 ${
              filter === category 
                ? 'bg-primary text-slate-900 shadow-md' 
                : 'bg-surface text-secondary hover:bg-zinc-700'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <motion.div 
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {filteredProjects.map(project => (
           <motion.div key={project.slug} variants={itemVariants}>
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default Portfolio;