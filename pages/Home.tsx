
import React from 'react';
import { PERSONAL_INFO, PROJECTS, BLOG_POSTS, AWARDS, COMMUNICATION_HIGHLIGHTS } from '../constants.ts';
import Button from '../components/Button.tsx';
import ProjectCard from '../components/ProjectCard.tsx';
import BlogPostPreview from '../components/BlogPostPreview.tsx';
import AwardCard from '../components/AwardCard.tsx';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion, Variants } from 'framer-motion';
import YouTubeChannel from '../components/YouTubeChannel.tsx';

const pageVariants: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3, ease: 'easeIn' } },
};

const Home: React.FC = () => {
  const featuredProjects = PROJECTS.slice(0, 3);
  const latestBlogPosts = BLOG_POSTS.slice(0, 3);
  const featuredAwards = AWARDS.slice(0, 2);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    },
  };

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="space-y-20 md:space-y-28"
    >
      {/* Hero Section */}
      <section className="relative h-screen -mt-16 md:-mt-16 -mx-4 sm:-mx-6 lg:-mx-8 flex items-center justify-center text-white overflow-hidden">
        <video
          src="https://videos.pexels.com/video-files/3209828/3209828-hd_1920_1080_25fps.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
          style={{ filter: 'brightness(0.4)' }}
        />
        <div className="absolute top-0 left-0 w-full h-full bg-black/60 z-10"></div>
        <motion.div 
          className="relative z-20 container mx-auto px-4"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <motion.div variants={itemVariants} className="text-center md:text-left order-2 md:order-1">
              <p className="text-lg md:text-xl text-primary font-bold mb-2">
                {PERSONAL_INFO.title}
              </p>
              <h1 className="text-4xl lg:text-6xl font-extrabold text-text-heading mb-6 leading-tight">
                {PERSONAL_INFO.name}
              </h1>
              <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
                <Button to="/research">View My Research</Button>
                <Button to="/contact" variant="secondary">Contact Me</Button>
              </div>
            </motion.div>
            <motion.div variants={itemVariants} className="flex justify-center order-1 md:order-2">
              <div className="relative w-56 h-56 lg:w-72 lg:h-72 flex items-center justify-center">
                <motion.div 
                    className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary/50 to-primary-dark/50"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                 />
                <div className="p-1.5 bg-surface rounded-full shadow-2xl relative">
                  <img
                    src="https://i.imgur.com/0HemqBs.jpeg"
                    alt={PERSONAL_INFO.name}
                    className="w-52 h-52 lg:w-64 lg:h-64 rounded-full object-cover"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>
      
      {/* Communication & Outreach Section */}
       <motion.section variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <motion.h2 className="text-3xl font-bold text-center mb-12" variants={itemVariants}>Communication & Outreach</motion.h2>
        <motion.div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-5xl mx-auto" variants={containerVariants}>
          {COMMUNICATION_HIGHLIGHTS.map((highlight, index) => (
            <motion.div key={index} variants={itemVariants} className="bg-surface p-4 rounded-lg flex flex-col items-center justify-center text-center h-full">
              <div className="flex-shrink-0 w-12 h-12 mb-3 rounded-full flex items-center justify-center bg-primary/10 text-primary">
                  <highlight.icon size={24} />
              </div>
              <p className="font-bold text-text-heading text-lg">{highlight.value}</p>
              <p className="text-sm text-secondary leading-tight">{highlight.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      {/* Featured Projects Section */}
      <motion.section variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <motion.h2 className="text-3xl font-bold text-center mb-12" variants={itemVariants}>Featured Projects</motion.h2>
        <motion.div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" variants={containerVariants}>
          {featuredProjects.map((project) => (
             <motion.div key={project.slug} variants={itemVariants}>
                <ProjectCard project={project} />
             </motion.div>
          ))}
        </motion.div>
         <motion.div className="text-center mt-12" variants={itemVariants}>
           <Link to="/portfolio" className="text-primary hover:text-primary-dark font-semibold text-lg inline-flex items-center group">
            View All Projects 
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </motion.section>
      
      {/* Featured Awards Section */}
      <motion.section variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <motion.h2 className="text-3xl font-bold text-center mb-12" variants={itemVariants}>Featured Awards</motion.h2>
        <motion.div className="grid md:grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto" variants={containerVariants}>
           {featuredAwards.map((award, index) => (
            <motion.div key={index} variants={itemVariants}>
              <AwardCard award={award} />
            </motion.div>
          ))}
        </motion.div>
        <motion.div className="text-center mt-12" variants={itemVariants}>
           <Link to="/awards" className="text-primary hover:text-primary-dark font-semibold text-lg inline-flex items-center group">
            View All Awards
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </motion.section>

      {/* Latest Blog Posts Section */}
      <motion.section variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <motion.h2 className="text-3xl font-bold text-center mb-12" variants={itemVariants}>From the Blog</motion.h2>
        <motion.div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8" variants={containerVariants}>
           {latestBlogPosts.map((post) => (
            <motion.div key={post.slug} variants={itemVariants}>
              <BlogPostPreview post={post} />
            </motion.div>
          ))}
        </motion.div>
        <motion.div className="text-center mt-12" variants={itemVariants}>
           <Link to="/blog" className="text-primary hover:text-primary-dark font-semibold text-lg inline-flex items-center group">
            Read All Posts 
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </motion.section>

      {/* YouTube Channel Section */}
      <YouTubeChannel />
      
      {/* Call to Action Section */}
      <motion.section 
        className="bg-surface rounded-lg shadow-xl p-8 md:p-12 text-center"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <h2 className="text-3xl font-bold mb-4">Let's Work Together</h2>
        <p className="text-lg text-secondary max-w-2xl mx-auto mb-8">
          Have a project in mind or just want to connect? I'd love to hear from you.
        </p>
        <Button to="/contact">Get in Touch</Button>
      </motion.section>
    </motion.div>
  );
};

export default Home;