
import React, { useState } from 'react';
import { YOUTUBE_INFO } from '../constants.ts';
import Button from './Button.tsx';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { Youtube } from 'lucide-react';

const YouTubeChannel: React.FC = () => {
    const [isPlaying, setIsPlaying] = useState(false);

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

    const featuredVideoUrl = YOUTUBE_INFO.channels.find(c => c.featuredVideoEmbedUrl)?.featuredVideoEmbedUrl;
    
    const videoId = featuredVideoUrl ? featuredVideoUrl.split('/').pop()?.split('?')[0] : null;

    const thumbnailUrl = videoId ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg` : '';
    // Removed mute=1 as click is a direct user gesture, allowing sound.
    const autoplayUrl = videoId ? `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1` : '';

    return (
        <motion.section
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
        >
            <motion.div variants={itemVariants} className="text-center">
                <h2 className="text-3xl font-bold mb-4">{YOUTUBE_INFO.title}</h2>
                <p className="text-lg text-secondary max-w-3xl mx-auto mb-10">
                    {YOUTUBE_INFO.description}
                </p>
            </motion.div>
            <motion.div
                variants={itemVariants}
                className="bg-surface rounded-lg shadow-xl p-8 md:p-12"
            >
                <div className={`grid ${videoId ? 'lg:grid-cols-2' : 'lg:grid-cols-1'} gap-8 lg:gap-12 items-center`}>
                    {videoId && (
                        <div className="aspect-w-16 aspect-h-9 relative rounded-lg shadow-md overflow-hidden">
                            {!isPlaying ? (
                                <div 
                                    className="absolute inset-0 group cursor-pointer"
                                    onClick={() => setIsPlaying(true)}
                                    role="button"
                                    aria-label="Play video"
                                >
                                    <img
                                        src={thumbnailUrl}
                                        alt="YouTube video thumbnail"
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                        <div className="w-20 h-20 bg-black/50 rounded-full flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                                          <Youtube size={48} className="text-white" />
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <iframe
                                    className="w-full h-full"
                                    src={autoplayUrl}
                                    title="YouTube video player"
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    allowFullScreen
                                ></iframe>
                            )}
                        </div>
                    )}
                    <div className="flex flex-col items-center lg:items-start justify-center">
                         <div className="flex flex-col sm:flex-row flex-wrap gap-4">
                            {YOUTUBE_INFO.channels.map(channel => (
                                <a key={channel.name} href={channel.url} target="_blank" rel="noopener noreferrer">
                                    <Button>
                                        <Youtube className="mr-2 h-5 w-5" />
                                        Visit {channel.name}
                                    </Button>
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </motion.div>
        </motion.section>
    );
};

export default YouTubeChannel;