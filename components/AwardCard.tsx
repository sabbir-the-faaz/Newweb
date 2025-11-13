
import React from 'react';
import { Award } from '../types.ts';
import { motion } from 'framer-motion';
import { Trophy, Calendar, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface AwardCardProps {
  award: Award;
}

const AwardCard: React.FC<AwardCardProps> = ({ award }) => {
  return (
    <motion.div
      className="bg-surface rounded-lg shadow-lg h-full flex flex-col overflow-hidden group"
      whileHover={{ y: -8, scale: 1.02, boxShadow: "0px 8px 30px rgba(52, 211, 153, 0.2)" }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <Link to={`/awards/${award.slug}`} className="flex flex-col flex-grow">
        {award.image && (
            <div className="w-full h-40 overflow-hidden">
                <motion.img 
                    src={award.image} 
                    alt={award.title} 
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                />
            </div>
        )}
        <div className="p-6 flex flex-col flex-grow">
            <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center bg-primary/10 text-primary">
                    <Trophy size={28} />
                </div>
                <div className="flex-1">
                    <h3 className="text-xl font-bold text-text-heading">{award.title}</h3>
                    <p className="text-md font-semibold text-primary-dark mb-1">{award.organization}</p>
                    <div className="flex items-center text-sm text-secondary mt-1">
                        <Calendar className="h-4 w-4 mr-1.5" />
                        {award.date}
                    </div>
                </div>
            </div>
            <p className="text-text-base mt-4 flex-grow line-clamp-3">
                {award.description}
            </p>
            <div className="flex items-center text-primary font-semibold group-hover:text-primary-dark transition-colors mt-4">
                View Details <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
            </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default AwardCard;