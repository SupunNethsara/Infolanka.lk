import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSupabaseData } from '@/contexts/SupabaseContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Calendar, User, ArrowLeft } from 'lucide-react';
import HorizontalLoader from '@/components/HorizontalLoader';

const BlogDetail = () => {
  const { id } = useParams();
  const { blog_posts, loading } = useSupabaseData();
  const { language } = useLanguage();

  const post = useMemo(() => {
    if (!blog_posts || blog_posts.length === 0) {
      return null;
    }
    return blog_posts.find(p => p.id.toString() === id);
  }, [blog_posts, id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <HorizontalLoader />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold mb-4">Post not found</h2>
        <p className="text-gray-600 dark:text-slate-400 mb-8">The blog post you are looking for does not exist.</p>
        <Link to="/blog" className="text-green-600 hover:underline flex items-center justify-center">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Blog
        </Link>
      </div>
    );
  }

  const postTitle = post.title?.[language] || post.title?.en;
  const postContent = post.content?.[language] || post.content?.en;
  const postAuthor = post.author?.[language] || post.author?.en;

  return (
    <>
      <Helmet>
        <title>{`${postTitle} - Infolanka Blog`}</title>
        <meta name="description" content={postContent?.substring(0, 160).replace(/<[^>]*>?/gm, '')} />
      </Helmet>
      <div className="container mx-auto px-4 py-12 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <Link to="/blog" className="inline-flex items-center text-green-600 dark:text-green-400 hover:underline mb-6 group">
            <ArrowLeft className="w-4 h-4 mr-2 transition-transform group-hover:-translate-x-1" />
            Back to all posts
          </Link>

          <h1 className={`text-3xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white ${language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}`}>
            {postTitle}
          </h1>

          <div className="flex items-center space-x-6 text-gray-500 dark:text-slate-400 mb-8">
            <div className="flex items-center space-x-2">
              <Calendar className="w-5 h-5" />
              <span>{new Date(post.date).toLocaleDateString(language, { year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
            <div className={`flex items-center space-x-2 ${language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}`}>
              <User className="w-5 h-5" />
              <span>{postAuthor}</span>
            </div>
          </div>

          {post.image && (
            <img src={post.image} alt={postTitle} className="w-full h-auto max-h-[500px] object-cover rounded-2xl mb-8 shadow-lg" />
          )}

          <div
            className={`prose dark:prose-invert max-w-none text-lg leading-relaxed ${language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}`}
            dangerouslySetInnerHTML={{ __html: postContent }}
          />
        </motion.div>
      </div>
    </>
  );
};

export default BlogDetail;