import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useSupabaseData } from '@/contexts/SupabaseContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { getTranslation } from '@/lib/translations';
import { Button } from '@/components/ui/button';
import { ArrowRight, Calendar, User } from 'lucide-react';
import PageBannerCarousel from '@/components/PageBannerCarousel';
import HorizontalLoader from '@/components/HorizontalLoader';

const Blog = () => {
  const { blog_posts, blog_categories, banners, translations, loading } = useSupabaseData();
  const { language } = useLanguage();
  const location = useLocation();

  const filteredPosts = location.state?.category
    ? (blog_posts || []).filter(post => post.category_id === location.state.category.id)
    : (blog_posts || []);

  const pageBanners = (banners || []).filter(b => b.page_target === 'blog');

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(language, options);
  };

  const stripHtml = (html) => {
    if(!html) return '';
    const doc = new DOMParser().parseFromString(html, 'text/html');
    return doc.body.textContent || "";
  }

  if (loading) {
    return <HorizontalLoader />;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Helmet>
        <title>{getTranslation('blog_page_title', language, translations)} - Infolanka</title>
        <meta name="description" content={getTranslation('blog_page_description', language, translations)} />
      </Helmet>

      {pageBanners && pageBanners.length > 0 && <PageBannerCarousel banners={pageBanners} />}

      <div className="container mx-auto px-4 py-12 md:py-20">
        <div className="text-center mb-12">
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4"
          >
            {location.state?.category
              ? getTranslation(location.state.category.name, language)
              : getTranslation('our_blog_title', language, translations)}
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto"
          >
            {getTranslation('blog_page_subtitle', language, translations)}
          </motion.p>
        </div>

        {filteredPosts && filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, index) => {
              const contentText = stripHtml(getTranslation(post.content, language));
              const truncatedContent = contentText.length > 150 
                ? contentText.substring(0, 150) + '...' 
                : contentText;

              return (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white dark:bg-slate-800 rounded-xl shadow-lg overflow-hidden group transform hover:-translate-y-2 transition-transform duration-300"
                >
                  <Link to={`/blog/${post.id}`} className="block">
                    <div className="relative h-56">
                      <img class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" alt={getTranslation(post.title, language)} src="https://images.unsplash.com/photo-1639596517446-ac8a340a85dd" />
                      <div className="absolute inset-0 bg-black bg-opacity-30"></div>
                      <div className="absolute top-4 left-4">
                        {post.category_id && (
                          <span className="bg-green-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                            {getTranslation(blog_categories.find(c => c.id === post.category_id)?.name, language)}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2 h-14 overflow-hidden">
                        {getTranslation(post.title, language)}
                      </h3>
                      <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-4 space-x-4">
                        <div className="flex items-center">
                          <User className="h-4 w-4 mr-2" />
                          <span>{getTranslation(post.author, language)}</span>
                        </div>
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 mr-2" />
                          <span>{formatDate(post.date)}</span>
                        </div>
                      </div>
                      <p
                        className="text-gray-600 dark:text-gray-300 text-sm h-20 overflow-hidden leading-relaxed"
                      >
                        {truncatedContent}
                      </p>
                      <div className="mt-4 flex justify-end">
                         <Button variant="link" className="text-green-600 group-hover:text-green-700 dark:text-green-400 dark:group-hover:text-green-300">
                          {getTranslation('read_more', language, translations)}
                          <ArrowRight className="h-4 w-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                        </Button>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-xl text-gray-500 dark:text-gray-400">
              {getTranslation('no_blog_posts_found', language, translations)}
            </p>
            <Link to="/blog">
              <Button className="mt-6 bg-green-600 hover:bg-green-700">
                {getTranslation('back_to_all_posts', language, translations)}
              </Button>
            </Link>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Blog;