
import React from 'react';
import { Skill } from '../types.ts';
import { motion } from 'framer-motion';

interface SkillBarProps {
  skill: Skill;
}

const SkillBar: React.FC<SkillBarProps> = ({ skill }) => {
  return (
    <div className="mb-4">
      <div className="flex justify-between mb-1">
        <span className="text-base font-medium text-text-heading">{skill.name}</span>
        <span className="text-sm font-medium text-primary">{skill.level}%</span>
      </div>
      <div className="w-full bg-zinc-700 rounded-full h-2.5">
        <motion.div 
          className="bg-primary h-2.5 rounded-full"
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
};

export default SkillBar;