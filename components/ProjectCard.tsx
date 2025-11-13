
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Project } from '../types.ts';
import { motion } from 'framer-motion';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <motion.div 
      className="bg-surface rounded-lg shadow-lg overflow-hidden group"
      whileHover={{ y: -8, scale: 1.02, boxShadow: "0px 8px 30px rgba(52, 211, 153, 0.2)"}}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <Link to={`/portfolio/${project.slug}`}>
        <div className="overflow-hidden">
          <motion.img 
            className="w-full h-48 object-cover" 
            src={project.thumbnail} 
            alt={project.title}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          />
        </div>
        <div className="p-6">
          <p className="text-sm text-primary font-semibold mb-1">{project.category}</p>
          <h3 className="text-xl font-bold text-text-heading mb-2">{project.title}</h3>
          <p className="text-text-base text-base mb-4 line-clamp-2">{project.description}</p>
          <div className="flex flex-wrap gap-2 mb-4">
            {project.technologies.slice(0, 3).map(tech => (
              <span key={tech} className="bg-zinc-700 text-text-base text-xs font-medium px-2.5 py-1 rounded-full">{tech}</span>
            ))}
          </div>
          <div className="flex items-center text-primary font-semibold group-hover:text-primary-dark transition-colors">
            Learn More <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProjectCard;