import React from 'react';
import { Link } from 'react-router-dom';
import { ResearchProject } from '../types';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight } from 'lucide-react';

interface ResearchCardProps {
  project: ResearchProject;
}

const ResearchCard: React.FC<ResearchCardProps> = ({ project }) => {
  return (
    <motion.div
      className="bg-surface rounded-lg shadow-xl overflow-hidden flex flex-col group h-full"
      whileHover={{ y: -8, scale: 1.02, boxShadow: "0px 8px 30px rgba(52, 211, 153, 0.2)" }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <Link to={`/research/${project.slug}`} className="flex flex-col flex-grow">
        {project.image && (
          <div className="w-full h-56 overflow-hidden">
            <motion.img 
              src={project.image} 
              alt={project.title} 
              className="w-full h-full object-cover" 
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            />
          </div>
        )}
        <div className="p-6 flex flex-col flex-grow">
          <h3 className="text-xl font-bold text-text-heading mb-1">{project.title}</h3>
          <p className="text-md font-semibold text-primary mb-1">{project.institution}</p>
          <p className="text-sm text-secondary mb-4">{project.duration}{project.supervisor && ` | Supervisor: ${project.supervisor}`}</p>
          <ul className="space-y-2 flex-grow">
            {project.description.slice(0, 2).map((point, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                <span className="text-text-base line-clamp-2">{point}</span>
              </li>
            ))}
            {project.description.length > 2 && <li className="text-sm text-secondary pl-7">...and more</li>}
          </ul>
           <div className="flex items-center text-primary font-semibold group-hover:text-primary-dark transition-colors mt-4 pt-4 border-t border-zinc-700/50">
                View Details <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
            </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ResearchCard;
