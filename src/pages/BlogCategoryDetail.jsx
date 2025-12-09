import React from 'react';
import { Helmet } from 'react-helmet';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { useSupabaseData } from '@/contexts/SupabaseContext';
import { ArrowLeft, Calendar, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import HorizontalLoader from '@/components/HorizontalLoader';
import { getTranslation } from '@/lib/translations';

const BlogCategoryDetail = () => {
  const { id } = useParams();
  const { language } = useLanguage();
  const { blog_categories, loading } = useSupabaseData();

  const category = blog_categories.find(c => c.id.toString() === id);

  if (loading) {
    return <HorizontalLoader />;
  }

  if (!category) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-slate-950">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-4">Category Not Found</h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">Sorry, we couldn't find the blog category you're looking for.</p>
          <Link to="/blog">
            <Button className="bg-green-600 hover:bg-green-700">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Blog
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const name = getTranslation(category.name, language);
  const description = getTranslation(category.description, language);

  return (
    <>
      <Helmet>
        <title>{name} - Infolanka.lk</title>
        <meta name="description" content={description.substring(0, 160)} />
      </Helmet>

      <div className="min-h-screen bg-white dark:bg-slate-950 text-gray-800 dark:text-gray-200">
        <div className="relative h-[50vh]">
          <img
            src={category.image_url}
            alt={name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <div className="container mx-auto">
              <Link to="/">
                <Button variant="ghost" className="text-white hover:text-green-400 mb-4 bg-black/20 hover:bg-black/40">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  {language === 'en' ? 'Back to Home' : language === 'si' ? 'මුල් පිටුවට යන්න' : 'முகப்புக்குத் திரும்பு'}
                </Button>
              </Link>
              <h1 className={`text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg ${language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}`}>
                {name}
              </h1>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto"
          >
            <div 
              className={`prose dark:prose-invert lg:prose-xl max-w-none prose-headings:font-bold prose-headings:text-gray-900 dark:prose-headings:text-gray-100 prose-p:text-gray-700 dark:prose-p:text-gray-300 prose-a:text-green-600 dark:prose-a:text-green-400 hover:prose-a:text-green-500 ${language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}`}
              dangerouslySetInnerHTML={{ __html: description }}
            />
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default BlogCategoryDetail;