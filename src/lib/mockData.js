
export const getMockDestinations = () => {
  const stored = localStorage.getItem('destinations');
  if (stored) {
    return JSON.parse(stored);
  }
  
  const defaultDestinations = [
    {
      id: '1',
      name: { en: 'Sigiriya', si: 'සීගිරිය', ta: 'சிகிரியா' },
      location: { en: 'Central Province', si: 'මධ්‍යම පළාත', ta: 'மத்திய மாகாணம்' },
      description: {
        en: 'Ancient rock fortress and palace ruins surrounded by gardens, pools and fountains.',
        si: 'උද්‍යාන, තටාක සහ දිය ඇලි වලින් වට වූ පුරාණ ගල් බලකොටුව සහ මාළිගා නටබුන්.',
        ta: 'தோட்டங்கள், குளங்கள் மற்றும் நீரூற்றுகளால் சூழப்பட்ட பண்டைய பாறை கோட்டை மற்றும் அரண்மனை இடிபாடுகள்.'
      },
      bannerImage: 'https://images.unsplash.com/photo-1588442542511-e846a5d0b9b2?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      image: 'https://images.unsplash.com/photo-1588442542511-e846a5d0b9b2?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      galleryImages: [
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
        'https://images.unsplash.com/photo-1588442542511-e846a5d0b9b2?w=800',
        'https://images.unsplash.com/photo-1604486042419-b0d6c1e6e3b4?w=800'
      ]
    },
    {
      id: '2',
      name: { en: 'Galle Fort', si: 'ගාල්ල කොටුව', ta: 'காலி கோட்டை' },
      location: { en: 'Southern Province', si: 'දකුණු පළාත', ta: 'தென் மாகாணம்' },
      description: {
        en: 'Historic fortified city built by Portuguese and later fortified by the Dutch.',
        si: 'පෘතුගීසීන් විසින් ඉදිකරන ලද සහ පසුව ලන්දේසීන් විසින් ශක්තිමත් කරන ලද ඓතිහාසික බලකොටු නගරය.',
        ta: 'போர்த்துகீசியர்களால் கட்டப்பட்ட மற்றும் பின்னர் டச்சுக்காரர்களால் பலப்படுத்தப்பட்ட வரலாற்று கோட்டை நகரம்.'
      },
      bannerImage: 'https://images.unsplash.com/photo-1608193139652-fd3f4c6c1e7d?w=1200',
      image: 'https://images.unsplash.com/photo-1608193139652-fd3f4c6c1e7d?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      galleryImages: [
        'https://images.unsplash.com/photo-1608193139652-fd3f4c6c1e7d?w=800',
        'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=800'
      ]
    },
    {
      id: '3',
      name: { en: 'Ella', si: 'ඇල්ල', ta: 'எல்லா' },
      location: { en: 'Uva Province', si: 'ඌව පළාත', ta: 'ஊவா மாகாணம்' },
      description: {
        en: 'Scenic hill country town known for tea plantations, waterfalls and hiking trails.',
        si: 'තේ වතු, දිය ඇලි සහ කඳු නැගීමේ මාර්ග සඳහා ප්‍රසිද්ධ දර්ශනීය කඳුකර නගරය.',
        ta: 'தேயிலை தோட்டங்கள், நீர்வீழ்ச்சிகள் மற்றும் மலையேற்ற பாதைகளுக்கு பெயர் பெற்ற அழகிய மலை நாட்டு நகரம்.'
      },
      bannerImage: 'https://images.unsplash.com/photo-1596701062351-8c2c14d8c6b3?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      image: 'https://images.unsplash.com/photo-1596701062351-8c2c14d8c6b3?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      galleryImages: [
        'https://images.unsplash.com/photo-1608193139652-fd3f4c6c1e7d?w=800'
      ]
    },
     {
      id: '4',
      name: { en: 'Yala National Park', si: 'යාල ජාතික වනෝද්‍යානය', ta: 'யால தேசிய பூங்கா' },
      location: { en: 'Southern & Uva Province', si: 'දකුණු සහ ඌව පළාත', ta: 'தென் மற்றும் ஊவா மாகாணம்' },
      description: {
        en: 'Famous for its variety of wild animals. It is important for the conservation of Sri Lankan elephants and aquatic birds.',
        si: 'විවිධ වන සතුන් සඳහා ප්‍රසිද්ධය. ශ්‍රී ලංකා අලි සහ ජලජ පක්ෂීන් සංරක්ෂණය සඳහා එය වැදගත් වේ.',
        ta: 'அதன் பல்வேறு வகையான வன விலங்குகளுக்கு பிரபலமானது. இது இலங்கை யானைகள் மற்றும் நீர்வாழ் பறவைகளின் பாதுகாப்பிற்கு முக்கியமானது.'
      },
      bannerImage: 'https://images.unsplash.com/photo-1575382589920-a35a70636257?w=1200',
      image: 'https://images.unsplash.com/photo-1575382589920-a35a70636257?q=80&w=1939&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      galleryImages: [
        'https://images.unsplash.com/photo-1575382589920-a35a70636257?w=800'
      ]
    }
  ];
  
  localStorage.setItem('destinations', JSON.stringify(defaultDestinations));
  return defaultDestinations;
};

export const getMockServices = () => {
  const stored = localStorage.getItem('services');
  if (stored) {
    return JSON.parse(stored);
  }
  
  const defaultServices = [
    {
      id: '1',
      category: { en: 'Accommodations', si: 'නවාතැන්', ta: 'தங்குமிடங்கள்' },
      subcategory: { en: 'Hotels', si: 'හෝටල්', ta: 'ஹோட்டல்கள்' },
      name: { en: 'Luxury Beach Resort', si: 'සුඛෝපභෝගී වෙරළ නිවාඩු නිකේතනය', ta: 'ஆடம்பர கடற்கரை ரிசார்ட்' },
      location: { en: 'Colombo', si: 'කොළඹ', ta: 'கொழும்பு' },
      description: {
        en: 'Premium beachfront accommodation with world-class amenities.',
        si: 'ලෝක මට්ටමේ පහසුකම් සහිත වාරික වෙරළ නවාතැන.',
        ta: 'உலகத் தரம் வாய்ந்த வசதிகளுடன் கூடிய பிரீமியம் கடற்கரை தங்குமிடம்.'
      },
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400',
      phone: '+94112345678',
      whatsapp: '+94771234567',
      socials: {
        facebook: 'https://facebook.com',
        instagram: 'https://instagram.com',
        twitter: 'https://twitter.com'
      }
    },
    {
      id: '2',
      category: { en: 'Wedding Needs', si: 'මංගල අවශ්‍යතා', ta: 'திருமண தேவைகள்' },
      subcategory: { en: 'Bridal Dresses', si: 'මංගල ඇඳුම්', ta: 'மணமகள் ஆடைகள்' },
      name: { en: 'Elite Bridal Studio', si: 'එලයිට් මංගල චිත්‍රාගාරය', ta: 'எலைட் மணமகள் ஸ்டுடியோ' },
      location: { en: 'Galle', si: 'ගාල්ල', ta: 'காலி' },
      description: {
        en: 'Exquisite bridal wear and accessories for your special day.',
        si: 'ඔබේ විශේෂ දිනය සඳහා විශිෂ්ට මංගල ඇඳුම් සහ උපාංග.',
        ta: 'உங்கள் சிறப்பு நாளுக்கான அழகான மணமகள் உடைகள் மற்றும் பாகங்கள்.'
      },
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400',
      phone: '+94912345678',
      whatsapp: '+94711234567',
      socials: {
        facebook: 'https://facebook.com',
        instagram: 'https://instagram.com',
        twitter: null
      }
    },
    {
      id: '3',
      category: { en: 'Rent A Car', si: 'කාර් කුලියට', ta: 'கார் வாடகை' },
      subcategory: { en: 'Luxury Vehicles', si: 'සුඛෝපභෝගී වාහන', ta: 'ஆடம்பர வாகனங்கள்' },
      name: { en: 'Premium Car Rentals', si: 'වාරික කාර් කුලියට', ta: 'பிரீமியம் கார் வாடகை' },
      location: { en: 'Kandy', si: 'මහනුවර', ta: 'கண்டி' },
      description: {
        en: 'Luxury and economy vehicles for all your travel needs.',
        si: 'ඔබේ සියලු සංචාරක අවශ්‍යතා සඳහා සුඛෝපභෝගී සහ ආර්ථික වාහන.',
        ta: 'உங்கள் அனைத்து பயண தேவைகளுக்கும் ஆடம்பர மற்றும் பொருளாதார வாகனங்கள்.'
      },
      image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400',
      phone: '+94812345678',
      whatsapp: '+94761234567',
      socials: {
        facebook: 'https://facebook.com',
        instagram: null,
        twitter: null
      }
    },
    {
      id: '4',
      category: { en: 'Gems & Jewellery', si: 'මැණික් සහ ස්වර්ණාභරණ', ta: 'ரத்தினங்கள் & நகைகள்' },
      subcategory: { en: 'Sapphires', si: 'නිල් මැණික්', ta: 'நீலக்கற்கள்' },
      name: { en: 'Ceylon Sapphire House', si: 'සිලෝන් සැෆායර් හවුස්', ta: 'சிலோன் சபையர் ஹவுஸ்' },
      location: { en: 'Ratnapura', si: 'රත්නපුර', ta: 'இரத்தினபுரி' },
      description: {
        en: 'Authentic Sri Lankan gems and finely crafted jewellery.',
        si: 'අව්‍යාජ ශ්‍රී ලාංකේය මැණික් සහ සිහින්ව නිර්මාණය කරන ලද ස්වර්ණාභරණ.',
        ta: 'உண்மையான இலங்கை ரத்தினங்கள் மற்றும் நேர்த்தியாக வடிவமைக்கப்பட்ட நகைகள்.'
      },
      image: 'https://images.unsplash.com/photo-1610495576200-513479634415?w=400',
      phone: '+94452345678',
      whatsapp: '+94721234567',
      socials: {
        facebook: 'https://facebook.com',
        instagram: 'https://instagram.com',
        twitter: 'https://twitter.com'
      }
    },
    {
      id: '5',
      category: { en: 'Accommodations', si: 'නවාතැන්', ta: 'தங்குமிடங்கள்' },
      subcategory: { en: 'Guesthouses', si: 'ආගන්තුක නිවාස', ta: 'விருந்தினர் இல்லங்கள்' },
      name: { en: 'Riverside Retreat', si: 'ගංබඩ විවේකාගාරය', ta: 'ஆற்றங்கரை ஓய்வு இல்லம்' },
      location: { en: 'Kandy', si: 'මහනුවර', ta: 'கண்டி' },
      description: {
        en: 'Peaceful guesthouse by the Mahaweli River, perfect for nature lovers.',
        si: 'මහවැලි ගඟ අසල සාමකාමී අමුත්තන්ගේ නිවස, ස්වභාවධර්මයට ආදරය කරන්නන්ට සුදුසුයි.',
        ta: 'மகாவலி ஆற்றங்கரையில் அமைதியான விருந்தினர் இல்லம், இயற்கையை விரும்புவோருக்கு ஏற்றது.'
      },
      image: 'https://images.unsplash.com/photo-1542314831-068cd1dbf267?w=400',
      phone: '+94814567890',
      whatsapp: '+94774567890',
      socials: {
        facebook: 'https://facebook.com/riversideretreat',
        instagram: 'https://instagram.com/riversideretreat',
        twitter: null
      }
    },
    {
      id: '6',
      category: { en: 'Restaurants & Cafes', si: 'අවන්හල් සහ කැෆේ', ta: 'உணவகங்கள் & கஃபேக்கள்' },
      subcategory: { en: 'Fine Dining', si: 'සුවිශේෂී භෝජන', ta: 'உயர் வகுப்பு உணவு' },
      name: { en: 'The Spice Route', si: 'කුළුබඩු මාර්ගය', ta: 'மசாலாப் பாதை' },
      location: { en: 'Galle', si: 'ගාල්ල', ta: 'காலி' },
      description: {
        en: 'Experience authentic Sri Lankan cuisine with a modern twist in a luxurious setting.',
        si: 'සුඛෝපභෝගී පරිසරයක නවීන ස්පර්ශයක් සහිත අව්‍යාජ ශ්‍රී ලාංකේය ආහාර අත්විඳින්න.',
        ta: 'ஒரு ஆடம்பரமான அமைப்பில் நவீன தொடுதலுடன் உண்மையான இலங்கை உணவுகளை அனுபவிக்கவும்.'
      },
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400',
      phone: '+94912233445',
      whatsapp: '+94712233445',
      socials: {
        facebook: 'https://facebook.com/thespiceroute',
        instagram: 'https://instagram.com/thespiceroute',
        twitter: null
      }
    },
    {
      id: '7',
      category: { en: 'Wedding Needs', si: 'මංගල අවශ්‍යතා', ta: 'திருமண தேவைகள்' },
      subcategory: { en: 'Wedding Planners', si: 'විවාහ සැලසුම්කරුවන්', ta: 'திருமண திட்டமிடுபவர்கள்' },
      name: { en: 'Dream Day Events', si: 'සිහින දින සිදුවීම්', ta: 'கனவு நாள் நிகழ்வுகள்' },
      location: { en: 'Colombo', si: 'කොළඹ', ta: 'கொழும்பு' },
      description: {
        en: 'Professional wedding planning services to make your special day unforgettable.',
        si: 'ඔබගේ විශේෂ දිනය අමතක නොවන එකක් බවට පත් කිරීමට වෘත්තීය මංගල සැලසුම් සේවා.',
        ta: 'உங்கள் சிறப்பு நாளை மறக்க முடியாததாக மாற்ற தொழில்முறை திருமண திட்டமிடல் சேவைகள்.'
      },
      image: 'https://images.unsplash.com/photo-1596701062351-8c2c14d8c6b3?w=400',
      phone: '+94115566778',
      whatsapp: '+94775566778',
      socials: {
        facebook: 'https://facebook.com/dreamdayevents',
        instagram: 'https://instagram.com/dreamdayevents',
        twitter: 'https://twitter.com/dreamdayevents'
      }
    },
    {
      id: '8',
      category: { en: 'Home, Kitchen & Pantry', si: 'නිවස, කුස්සිය සහ පැන්ට්‍රි', ta: 'வீடு, சமையலறை & பேன்ட்ரி' },
      subcategory: { en: 'Kitchenware', si: 'මුළුතැන්ගෙයි උපකරණ', ta: 'சமையலறை உபகரணங்கள்' },
      name: { en: 'Modern Kitchen Solutions', si: 'නූතන මුළුතැන්ගෙයි විසඳුම්', ta: 'நவீன சமையலறை தீர்வுகள்' },
      location: { en: 'Kandy', si: 'මහනුවර', ta: 'கண்டி' },
      description: {
        en: 'High-quality and innovative kitchen products for every home chef.',
        si: 'සෑම ගෘහ සූපවේදියෙකුටම උසස් තත්ත්වයේ සහ නව්‍ය මුළුතැන්ගෙයි නිෂ්පාදන.',
        ta: 'ஒவ்வொரு வீட்டு சமையல்காரருக்கும் உயர்தர மற்றும் புதுமையான சமையலறை தயாரிப்புகள்.'
      },
      image: 'https://images.unsplash.com/photo-1600585152227-2c134117769a?w=400',
      phone: '+94813344556',
      whatsapp: '+94763344556',
      socials: {
        facebook: 'https://facebook.com/modernkitchen',
        instagram: 'https://instagram.com/modernkitchen',
        twitter: null
      }
    },
    {
      id: '9',
      category: { en: 'Rent A Car', si: 'කාර් කුලියට', ta: 'கார் வாடகை' },
      subcategory: { en: 'Economy Vehicles', si: 'ආර්ථික වාහන', ta: 'பொருளாதார வாகனங்கள்' },
      name: { en: 'Budget Rent-A-Car Galle', si: 'බජට් රෙන්ට්-අ-කාර් ගාල්ල', ta: 'பட்ஜெட் கார் வாடகை காலி' },
      location: { en: 'Galle', si: 'ගාල්ල', ta: 'காலி' },
      description: {
        en: 'Affordable and reliable car rental services in Galle.',
        si: 'ගාල්ලේ දැරිය හැකි සහ විශ්වාසනීය මෝටර් රථ කුලියට දීමේ සේවා.',
        ta: 'காலியில் மலிவு மற்றும் நம்பகமான கார் வாடகை சேவைகள்.'
      },
      image: 'https://images.unsplash.com/photo-1493238965870-cd2210817e17?w=400',
      phone: '+94916677889',
      whatsapp: '+94716677889',
      socials: {
        facebook: 'https://facebook.com/budgetrentacar',
        instagram: null,
        twitter: null
      }
    },
    {
      id: '10',
      category: { en: 'Gems & Jewellery', si: 'මැණික් සහ ස්වර්ණාභරණ', ta: 'ரத்தினங்கள் & நகைகள்' },
      subcategory: { en: 'Diamond Jewellery', si: 'දියමන්ති ආභරණ', ta: 'வைர நகைகள்' },
      name: { en: 'Precious Gems & Jewels', si: 'වටිනා මැණික් සහ ආභරණ', ta: 'அரிய ரத்தினங்கள் & நகைகள்' },
      location: { en: 'Colombo', si: 'කොළඹ', ta: 'கொழும்பு' },
      description: {
        en: 'Exquisite diamond and gemstone jewellery for all occasions.',
        si: 'සියලු අවස්ථාවන් සඳහා විශිෂ්ට දියමන්ති සහ මැණික් ආභරණ.',
        ta: 'அனைத்து சந்தர்ப்பங்களுக்கும் நேர்த்தியான வைர மற்றும் ரத்தின நகைகள்.'
      },
      image: 'https://images.unsplash.com/photo-1596460301019-3c34e897931f?w=400',
      phone: '+94119988776',
      whatsapp: '+94779988776',
      socials: {
        facebook: 'https://facebook.com/preciousgems',
        instagram: 'https://instagram.com/preciousgems',
        twitter: 'https://twitter.com/preciousgems'
      }
    }
  ];
  
  localStorage.setItem('services', JSON.stringify(defaultServices));
  return defaultServices;
};

export const saveDestinations = (destinations) => {
  localStorage.setItem('destinations', JSON.stringify(destinations));
};

export const saveServices = (services) => {
  localStorage.setItem('services', JSON.stringify(services));
};

export const getContactSubmissions = () => {
  const stored = localStorage.getItem('contactSubmissions');
  return stored ? JSON.parse(stored) : [];
};

export const addContactSubmission = (submission) => {
  const submissions = getContactSubmissions();
  const newSubmission = { id: Date.now().toString(), ...submission, submittedAt: new Date().toISOString() };
  localStorage.setItem('contactSubmissions', JSON.stringify([newSubmission, ...submissions]));
  return newSubmission;
};
