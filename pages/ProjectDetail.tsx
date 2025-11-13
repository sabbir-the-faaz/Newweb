
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { PROJECTS } from '../constants.ts';
import { ExternalLink, Github, ArrowLeft } from 'lucide-react';
import Button from '../components/Button.tsx';
import { motion, Variants } from 'framer-motion';

const pageVariants: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3, ease: 'easeIn' } },
};

const ProjectDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS.find(p => p.slug === slug);

  if (!project) {
    return (
      <div className="text-center py-20">
        <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
        <p className="text-lg text-secondary mb-8">Sorry, we couldn't find the project you're looking for.</p>
        <Button to="/portfolio">Back to Portfolio</Button>
      </div>
    );
  }

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <Link to="/portfolio" className="inline-flex items-center text-primary hover:text-primary-dark font-semibold mb-8 group">
         <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
         Back to Portfolio
      </Link>
      <div className="bg-surface rounded-lg shadow-xl overflow-hidden">
        <div className="p-6 md:p-10">
          <p className="text-primary font-semibold mb-2">{project.category}</p>
          <h1 className="text-4xl md:text-5xl font-bold text-text-heading mb-6">{project.title}</h1>
          <div className="flex flex-wrap gap-2 mb-8">
            {project.technologies.map(tech => (
              <span key={tech} className="bg-zinc-700 text-text-base text-xs font-semibold px-2.5 py-1 rounded-full">{tech}</span>
            ))}
          </div>
          <div className="prose max-w-none text-text-base text-lg">
            <p>{project.longDescription}</p>
          </div>
          <div className="flex flex-wrap gap-4 mt-8">
            {project.liveLink && (
              <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center bg-primary text-slate-900 px-5 py-2.5 text-sm font-semibold rounded-lg shadow-md hover:bg-primary-dark transition-colors duration-300 transform hover:scale-105">
                <ExternalLink className="mr-2 h-4 w-4" />
                View Live Project
              </a>
            )}
            {project.repoLink && (
               <a href={project.repoLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center bg-zinc-700 text-white px-5 py-2.5 text-sm font-semibold rounded-lg shadow-md hover:bg-zinc-600 transition-colors duration-300 transform hover:scale-105">
                <Github className="mr-2 h-4 w-4" />
                View Code
              </a>
            )}
          </div>
        </div>
        
        {project.images.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 md:p-6 bg-background">
            {project.images.map((image, index) => (
              <motion.img 
                key={index} 
                src={image} 
                alt={`${project.title} screenshot ${index + 1}`} 
                className="rounded-lg shadow-md w-full h-auto object-cover"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              />
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default ProjectDetail;