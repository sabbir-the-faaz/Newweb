
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { BLOG_POSTS } from '../constants.ts';
import { ArrowLeft, Calendar, User, Tag, Share2, Twitter, Linkedin, Facebook } from 'lucide-react';
import Button from '../components/Button.tsx';
import { motion, Variants } from 'framer-motion';

const pageVariants: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3, ease: 'easeIn' } },
};

const BlogPost: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = BLOG_POSTS.find(p => p.slug === slug);

  if (!post) {
    return (
      <div className="text-center py-20">
        <h1 className="text-4xl font-bold mb-4">Post Not Found</h1>
        <p className="text-lg text-secondary mb-8">Sorry, we couldn't find the blog post you're looking for.</p>
        <Button to="/blog">Back to Blog</Button>
      </div>
    );
  }

  const shareUrl = window.location.href;
  const shareTitle = encodeURIComponent(post.title);

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
        <Link to="/blog" className="inline-flex items-center text-primary hover:text-primary-dark font-semibold mb-8 group">
         <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
         Back to Blog
      </Link>
      <article className="bg-surface rounded-lg shadow-xl overflow-hidden">
        <img src={post.featuredImage} alt={post.title} className="w-full h-64 md:h-96 object-cover" />
        <div className="p-6 md:p-10">
          <h1 className="text-4xl md:text-5xl font-bold text-text-heading mb-4">{post.title}</h1>
          <div className="flex flex-wrap items-center text-secondary text-sm mb-8 gap-x-6 gap-y-2">
            <div className="flex items-center">
              <User className="h-4 w-4 mr-1.5" />
              <span>{post.author}</span>
            </div>
            <div className="flex items-center">
              <Calendar className="h-4 w-4 mr-1.5" />
              <span>{new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
             <div className="flex items-center">
              <Tag className="h-4 w-4 mr-1.5" />
              <span>{post.category}</span>
            </div>
          </div>

          <div 
            className="prose prose-lg max-w-none text-text-base prose-h3:text-text-heading"
            dangerouslySetInnerHTML={{ __html: post.content }} 
          />
          
          <div className="mt-10 pt-6 border-t border-zinc-700 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Share2 className="h-5 w-5 text-secondary" />
                <span className="font-semibold text-text-heading">Share this post:</span>
              </div>
              <div className="flex items-center gap-2">
                <a href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-surface hover:bg-zinc-700 transition-colors">
                  <Twitter className="h-5 w-5 text-secondary" />
                </a>
                 <a href={`https://www.linkedin.com/shareArticle?mini=true&url=${shareUrl}&title=${shareTitle}`} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-surface hover:bg-zinc-700 transition-colors">
                  <Linkedin className="h-5 w-5 text-secondary" />
                </a>
                 <a href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-surface hover:bg-zinc-700 transition-colors">
                  <Facebook className="h-5 w-5 text-secondary" />
                </a>
              </div>
          </div>
        </div>
      </article>
    </motion.div>
  );
};

export default BlogPost;