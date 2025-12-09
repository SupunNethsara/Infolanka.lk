import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
import { supabase } from '@/lib/customSupabaseClient';

const ContactUs = () => {
  const { language } = useLanguage();
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase
      .from('contact_submissions')
      .insert([formData]);

    if (error) {
      toast({
        variant: 'destructive',
        title: "Submission Failed",
        description: "There was an error sending your message. Please try again.",
      });
    } else {
      toast({
        title: "Message Sent!",
        description: "Thank you for contacting us. We'll get back to you soon.",
      });
      setIsSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    }
    setLoading(false);
  };

  const pageTitle = { en: 'Contact Us', si: 'අප අමතන්න', ta: 'தொடர்பு கொள்ள' };

  return (
    <>
      <Helmet>
        <title>{pageTitle[language]} - Infolanka.lk</title>
        <meta name="description" content="Get in touch with Infolanka.lk" />
      </Helmet>

      <div className="min-h-screen bg-gray-50 dark:bg-slate-900 py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`text-4xl md:text-5xl font-bold text-center mb-4 text-green-600 dark:text-green-400 ${language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}`}
          >
            {pageTitle[language]}
          </motion.h1>
          <p className="text-center text-gray-500 dark:text-gray-400 mb-12 md:mb-16 max-w-2xl mx-auto">
            {language === 'en' ? 'Have a question or want to work with us? Drop us a line!' : language === 'si' ? 'ප්‍රශ්නයක් තිබේද නැතහොත් අප සමඟ වැඩ කිරීමට අවශ්‍යද? අපට පණිවිඩයක් එවන්න!' : 'கேள்வி உள்ளதா அல்லது எங்களுடன் பணியாற்ற விரும்புகிறீர்களா? எங்களுக்கு ஒரு செய்தியை அனுப்புங்கள்!'}
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-2 bg-white dark:bg-slate-800/50 rounded-2xl shadow-lg p-8 space-y-8 border border-gray-100 dark:border-slate-800"
            >
              <h2 className={`text-2xl font-bold text-gray-800 dark:text-gray-100 ${language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}`}>
                {language === 'en' ? 'Contact Information' : language === 'si' ? 'සම්බන්ධතා තොරතුරු' : 'தொடர்பு தகவல்'}
              </h2>
              {[
                { icon: MapPin, title: {en: 'Address', si: 'ලිපිනය', ta: 'முகவரி'}, lines: ['Nano Technologies, No. 43B / 1,', 'Hirimbura Road, Galle, Sri Lanka'] },
                { icon: Phone, title: {en: 'Phone', si: 'දුරකථනය', ta: 'தொலைபேசி'}, lines: [ '070 36 36 539'] },
                { icon: Mail, title: {en: 'Email', si: 'විද්‍යුත් තැපෑල', ta: 'மின்னஞ்சல்'}, lines: ['info@infolanka.lk'] },
              ].map((item, index) => (
                <div key={index} className="flex items-start">
                  <div className="bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full p-3 mr-4">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-semibold text-lg text-gray-700 dark:text-gray-200">{item.title[language]}</p>
                    {item.lines.map((line, i) => <p key={i} className="text-gray-600 dark:text-gray-400">{line}</p>)}
                  </div>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="lg:col-span-3 bg-white dark:bg-slate-800/50 rounded-2xl shadow-lg p-8 border border-gray-100 dark:border-slate-800"
            >
              {isSubmitted ? (
                <div className="text-center flex flex-col items-center justify-center h-full">
                  <motion.div initial={{scale: 0}} animate={{scale: 1}} transition={{type: 'spring', delay: 0.2}}>
                    <CheckCircle className="w-24 h-24 text-green-500 mx-auto mb-6" />
                  </motion.div>
                  <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-4">Thank You!</h2>
                  <p className="text-gray-600 dark:text-gray-300 text-lg mb-8">Your message has been sent successfully.</p>
                  <Button onClick={() => setIsSubmitted(false)}>Send Another Message</Button>
                </div>
              ) : (
                <>
                  <h2 className={`text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100 ${language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}`}>
                    {language === 'en' ? 'Send a Message' : language === 'si' ? 'පණිවිඩයක් යවන්න' : 'செய்தி அனுப்பவும்'}
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <Label htmlFor="name" className="text-gray-700 dark:text-gray-300">{language === 'en' ? 'Name' : language === 'si' ? 'නම' : 'பெயர்'}</Label>
                      <Input id="name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required className="h-12 mt-1 bg-gray-50 dark:bg-slate-700 border-gray-300 dark:border-slate-600" />
                    </div>
                    <div>
                      <Label htmlFor="email" className="text-gray-700 dark:text-gray-300">{language === 'en' ? 'Email' : language === 'si' ? 'විද්‍යුත් තැපෑල' : 'மின்னஞ்சல்'}</Label>
                      <Input id="email" type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required className="h-12 mt-1 bg-gray-50 dark:bg-slate-700 border-gray-300 dark:border-slate-600" />
                    </div>
                    <div>
                      <Label htmlFor="message" className="text-gray-700 dark:text-gray-300">{language === 'en' ? 'Message' : language === 'si' ? 'පණිවිඩය' : 'செய்தி'}</Label>
                      <textarea id="message" rows={5} className="w-full mt-1 px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 bg-gray-50 dark:bg-slate-700" value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} required />
                    </div>
                    <Button type="submit" size="lg" className="w-full bg-green-600 hover:bg-green-700" disabled={loading}>
                      {loading ? 'Sending...' : <><Send className="w-5 h-5 mr-2" />
                      {language === 'en' ? 'Send Message' : language === 'si' ? 'පණිවිඩය යවන්න' : 'செய்தி அனுப்பவும்'}</>}
                    </Button>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactUs;