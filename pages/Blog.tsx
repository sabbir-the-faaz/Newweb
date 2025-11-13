
import React, { useState, useMemo } from 'react';
import { BLOG_POSTS } from '../constants.ts';
import BlogPostPreview from '../components/BlogPostPreview.tsx';
import { Search } from 'lucide-react';
import { motion, Variants } from 'framer-motion';

const pageVariants: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3, ease: 'easeIn' } },
};

const Blog: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => {
    const cats = BLOG_POSTS.map(p => p.category);
    return ['All', ...Array.from(new Set(cats))];
  }, []);

  const filteredPosts = useMemo(() => {
    return BLOG_POSTS.filter(post => {
      const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) || post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);
  
  const recentPosts = BLOG_POSTS.slice(0, 3);

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <h1 className="text-4xl font-bold text-center mb-4">My Blog</h1>
      <p className="text-lg text-secondary text-center mb-12 max-w-3xl mx-auto">Thoughts on technology, development, and everything in between.</p>
      
      <div className="grid lg:grid-cols-3 gap-8">
        <main className="lg:col-span-2">
          <div className="space-y-12">
            {filteredPosts.length > 0 ? (
              filteredPosts.map(post => (
                <BlogPostPreview key={post.slug} post={post} />
              ))
            ) : (
              <div className="text-center py-16 bg-surface rounded-lg shadow-md">
                <h3 className="text-2xl font-semibold text-text-heading">No posts found</h3>
                <p className="text-secondary mt-2">Try adjusting your search or filter.</p>
              </div>
            )}
          </div>
        </main>
        <aside className="lg:col-span-1 space-y-8">
          {/* Search Bar */}
          <div className="bg-surface p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-bold mb-4">Search</h3>
            <div className="relative">
              <input 
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-background border border-zinc-700 rounded-full focus:outline-none focus:ring-2 focus:ring-primary text-text-base placeholder-zinc-500"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-500" />
            </div>
          </div>
          
          {/* Categories */}
          <div className="bg-surface p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-bold mb-4">Categories</h3>
            <ul className="space-y-2">
              {categories.map(category => (
                <li key={category}>
                  <button 
                    onClick={() => setSelectedCategory(category)}
                    className={`w-full text-left px-2 py-1 rounded transition-colors ${selectedCategory === category ? 'bg-primary/10 text-primary-dark font-semibold' : 'text-secondary hover:bg-zinc-700'}`}
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Recent Posts */}
          <div className="bg-surface p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-bold mb-4">Recent Posts</h3>
            <ul className="space-y-4">
              {recentPosts.map(post => (
                <li key={post.slug}>
                   <a href={`#/blog/${post.slug}`} className="group">
                    <p className="font-semibold text-text-heading group-hover:text-primary-dark transition-colors">{post.title}</p>
                    <p className="text-sm text-secondary">{new Date(post.date).toLocaleDateString()}</p>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </motion.div>
  );
};

export default Blog;