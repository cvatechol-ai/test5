import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Tag } from 'lucide-react';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  slug: string;
  featured?: boolean;
}

interface BlogPreviewProps {
  posts: BlogPost[];
  title?: string;
  subtitle?: string;
  showViewAll?: boolean;
}

const BlogPreview: React.FC<BlogPreviewProps> = ({
  posts,
  title = 'Latest Insights',
  subtitle = 'Engineering wisdom from the front lines of digital innovation',
  showViewAll = true
}) => {
  const featuredPost = posts.find(p => p.featured) || posts[0];
  const regularPosts = posts.filter(p => p.id !== featuredPost?.id).slice(0, 2);

  return (
    <section className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 hex-grid-overlay opacity-20 pointer-events-none" />

      <div className="max-w-[1600px] mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16"
        >
          <div>
            <div className="text-cyan-400 text-[10px] orbitron font-black tracking-[0.5em] uppercase mb-4">
              Knowledge Base
            </div>
            <h2 className="orbitron text-4xl lg:text-5xl font-black text-white uppercase tracking-tighter mb-4">
              {title}
            </h2>
            <p className="text-white/40 text-lg max-w-xl">{subtitle}</p>
          </div>

          {showViewAll && (
            <Link
              to="/blog"
              className="mt-6 lg:mt-0 inline-flex items-center gap-3 px-6 py-3 glass rounded-full text-sm orbitron font-bold text-white/60 hover:text-cyan-400 hover:border-cyan-400/30 transition-all group"
            >
              View All Articles
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          )}
        </motion.div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Featured Post */}
          {featuredPost && (
            <motion.article
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:row-span-2 group"
            >
              <Link to={`/blog/${featuredPost.slug}`} className="block h-full">
                <div className="glass-deep rounded-[40px] overflow-hidden border border-white/5 hover:border-cyan-400/20 transition-all duration-500 h-full flex flex-col">
                  {/* Image */}
                  <div className="relative h-64 lg:h-80 overflow-hidden">
                    <img
                      src={featuredPost.image}
                      alt={featuredPost.title}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#020408] via-[#020408]/50 to-transparent" />

                    {/* Featured Badge */}
                    <div className="absolute top-6 left-6 px-4 py-2 bg-cyan-400 text-black text-[9px] orbitron font-black uppercase tracking-widest rounded-full">
                      Featured
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8 lg:p-10 flex flex-col flex-grow">
                    {/* Meta */}
                    <div className="flex items-center gap-4 mb-4 text-[10px] orbitron font-bold text-white/40 uppercase tracking-widest">
                      <span className="flex items-center gap-1.5">
                        <Tag size={12} className="text-cyan-400" />
                        {featuredPost.category}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock size={12} />
                        {featuredPost.readTime}
                      </span>
                    </div>

                    <h3 className="orbitron text-2xl lg:text-3xl font-black text-white uppercase leading-tight mb-4 group-hover:text-cyan-400 transition-colors">
                      {featuredPost.title}
                    </h3>

                    <p className="text-white/50 leading-relaxed mb-6 flex-grow">
                      {featuredPost.excerpt}
                    </p>

                    <div className="flex items-center justify-between pt-6 border-t border-white/5">
                      <span className="text-[10px] orbitron font-bold text-white/30 uppercase tracking-widest">
                        {featuredPost.date}
                      </span>
                      <span className="text-cyan-400 text-sm orbitron font-bold flex items-center gap-2 group-hover:gap-3 transition-all">
                        Read More <ArrowRight size={14} />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.article>
          )}

          {/* Regular Posts */}
          <div className="space-y-8">
            {regularPosts.map((post, i) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group"
              >
                <Link to={`/blog/${post.slug}`}>
                  <div className="glass rounded-[32px] overflow-hidden border border-white/5 hover:border-cyan-400/20 transition-all duration-500 flex flex-col md:flex-row">
                    {/* Image */}
                    <div className="relative w-full md:w-48 h-48 md:h-auto overflow-hidden flex-shrink-0">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#020408]/80 hidden md:block" />
                    </div>

                    {/* Content */}
                    <div className="p-6 flex flex-col justify-center flex-grow">
                      <div className="flex items-center gap-4 mb-3 text-[9px] orbitron font-bold text-white/40 uppercase tracking-widest">
                        <span className="text-cyan-400">{post.category}</span>
                        <span>{post.readTime}</span>
                      </div>

                      <h3 className="orbitron text-lg font-black text-white uppercase leading-tight mb-2 group-hover:text-cyan-400 transition-colors">
                        {post.title}
                      </h3>

                      <p className="text-white/40 text-sm line-clamp-2 mb-4">
                        {post.excerpt}
                      </p>

                      <span className="text-[9px] orbitron font-bold text-white/30 uppercase tracking-widest">
                        {post.date}
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogPreview;
