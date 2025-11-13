
import React, { useState } from 'react';
import { PERSONAL_INFO, SKILLS, HIGHLIGHTS, EDUCATION, CERTIFICATIONS, TIMELINE_EVENTS } from '../constants.ts';
import SkillBar from '../components/SkillBar.tsx';
import { motion, Variants } from 'framer-motion';
import { Award } from 'lucide-react';
import ExperienceTimeline from '../components/ExperienceTimeline.tsx';
import EducationCard from '../components/EducationCard.tsx';
import ImageLightbox from '../components/ImageLightbox.tsx';

const pageVariants: Variants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.3, ease: 'easeIn' } },
};

const About: React.FC = () => {
    const [selectedGallery, setSelectedGallery] = useState<string[] | null>(null);

    const itemVariants: Variants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.6, ease: "easeOut" }
        },
    };

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 },
        },
    };

    const professionalAndTeachingEvents = TIMELINE_EVENTS.filter(
        event => event.type === 'professional' || event.type === 'teaching'
    );
    const leadershipEvents = TIMELINE_EVENTS.filter(
        event => event.type === 'leadership'
    );

    return (
        <motion.div
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="space-y-16 md:space-y-24"
        >
            <section className="bg-surface rounded-lg shadow-xl p-6 md:p-10">
                <div className="grid md:grid-cols-3 gap-8 md:gap-12 items-center">
                    <motion.div
                        className="md:col-span-1"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.5 }}
                    >
                        <img
                            src="https://i.imgur.com/0HemqBs.jpeg"
                            alt={PERSONAL_INFO.name}
                            className="rounded-lg w-full h-auto object-cover shadow-md aspect-[4/5]"
                        />
                    </motion.div>
                    <div className="md:col-span-2">
                        <h1 className="text-4xl font-bold text-text-heading mb-4">About Me</h1>
                        <p className="text-lg text-text-base mb-6">
                            Hello! I'm {PERSONAL_INFO.name}, a {PERSONAL_INFO.title} based in {PERSONAL_INFO.location}.
                        </p>
                        <p className="text-lg text-text-base">
                           {PERSONAL_INFO.bio}
                        </p>
                         <motion.div 
                            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 mt-8"
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                        >
                            {HIGHLIGHTS.map((highlight, index) => (
                                <motion.div key={index} variants={itemVariants} className="bg-background p-4 rounded-lg flex items-center gap-4">
                                    <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center bg-primary/10 text-primary">
                                        <highlight.icon size={20} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-text-heading text-sm">{highlight.title}</h4>
                                        <p className="text-xs text-secondary">{highlight.description}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </section>

             {/* Career & Teaching Journey Section */}
             <motion.section
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                variants={containerVariants}
            >
                <h2 className="text-3xl font-bold text-center mb-12">Career & Teaching Journey</h2>
                <ExperienceTimeline events={professionalAndTeachingEvents} />
            </motion.section>

            {/* Leadership & Volunteering Section */}
            <motion.section
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                variants={containerVariants}
            >
                <h2 className="text-3xl font-bold text-center mb-12">Leadership & Volunteering</h2>
                <ExperienceTimeline events={leadershipEvents} />
            </motion.section>

            <motion.section
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={containerVariants}
            >
                <h2 className="text-3xl font-bold text-center mb-10">My Skills</h2>
                <motion.div variants={itemVariants} className="max-w-4xl mx-auto bg-surface p-8 rounded-lg shadow-xl">
                   <div className="grid md:grid-cols-2 gap-x-8 gap-y-4">
                        {SKILLS.map(skill => (
                            <SkillBar key={skill.name} skill={skill} />
                        ))}
                    </div>
                </motion.div>
            </section>

            {/* Education Section */}
            <motion.section
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={containerVariants}
            >
                <h2 className="text-3xl font-bold text-center mb-12">Education</h2>
                <div className="grid grid-cols-1 gap-8 max-w-4xl mx-auto">
                    {EDUCATION.map((edu, index) => (
                        <motion.div key={index} variants={itemVariants}>
                            <EducationCard
                                education={edu}
                                onViewGallery={() => edu.images && setSelectedGallery(edu.images)}
                            />
                        </motion.div>
                    ))}
                </div>
            </motion.section>

            {/* Online Courses & Certifications Section */}
            <motion.section
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={containerVariants}
            >
                <h2 className="text-3xl font-bold text-center mb-12">Online Courses & Certifications</h2>
                <div className="space-y-8 max-w-4xl mx-auto">
                    {CERTIFICATIONS.map((cert, index) => (
                        <motion.div key={index} variants={itemVariants} className="bg-surface p-6 rounded-lg shadow-xl flex gap-6">
                            <div className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center bg-primary text-slate-900 mt-1">
                                <Award size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-text-heading">{cert.name}</h3>
                                <p className="text-md font-semibold text-primary-dark mb-1">{cert.provider}{cert.duration && ` (${cert.duration})`}</p>
                                {cert.details && <p className="text-text-base mt-2">{cert.details}</p>}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.section>

            {selectedGallery && (
              <ImageLightbox images={selectedGallery} onClose={() => setSelectedGallery(null)} />
            )}
        </motion.div>
    );
};

export default About;