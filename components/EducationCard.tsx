import React from 'react';
import { Education } from '../types';
import { motion } from 'framer-motion';
import { GraduationCap, Camera } from 'lucide-react';

interface EducationCardProps {
  education: Education;
  onViewGallery: () => void;
}

const EducationCard: React.FC<EducationCardProps> = ({ education, onViewGallery }) => {
  const hasImages = education.images && education.images.length > 0;

  return (
    <motion.div
      className="bg-surface rounded-lg shadow-xl overflow-hidden group"
      whileHover={{ y: -8, scale: 1.02, boxShadow: "0px 8px 30px rgba(52, 211, 153, 0.2)" }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <div className="p-6 flex flex-col h-full">
        <div className="flex items-start gap-4 mb-4">
          <div className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center bg-primary/10 text-primary">
              <GraduationCap size={28} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-text-heading">{education.institution}</h3>
            <p className="text-md font-semibold text-primary-dark">{education.degree}</p>
            <p className="text-sm text-secondary mt-1">{education.duration}</p>
          </div>
        </div>
        
        {education.thesisTitle && (
          <p className="text-text-base italic my-3 text-sm">
            <strong>Thesis:</strong> {education.thesisTitle}
          </p>
        )}
        
        <ul className="list-disc list-inside text-text-base space-y-1 text-sm flex-grow">
          {education.details.map((point, i) => <li key={i}>{point}</li>)}
        </ul>

        {hasImages && (
          <button
            onClick={onViewGallery}
            className="flex items-center justify-center w-full text-primary font-semibold group-hover:text-primary-dark transition-colors mt-6 pt-4 border-t border-zinc-700/50"
          >
            <Camera className="mr-2 h-4 w-4" />
            View Gallery
          </button>
        )}
      </div>
    </motion.div>
  );
};

export default EducationCard;
