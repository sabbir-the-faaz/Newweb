import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { RESEARCH_PROJECTS } from '../constants';
import { ArrowLeft, Building, User, Calendar, CheckCircle } from 'lucide-react';
import Button from '../components/Button';
import { motion, Variants } from 'framer-motion';

const pageVariants: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3, ease: 'easeIn' } },
};

const ResearchDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = RESEARCH_PROJECTS.find(p => p.slug === slug);

  if (!project) {
    return (
      <div className="text-center py-20">
        <h1 className="text-4xl font-bold mb-4">Research Project Not Found</h1>
        <p className="text-lg text-secondary mb-8">Sorry, we couldn't find the research project you're looking for.</p>
        <Button to="/research">Back to Research</Button>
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
      <Link to="/research" className="inline-flex items-center text-primary hover:text-primary-dark font-semibold mb-8 group">
         <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
         Back to Research
      </Link>
      <div className="bg-surface rounded-lg shadow-xl overflow-hidden">
        <div className="p-6 md:p-10">
          <div className="flex flex-wrap items-center text-secondary text-sm mb-4 gap-x-6 gap-y-2">
             <div className="flex items-center">
              <Building className="h-4 w-4 mr-1.5 text-primary" />
              <span>{project.institution}</span>
            </div>
            <div className="flex items-center">
              <Calendar className="h-4 w-4 mr-1.5" />
              <span>{project.duration}</span>
            </div>
            {project.supervisor && (
              <div className="flex items-center">
                <User className="h-4 w-4 mr-1.5" />
                <span>Supervisor: {project.supervisor}</span>
              </div>
            )}
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-text-heading mb-6">{project.title}</h1>
          <div className="prose max-w-none text-text-base text-lg prose-p:text-text-base mb-8">
            <p>{project.longDescription}</p>
          </div>
          <h2 className="text-2xl font-bold text-text-heading mb-4 pt-6 border-t border-zinc-700/50">Key Contributions</h2>
           <ul className="space-y-2">
            {project.description.map((point, i) => (
                <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                    <span className="text-text-base">{point}</span>
                </li>
            ))}
            </ul>
        </div>
        
        {(project.images || project.videoUrl) && (
          <div className="p-4 md:p-6 bg-background">
            {project.videoUrl && (
                <div className="aspect-w-16 aspect-h-9 mb-4">
                    <iframe
                        className="rounded-lg shadow-md w-full h-full"
                        src={project.videoUrl}
                        title={`${project.title} video`}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    ></iframe>
                </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.images?.map((image, index) => (
                  <motion.img 
                    key={index} 
                    src={image} 
                    alt={`${project.title} image ${index + 1}`} 
                    className="rounded-lg shadow-md w-full h-auto object-cover"
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  />
                ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default ResearchDetail;
