import React, { useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet';
import { motion, useInView, useSpring, useTransform } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { BookOpen, MapPin, Flag, Zap, Users, Building, Globe, Mail, Phone, Clock } from 'lucide-react';

const AnimatedNumber = ({ value, text }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const spring = useSpring(0, { duration: 2000, damping: 50, stiffness: 100 });
  const displayValue = useTransform(spring, (v) => Math.floor(v).toLocaleString());

  useEffect(() => {
    if (isInView) {
      spring.set(value);
    }
  }, [isInView, value, spring]);

  return (
    <div ref={ref} className="text-center">
      <div className="flex items-center justify-center">
        <motion.h3 className="text-4xl md:text-6xl font-bold text-white">
          {displayValue}
        </motion.h3>
        <span className="text-4xl md:text-6xl font-bold text-white">+</span>
      </div>
      <p className="mt-2 text-md md:text-lg text-green-200">{text}</p>
    </div>
  );
};


const AboutUs = () => {
  const { language, getTranslation } = useLanguage();

  const content = {
    en: {
      title: 'About Infolanka.lk',
      subtitle: 'Weaving the Story of Sri Lanka, For the World.',
      intro: 'Infolanka.lk was born from a passion to showcase Sri Lanka\'s vibrant soul. We began by sharing its stunning natural beauty and deep-rooted history, and as our global audience grew, we evolved. Today, we are a powerful platform dedicated to uplifting Sri Lanka\'s small and medium-sized businesses, connecting them with the world.',
      mission: 'Our Mission',
      missionText: 'To champion Sri Lanka\'s unique biodiversity and rich heritage, fostering global appreciation and driving sustainable tourism for the nation\'s prosperity.',
      history: 'Our History',
      historyText: 'With a legacy stretching back millennia, Sri Lanka\'s history is a treasure trove of innovation in engineering, medicine, and governance.',
      services: 'Our Services',
      servicesText: 'We offer cutting-edge, affordable advertising that empowers local businesses to reach a global audience ethically and effectively.',
      locationTitle: 'Connect With Us',
      journeyTitle: "Our Journey",
      journey: [
        { year: "2018", title: "The Spark", text: "Infolanka.lk is launched with a dream to share Sri Lanka's stories with the world." },
        { year: "2020", title: "Growth & Evolution", text: "Responding to popular demand, we expanded our focus to support local businesses." },
        { year: "2023", title: "Digital Bridge", text: "Became a key platform for SME promotion, leveraging top search rankings." },
        { year: "Today", title: "Continuing the Mission", text: "Empowering tourism and local economies through our dedicated platform." }
      ],
      impactTitle: "Our Impact",
      impactStats: [
        { value: 500, text: "Businesses Empowered", icon: Building },
        { value: 50, text: "Countries Reached", icon: Globe },
        { value: 10000, text: "Community Members", icon: Users },
      ],
      officeHours: "Office Hours",
      officeHoursTime: "Mon - Fri: 9:00 AM - 5:00 PM",
    },
    si: {
      title: 'Infolanka.lk ගැන',
      subtitle: 'ශ්‍රී ලංකාවේ කතාව, ලොවටම.',
      intro: 'Infolanka.lk වෙබ් අඩවිය ආරම්භ වූයේ ශ්‍රී ලංකාවේ විචිත්‍රවත් ආත්මය ප්‍රදර්ශනය කිරීමේ දැඩි ආශාවෙනි. එහි විස්මයජනක ස්වභාවික සෞන්දර්යය සහ ගැඹුරට මුල් බැසගත් ඉතිහාසය බෙදාගැනීමෙන් අපි ආරම්භ කළ අතර, අපගේ ගෝලීය ප්‍රේක්ෂකයින් වර්ධනය වීමත් සමඟ අපි විකාශනය විය. අද, අපි ශ්‍රී ලංකාවේ කුඩා හා මධ්‍ය පරිමාණ ව්‍යාපාර නඟා සිටුවීම සඳහා කැපවී සිටින, ඔවුන් ලෝකය හා සම්බන්ධ කරන බලවත් වේදිකාවකි.',
      mission: 'අපගේ මෙහෙවර',
      missionText: 'ශ්‍රී ලංකාවේ අද්විතීය ජෛව විවිධත්වය සහ පොහොසත් උරුමය ආරක්ෂා කරමින්, ගෝලීය මතය වර්ධනය කිරීම සහ ජාතියේ සමෘද්ධිය සඳහා තිරසාර සංචාරක ව්‍යාපාරයක් ඇති කිරීම.',
      history: 'අපගේ ඉතිහාසය',
      historyText: 'ශ්‍රී ලංකාවේ ඉතිහාසය, ඉංජිනේරු විද්‍යාව, වෛද්‍ය විද්‍යාව සහ පාලනය පිළිබඳ නව්‍යකරණයේ නිධානයකි.',
      services: 'අපගේ සේවා',
      servicesText: 'දේශීය ව්‍යාපාරවලට සදාචාරාත්මකව සහ ඵලදායී ලෙස ගෝලීය ප්‍රේක්ෂක පිරිසක් වෙත ළඟා වීමට බලය ලබා දෙන නවීන, දැරිය හැකි ප්‍රචාරණයක් අපි පිරිනමන්නෙමු.',
      locationTitle: 'අප හා සම්බන්ධ වන්න',
      journeyTitle: "අපගේ ගමන් මග",
      journey: [
        { year: "2018", title: "ආරම්භය", text: "ලොවට ශ්‍රී ලංකාවේ කතා බෙදාගැනීමේ සිහිනයෙන් Infolanka.lk දියත් විය." },
        { year: "2020", title: "වර්ධනය", text: "ජනප්‍රිය ඉල්ලීමට ප්‍රතිචාර වශයෙන්, දේශීය ව්‍යාපාරවලට සහාය වීමට අපි අපගේ අවධානය යොමු කළෙමු." },
        { year: "2023", title: "ඩිජිටල් පාලම", text: "ඉහළ සෙවුම් ශ්‍රේණිගත කිරීම් උපයෝගී කරගනිමින් SME ප්‍රවර්ධනය සඳහා ප්‍රධාන වේදිකාවක් බවට පත් විය." },
        { year: "අද", title: "මෙහෙවර ඉදිරියට", text: "අපගේ කැපවූ වේදිකාව හරහා සංචාරක හා දේශීය ආර්ථිකයන් බලගැන්වීම." }
      ],
      impactTitle: "අපගේ බලපෑම",
      impactStats: [
        { value: 500, text: "බලගැන්වූ ව්‍යාපාර", icon: Building },
        { value: 50, text: "රටවල් කරා ළඟා විය", icon: Globe },
        { value: 10000, text: "ප්‍රජා සාමාජිකයින්", icon: Users },
      ],
      officeHours: "කාර්යාල වේලාවන්",
      officeHoursTime: "සඳු - සිකු: පෙ.ව. 9:00 - ප.ව. 5:00",
    },
    ta: {
      title: 'Infolanka.lk பற்றி',
      subtitle: 'இலங்கையின் கதையை உலகிற்கு.',
      intro: 'Infolanka.lk இலங்கையின் துடிப்பான ஆன்மாவை வெளிப்படுத்தும் ஆர்வத்துடன் பிறந்தது. அதன் பிரமிக்க வைக்கும் இயற்கை அழகு மற்றும் ஆழமாக வேரூன்றிய வரலாற்றைப் பகிர்வதன் மூலம் நாங்கள் தொடங்கினோம், எங்கள் உலகளாவிய பார்வையாளர்கள் வளர்ந்தவுடன், நாங்கள் உருவானோம். இன்று, நாங்கள் இலங்கையின் சிறு மற்றும் நடுத்தர வணிகங்களை உயர்த்துவதற்கும், அவற்றை உலகத்துடன் இணைப்பதற்கும் அர்ப்பணிக்கப்பட்ட ஒரு சக்திவாய்ந்த தளமாக இருக்கிறோம்.',
      mission: 'எங்கள் நோக்கம்',
      missionText: 'இலங்கையின் தனித்துவமான பல்லுயிர் மற்றும் வளமான பாரம்பரியத்தை முன்னெடுத்து, உலகளாவிய மதிப்பீட்டை வளர்த்து, நாட்டின் செழிப்புக்காக நிலையான சுற்றுலாவை ஊக்குவித்தல்.',
      history: 'எங்கள் வரலாறு',
      historyText: 'ஆயிரக்கணக்கான ஆண்டுகளுக்கு முந்தைய பாரம்பரியத்துடன், இலங்கையின் வரலாறு பொறியியல், மருத்துவம் மற்றும் நிர்வாகத்தில் புதுமைகளின் புதையல் ஆகும்.',
      services: 'எங்கள் சேவைகள்',
      servicesText: 'உள்ளூர் வணிகங்கள் உலகளாவிய பார்வையாளர்களை நெறிமுறை ரீதியாகவும் திறம்படவும் அடைய அதிகாரம் அளிக்கும் நவீன, மலிவு விலையில் விளம்பரங்களை நாங்கள் வழங்குகிறோம்.',
      locationTitle: 'எங்களுடன் இணையுங்கள்',
      journeyTitle: "எங்கள் பயணம்",
      journey: [
        { year: "2018", title: "பொறி", text: "இலங்கையின் கதைகளை உலகத்துடன் பகிர்ந்து கொள்ளும் கனவுடன் Infolanka.lk தொடங்கப்பட்டது." },
        { year: "2020", title: "வளர்ச்சி மற்றும் பரிணாமம்", text: "பிரபலமான தேவைக்கு பதிலளித்து, உள்ளூர் வணிகங்களை ஆதரிக்க எங்கள் கவனத்தை விரிவுபடுத்தினோம்." },
        { year: "2023", title: "டிஜிட்டல் பாலம்", text: "சிறந்த தேடல் தரவரிசைகளைப் பயன்படுத்தி SME விளம்பரத்திற்கான ஒரு முக்கிய தளமாக மாறியது." },
        { year: "இன்று", title: "பணியைத் தொடர்கிறது", text: "எங்கள் அர்ப்பணிப்புள்ள தளம் மூலம் சுற்றுலா மற்றும் உள்ளூர் பொருளாதாரங்களை மேம்படுத்துதல்." }
      ],
      impactTitle: "எங்கள் தாக்கம்",
      impactStats: [
        { value: 500, text: "வலுவூட்டப்பட்ட வணிகங்கள்", icon: Building },
        { value: 50, text: "நாடுகளை அடைந்தது", icon: Globe },
        { value: 10000, text: "சமூக உறுப்பினர்கள்", icon: Users },
      ],
      officeHours: "அலுவலக நேரம்",
      officeHoursTime: "திங்கள் - வெள்ளி: காலை 9:00 - மாலை 5:00",
    },
  };

  const currentContent = content[language];
  
  const cardVariants = {
    offscreen: { y: 50, opacity: 0 },
    onscreen: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        bounce: 0.4,
        duration: 0.8
      }
    }
  };

  return (
    <>
      <Helmet>
        <title>{currentContent.title} - Infolanka.lk</title>
        <meta name="description" content={currentContent.intro} />
      </Helmet>

      <div className="bg-white dark:bg-slate-950">
        {/* Hero Section */}
        <div className="relative h-[60vh] min-h-[400px] text-white flex items-center justify-center text-center">
          <div className="absolute inset-0 bg-gradient-to-t from-green-900/60 via-black/40 to-transparent z-10"></div>
          <img className="absolute inset-0 w-full h-full object-cover" alt="Scenic view of a lush green tea plantation in Sri Lanka under a blue sky" src="https://images.unsplash.com/photo-1693585044764-e2af22c69eb8" />
          <div className="container mx-auto px-4 z-20">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className={`text-4xl md:text-6xl font-extrabold tracking-tight drop-shadow-lg ${language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}`}
            >
              {currentContent.title}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className={`mt-4 text-lg md:text-xl max-w-3xl mx-auto text-gray-200 drop-shadow-md ${language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}`}
            >
              {currentContent.subtitle}
            </motion.p>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="py-16 md:py-28 bg-gray-50 dark:bg-slate-900">
          <div className="container mx-auto px-4 max-w-5xl">
            {/* Intro Content */}
            <motion.div
              initial="offscreen"
              whileInView="onscreen"
              viewport={{ once: true, amount: 0.3 }}
              variants={cardVariants}
              className="bg-white dark:bg-slate-800/50 rounded-3xl shadow-lg shadow-green-100/50 dark:shadow-green-900/20 p-8 md:p-12 text-center border border-gray-100 dark:border-slate-800"
            >
              <p className={`text-lg md:text-xl leading-relaxed text-gray-800 dark:text-gray-200 ${language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}`}>
                {currentContent.intro}
              </p>
            </motion.div>

            {/* Core Values Section */}
            <div className="mt-20 md:mt-24 grid md:grid-cols-3 gap-8">
              {[
                { icon: Flag, title: currentContent.mission, text: currentContent.missionText },
                { icon: BookOpen, title: currentContent.history, text: currentContent.historyText },
                { icon: Zap, title: currentContent.services, text: currentContent.servicesText },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial="offscreen"
                  whileInView="onscreen"
                  viewport={{ once: true, amount: 0.5 }}
                  variants={cardVariants}
                  transition={{ delay: index * 0.15 }}
                  className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-8 flex flex-col items-center border border-gray-100 dark:border-slate-700 hover:shadow-green-200/50 dark:hover:shadow-green-800/30 hover:shadow-xl hover:-translate-y-2.5 transition-all duration-300"
                >
                  <div className="bg-gradient-to-br from-green-500 to-teal-400 text-white rounded-full p-5 mb-6 shadow-lg">
                    <item.icon className="w-8 h-8" />
                  </div>
                  <h2 className={`text-xl md:text-2xl font-bold mb-4 text-gray-900 dark:text-gray-100 ${language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}`}>
                    {item.title}
                  </h2>
                  <p className={`text-gray-600 dark:text-gray-300 leading-relaxed text-center ${language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}`}>
                    {item.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Impact Section */}
        <div className="py-16 md:py-28 bg-gradient-to-r from-green-600 to-teal-500 text-white relative">
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
            <div className="container mx-auto px-4 relative">
                <h2 className={`text-3xl md:text-5xl font-bold text-center mb-12 md:mb-16 text-white ${language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}`}>
                    {currentContent.impactTitle}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
                    {currentContent.impactStats.map((stat, index) => (
                        <AnimatedNumber key={index} value={stat.value} text={stat.text} />
                    ))}
                </div>
            </div>
        </div>

        <div className="py-16 md:py-28 bg-gray-50 dark:bg-slate-900">
          <div className="container mx-auto px-4 max-w-5xl">
            {/* Journey Timeline Section */}
            <div className="mt-12">
                <h2 className={`text-3xl md:text-5xl font-bold text-center mb-16 md:mb-20 text-gray-800 dark:text-gray-200 ${language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}`}>
                    {currentContent.journeyTitle}
                </h2>
                <div className="relative wrap overflow-hidden p-4 md:p-10 h-full">
                    {/* Desktop timeline line */}
                    <div className="absolute border-opacity-20 border-green-300 dark:border-green-700 h-full border-2 hidden md:block" style={{left: '50%'}}></div>
                    {/* Mobile timeline line */}
                    <div className="absolute border-opacity-20 border-green-300 dark:border-green-700 h-full border-2 md:hidden" style={{left: '3rem'}}></div>

                    {currentContent.journey.map((item, index) => (
                        <div key={index} className="mb-8 flex md:justify-between items-center w-full flex-row-reverse md:flex-row even:md:flex-row-reverse">
                            <div className="order-1 w-full md:w-5/12">
                                <motion.div 
                                  initial="offscreen"
                                  whileInView="onscreen"
                                  viewport={{ once: true, amount: 0.5 }}
                                  variants={cardVariants}
                                  className="ml-10 md:ml-0 order-1 bg-white dark:bg-slate-800 rounded-2xl shadow-xl px-6 py-4 border border-gray-100 dark:border-slate-700"
                                >
                                    <h3 className={`mb-3 font-bold text-gray-800 dark:text-gray-100 text-lg md:text-xl ${language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}`}>{item.title}</h3>
                                    <p className={`text-sm leading-snug tracking-wide text-gray-600 dark:text-gray-300 ${language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}`}>{item.text}</p>
                                </motion.div>
                            </div>
                            
                            <motion.div 
                              initial={{ scale: 0 }}
                              whileInView={{ scale: 1 }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.5, type: 'spring' }}
                              className="z-20 flex items-center order-1 bg-gradient-to-br from-green-500 to-teal-400 shadow-xl w-16 h-16 md:w-24 md:h-24 rounded-full absolute md:relative left-6 md:left-0"
                            >
                                <h1 className="mx-auto font-bold text-lg md:text-xl text-white">{item.year}</h1>
                            </motion.div>
                            
                            <div className="order-1 md:w-5/12"></div>
                        </div>
                    ))}
                </div>
            </div>
            </div>
        </div>
        
        {/* Location Section */}
        <div className="py-16 md:py-28 bg-white dark:bg-slate-950">
            <div className="container mx-auto px-4">
                 <h2 className={`text-3xl md:text-5xl font-bold text-center mb-12 text-gray-800 dark:text-gray-200 ${language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}`}>
                    {currentContent.locationTitle}
                </h2>
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                      initial="offscreen"
                      whileInView="onscreen"
                      viewport={{ once: true, amount: 0.3 }}
                      variants={cardVariants}
                      className="map-container aspect-w-16 aspect-h-9 lg:aspect-h-12 rounded-2xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800"
                    >
                        <iframe
                          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3968.013693132379!2d80.2318060747481!3d6.03305599395191!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae173d973518331%3A0x373a98e547f8215!2sHirimbura%20Rd%2C%20Galle!5e0!3m2!1sen!2slk!4v1678886543210!5m2!1sen!2slk"
                          width="100%"
                          height="100%"
                          style={{ border: 0 }}
                          allowFullScreen=""
                          loading="lazy"
                          referrerPolicy="no-referrer-when-downgrade"
                          title="Google Map of Infolanka.lk location"
                        ></iframe>
                    </motion.div>
                    <motion.div
                       initial={{ opacity: 0, x: 50 }}
                       whileInView={{ opacity: 1, x: 0 }}
                       viewport={{ once: true }}
                       transition={{ duration: 0.6 }}
                    >
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="mt-1 bg-green-100 dark:bg-green-900/50 text-green-600 dark:text-green-400 p-3 rounded-full">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg text-gray-900 dark:text-gray-100">{getTranslation('footer.addressTitle')}</h3>
                                    <p className="text-gray-600 dark:text-gray-300">{getTranslation('footer.address')}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="mt-1 bg-green-100 dark:bg-green-900/50 text-green-600 dark:text-green-400 p-3 rounded-full">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg text-gray-900 dark:text-gray-100">{getTranslation('footer.emailTitle')}</h3>
                                    <a href={`mailto:${getTranslation('footer.email')}`} className="text-gray-600 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 transition-colors">{getTranslation('footer.email')}</a>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="mt-1 bg-green-100 dark:bg-green-900/50 text-green-600 dark:text-green-400 p-3 rounded-full">
                                    <Phone className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg text-gray-900 dark:text-gray-100">{getTranslation('footer.phoneTitle')}</h3>
                                    <a href="tel:+94703636539" className="text-gray-600 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 transition-colors">070 36 36 539</a>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="mt-1 bg-green-100 dark:bg-green-900/50 text-green-600 dark:text-green-400 p-3 rounded-full">
                                    <Clock className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg text-gray-900 dark:text-gray-100">{currentContent.officeHours}</h3>
                                    <p className="text-gray-600 dark:text-gray-300">{currentContent.officeHoursTime}</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>

      </div>
    </>
  );
};

export default AboutUs;