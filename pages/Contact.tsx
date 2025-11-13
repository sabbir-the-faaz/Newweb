
import React, { useState } from 'react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../constants.ts';
import Button from '../components/Button.tsx';
import { Mail, MapPin, Share2 } from 'lucide-react';
import { motion, AnimatePresence, Variants } from 'framer-motion';

const pageVariants: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3, ease: 'easeIn' } },
};

const Contact: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [status, setStatus] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsLoading(true);
        setStatus('');
        // Simulate API call
        setTimeout(() => {
            console.log('Form data submitted:', formData);
            setStatus('Your message has been sent successfully!');
            setFormData({ name: '', email: '', subject: '', message: '' });
            setIsLoading(false);
            setTimeout(() => setStatus(''), 5000);
        }, 1500);
    };

    const containerVariants = {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: { staggerChildren: 0.2, delayChildren: 0.2 },
      },
    };

    const itemVariants = {
      hidden: { y: 20, opacity: 0 },
      visible: {
        y: 0,
        opacity: 1,
        transition: { duration: 0.5 },
      },
    };

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
        <h1 className="text-4xl font-bold text-center mb-4">Get In Touch</h1>
        <p className="text-lg text-secondary text-center mb-12 max-w-3xl mx-auto">I'm always open to discussing new projects, creative ideas, or opportunities to be part of an amazing team. Feel free to reach out.</p>
        
        <motion.div 
            className="grid lg:grid-cols-2 gap-12 bg-surface p-8 md:p-12 rounded-lg shadow-xl"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
        >
            {/* Contact Form */}
            <motion.div variants={itemVariants}>
                <h2 className="text-3xl font-bold mb-6">Send me a message</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-text-heading mb-1">Name</label>
                        <input type="text" name="name" id="name" required value={formData.name} onChange={handleChange} className="block w-full px-3 py-2 bg-background border border-zinc-700 rounded-md shadow-sm placeholder-zinc-500 focus:outline-none focus:ring-primary focus:border-primary"/>
                    </div>
                     <div>
                        <label htmlFor="email" className="block text-sm font-medium text-text-heading mb-1">Email</label>
                        <input type="email" name="email" id="email" required value={formData.email} onChange={handleChange} className="block w-full px-3 py-2 bg-background border border-zinc-700 rounded-md shadow-sm placeholder-zinc-500 focus:outline-none focus:ring-primary focus:border-primary"/>
                    </div>
                     <div>
                        <label htmlFor="subject" className="block text-sm font-medium text-text-heading mb-1">Subject</label>
                        <input type="text" name="subject" id="subject" required value={formData.subject} onChange={handleChange} className="block w-full px-3 py-2 bg-background border border-zinc-700 rounded-md shadow-sm placeholder-zinc-500 focus:outline-none focus:ring-primary focus:border-primary"/>
                    </div>
                    <div>
                        <label htmlFor="message" className="block text-sm font-medium text-text-heading mb-1">Message</label>
                        <textarea name="message" id="message" rows={4} required value={formData.message} onChange={handleChange} className="block w-full px-3 py-2 bg-background border border-zinc-700 rounded-md shadow-sm placeholder-zinc-500 focus:outline-none focus:ring-primary focus:border-primary"></textarea>
                    </div>
                    <div>
                         <Button type="submit" className="w-full justify-center py-3" isLoading={isLoading} disabled={isLoading}>
                            Send Message
                         </Button>
                    </div>
                     <AnimatePresence>
                        {status && (
                            <motion.p 
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 10 }}
                                className="text-center text-green-300 mt-4 bg-green-500/20 p-3 rounded-md"
                            >
                                {status}
                            </motion.p>
                        )}
                    </AnimatePresence>
                </form>
            </motion.div>
            {/* Contact Info */}
            <motion.div variants={itemVariants} className="space-y-8">
                 <h2 className="text-3xl font-bold">Contact Information</h2>
                 <div className="space-y-6">
                    <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center bg-primary/10 text-primary mt-1">
                            <Mail size={24} />
                        </div>
                        <div>
                            <h3 className="text-xl font-semibold text-text-heading">Email</h3>
                             {PERSONAL_INFO.emails.map((emailInfo, index) => (
                                <div key={index} className={index > 0 ? 'mt-2' : ''}>
                                    <a href={`mailto:${emailInfo.address}`} className="hover:text-primary break-all text-text-base">{emailInfo.address}</a>
                                    <p className="text-sm text-secondary">{emailInfo.purpose}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                     <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center bg-primary/10 text-primary mt-1">
                            <MapPin size={24} />
                        </div>
                        <div>
                           <h3 className="text-xl font-semibold text-text-heading">Location</h3>
                           <p className="text-text-base">{PERSONAL_INFO.location}</p>
                        </div>
                    </div>
                     <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center bg-primary/10 text-primary mt-1">
                            <Share2 size={24} />
                        </div>
                        <div>
                           <h3 className="text-xl font-semibold text-text-heading mb-3">Follow Me</h3>
                            <div className="flex space-x-4">
                                {SOCIAL_LINKS.map(link => (
                                     <a
                                        key={link.name}
                                        href={link.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-3 bg-zinc-700 rounded-full text-secondary hover:bg-primary hover:text-slate-900 transition-all duration-300 transform hover:scale-110"
                                        aria-label={link.name}
                                    >
                                        <link.icon className="h-6 w-6" />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                 </div>
                 <div className="pt-8 mt-8 border-t border-zinc-700/50">
                     <iframe 
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d233668.3870369263!2d90.27923791347657!3d23.78057325!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8b087026b81%3A0x8fa563bbdd5904c2!2sDhaka%2C%20Bangladesh!5e0!3m2!1sen!2sus!4v1698348283921!5m2!1sen!2sus" 
                        width="100%" 
                        height="250" 
                        style={{ border: 0 }} 
                        allowFullScreen={false} 
                        loading="lazy" 
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Location Map"
                        className="rounded-lg shadow-md filter grayscale(1) invert(1) brightness(0.8)"
                    ></iframe>
                 </div>
            </motion.div>
        </motion.div>
    </motion.div>
  );
};

export default Contact;