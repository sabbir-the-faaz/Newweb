import React from 'react';
import { motion, Variants } from 'framer-motion';
import { TimelineEvent } from '../types';

const typeColors: Record<TimelineEvent['type'], string> = {
    professional: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
    teaching: 'bg-green-500/20 text-green-300 border-green-500/30',
    leadership: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
};

const iconColors: Record<TimelineEvent['type'], string> = {
    professional: 'bg-blue-500/20 text-blue-300',
    teaching: 'bg-green-500/20 text-green-300',
    leadership: 'bg-purple-500/20 text-purple-300',
};

interface ExperienceTimelineProps {
  events: TimelineEvent[];
}

const TimelineCard: React.FC<{ event: TimelineEvent }> = ({ event }) => {
    const cardVariants: Variants = {
        hidden: { opacity: 0, x: 50 },
        visible: { 
            opacity: 1, 
            x: 0,
            transition: { duration: 0.5, ease: 'easeOut' }
        },
    };

    return (
        <motion.div
            className="flex items-start gap-6 relative pl-16"
            variants={cardVariants}
        >
            {/* Icon */}
            <div className={`absolute left-0 top-0 w-12 h-12 rounded-full flex items-center justify-center ${iconColors[event.type]} z-10`}>
                <event.icon size={24} />
            </div>

            {/* Content Card */}
            <div className={`bg-surface p-6 rounded-lg shadow-lg w-full border-l-4 ${typeColors[event.type]}`}>
                 {event.image && (
                    <img src={event.image} alt={event.title} className="w-full h-auto rounded-md mb-4 object-cover" />
                 )}
                 <h3 className="text-xl font-bold text-text-heading">{event.title}</h3>
                <p className="text-md font-semibold text-primary mb-1">{event.subtitle}</p>
                <p className="text-sm text-secondary mb-3">{event.duration}</p>
                <ul className="list-disc list-inside text-text-base space-y-1">
                    {event.description.map((point, i) => <li key={i}>{point}</li>)}
                </ul>
            </div>
        </motion.div>
    );
};

const ExperienceTimeline: React.FC<ExperienceTimelineProps> = ({ events }) => {
    const containerVariants: Variants = {
      hidden: {},
      visible: {
        transition: {
          staggerChildren: 0.3,
        }
      }
    }
    
    if (!events || events.length === 0) {
        return null;
    }

    return (
        <div className="relative max-w-4xl mx-auto">
             <motion.div 
                className="absolute left-6 top-0 h-full w-1 bg-primary/30 origin-top" 
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 2, ease: 'circOut' }}
             />
            <motion.div 
              className="space-y-12"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
            >
                {events.map((event, index) => (
                   <TimelineCard key={index} event={event} />
                ))}
            </motion.div>
        </div>
    );
};

export default ExperienceTimeline;