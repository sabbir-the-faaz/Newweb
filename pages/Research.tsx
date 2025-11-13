import React from 'react';
import { RESEARCH_PROJECTS, PUBLICATIONS } from '../constants.ts';
// FIX: Import 'Variants' to correctly type the animation variants.
import { motion, Variants } from 'framer-motion';
import { BookText, ExternalLink } from 'lucide-react';
import { Publication } from '../types.ts';
import ResearchCard from '../components/ResearchCard.tsx';

const pageVariants: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3, ease: 'easeIn' } },
};

const Research: React.FC = () => {
    
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 },
        },
    };

    // FIX: Explicitly type 'itemVariants' with 'Variants' to resolve type error for the 'ease' property.
    const itemVariants: Variants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.6, ease: "easeOut" }
        },
    };

    const groupedPublications = PUBLICATIONS.reduce((acc, pub) => {
        const type = pub.type;
        if (!acc[type]) {
            acc[type] = [];
        }
        acc[type].push(pub);
        return acc;
    }, {} as Record<string, Publication[]>);

  return (
    <motion.div
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        className="space-y-16 md:space-y-24"
    >
        <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative w-full h-80 rounded-lg overflow-hidden shadow-xl flex items-center justify-center text-center p-4"
        >
            <img
                src="https://i.imgur.com/74atleo.png"
                alt="Research Banner"
                className="w-full h-full object-cover absolute inset-0 z-0"
            />
            <div className="absolute inset-0 bg-black/60 z-10"></div>
            <div className="relative z-20">
                <h1 className="text-4xl md:text-5xl font-bold text-text-heading mb-4">Research & Publications</h1>
                <p className="text-lg text-secondary max-w-3xl mx-auto">An overview of my research experience and contributions to the scientific community.</p>
            </div>
        </motion.section>

      {/* Research Experience Section */}
      <motion.section 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        <motion.h2 variants={itemVariants} className="text-3xl font-bold text-center mb-12">Research Experience</motion.h2>
        <motion.div 
          className="grid md:grid-cols-1 lg:grid-cols-2 gap-8"
          variants={containerVariants}
        >
          {RESEARCH_PROJECTS.map((project) => (
            <motion.div 
              key={project.slug} 
              variants={itemVariants} 
            >
              <ResearchCard project={project} />
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      {/* Publications Section */}
      <motion.section 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        <motion.h2 variants={itemVariants} className="text-3xl font-bold text-center mb-12">Publications</motion.h2>
        <motion.div variants={itemVariants} className="bg-surface rounded-lg shadow-xl p-6 md:p-8 space-y-8">
          {Object.entries(groupedPublications).map(([type, pubs]) => (
            <div key={type}>
              <h3 className="text-2xl font-bold text-text-heading mb-4 border-b border-zinc-700 pb-2">{type.replace(/([A-Z])/g, ' $1').trim()}s</h3>
              <ul className="space-y-4">
                {pubs.map((pub, index) => (
                  <li key={index} className="flex items-start gap-4">
                    <BookText className="h-5 w-5 text-secondary flex-shrink-0 mt-1" />
                    <div>
                        <p className="font-semibold text-text-base">{pub.title}</p>
                        <p className="text-secondary text-sm italic">{pub.details}</p>
                        {pub.link && (
                            <a 
                                href={pub.link} 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="inline-flex items-center text-sm text-primary hover:text-primary-dark transition-colors mt-1 group"
                            >
                                View Publication
                                <ExternalLink className="ml-1.5 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                            </a>
                        )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>
      </motion.section>
    </motion.div>
  );
};

export default Research;