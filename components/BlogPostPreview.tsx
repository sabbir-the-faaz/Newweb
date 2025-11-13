
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, User } from 'lucide-react';
import { BlogPost } from '../types.ts';
import { motion } from 'framer-motion';

interface BlogPostPreviewProps {
  post: BlogPost;
}

const BlogPostPreview: React.FC<BlogPostPreviewProps> = ({ post }) => {
  return (
    <motion.div 
      className="bg-surface rounded-lg shadow-lg overflow-hidden group"
      whileHover={{ y: -8, scale: 1.02, boxShadow: "0px 8px 30px rgba(52, 211, 153, 0.2)"}}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <Link to={`/blog/${post.slug}`}>
        <div className="overflow-hidden">
          <motion.img 
            className="w-full h-56 object-cover" 
            src={post.featuredImage} 
            alt={post.title} 
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          />
        </div>
        <div className="p-6">
          <div className="flex items-center text-sm text-secondary mb-3 space-x-4">
            <div className="flex items-center">
              <Calendar className="h-4 w-4 mr-1.5" />
              {new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </div>
            <div className="flex items-center">
               <User className="h-4 w-4 mr-1.5" />
               {post.author}
            </div>
          </div>
          <h3 className="text-2xl font-bold text-text-heading mb-2 group-hover:text-primary-dark transition-colors">{post.title}</h3>
          <p className="text-text-base text-base mb-4 line-clamp-3">{post.excerpt}</p>
          <div className="flex items-center text-primary font-semibold group-hover:text-primary-dark transition-colors">
            Read More <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default BlogPostPreview;