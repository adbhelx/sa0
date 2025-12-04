// Mock data for Burj Al-Safina Hotel

export const hotelStats = [
  { number: '70+', label: 'غرفة مجهزة', icon: 'Building2' },
  { number: '24/7', label: 'طاقة وحراسة', icon: 'Clock' },
  { number: '15', label: 'جناح وطيرمانة', icon: 'Home' }
];

export const features = [
  {
    title: 'أجنحة ملكية وعائلية',
    description: 'تصميمات فاخرة لجميع المناسبات',
    icon: 'Crown'
  },
  {
    title: 'إنترنت Starlink فائق السرعة',
    description: 'اتصال لا ينقطع بسرعة استثنائية',
    icon: 'Wifi'
  },
  {
    title: 'طيرمانات واستراحات خاصة',
    description: 'مجالس خاصة مطلة على البحر',
    icon: 'Palmtree'
  }
];

export const services = [
  {
    icon: 'UtensilsCrossed',
    title: 'مطعم بطابع عدني',
    description: 'قائمة مختارة من الأطباق المحلية والعالمية بإشراف طهاة متخصصين.'
  },
  {
    icon: 'Shirt',
    title: 'خدمة غسيل متكاملة',
    description: 'تنظيف وتعقيم وكيّ سريع يحافظ على أناقتكم طوال الزيارة.'
  },
  {
    icon: 'Car',
    title: 'خدمة صف السيارات',
    description: 'فريق استقبال محترف يستقبل ضيوفكم ويتولى العناية بمركباتكم.'
  },
  {
    icon: 'Shield',
    title: 'حراسة 24 ساعة',
    description: 'أنظمة مراقبة وفريق أمني لحماية الضيوف والمنشأة على مدار الساعة.'
  },
  {
    icon: 'Wifi',
    title: 'إنترنت Starlink',
    description: 'اتصال إنترنت فائق السرعة لتغطية الفندق بالكامل دون انقطاع.'
  },
  {
    icon: 'Snowflake',
    title: 'تكييف وكهرباء مستمرة',
    description: 'مولدات احتياطية وأنظمة متكاملة تضمن راحة مثالية لكل جناح وغرفة.'
  },
  {
    icon: 'Sofa',
    title: 'طيرمانات واستراحات',
    description: 'مجالس خاصة مطلة على البحر لجلسات اجتماعية راقية ومستقلة.'
  },
  {
    icon: 'Phone',
    title: 'دعم وتوصيل سريع',
    description: 'فريق مخصص لتلبية طلباتكم وخدمة التوصيل داخل عدن بسرعة فائقة.'
  }
];

export const rooms = [
  {
    id: 1,
    title: 'غرف مزدوجة',
    subtitle: 'الأكثر حجزاً',
    description: 'رحابة أنيقة للأزواج أو رجال الأعمال مع مناطق عمل واستراحة.',
    image: 'https://images.unsplash.com/photo-1725962479542-1be0a6b0d444',
    amenities: ['سرير ملكي', 'تكييف مركزي', 'خدمة غرف', 'إطلالة على المدينة']
  },
  {
    id: 2,
    title: 'أجنحة عائلية فاخرة',
    subtitle: 'مثالي للعائلات',
    description: 'تصميم متصل يضم صالة خاصة وغرف نوم متعددة لراحة الأسرة.',
    image: 'https://images.unsplash.com/photo-1631048730670-ff5cd0d08f15',
    amenities: ['غرف متعددة', 'صالة خاصة', 'مطبخ صغير', 'حمامات واسعة']
  },
  {
    id: 3,
    title: 'أجنحة ملكية',
    subtitle: 'تجربة VIP',
    description: 'تجربة ملكية بطيرمانة خاصة وخدمة مرافقة على مدار الساعة.',
    image: 'https://images.unsplash.com/photo-1720540244592-b4124532b318',
    amenities: ['طيرمانة خاصة', 'خدمة VIP', 'جاكوزي', 'مساحات واسعة']
  },
  {
    id: 4,
    title: 'شقة العرسان',
    subtitle: 'لحظات لا تُنسى',
    description: 'أجواء رومنسية بإضاءة دافئة وخدمة إعداد خاصة لكل مناسبة.',
    image: 'https://images.unsplash.com/photo-1702814160779-4a88cfb330c7',
    amenities: ['تصميم رومنسي', 'خدمة خاصة', 'ديكور فاخر', 'خصوصية تامة']
  }
];

export const gallery = [
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1723465308831-29da05e011f3',
    title: 'إطلالة البرج من الخارج',
    category: 'exterior'
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1725962479542-1be0a6b0d444',
    title: 'أجنحة فاخرة بإضاءة دافئة',
    category: 'rooms'
  },
  {
    id: 3,
    url: 'https://images.unsplash.com/photo-1625244724120-1fd1d34d00f6',
    title: 'مجلس خاص لجلسات العائلة',
    category: 'lounge'
  },
  {
    id: 4,
    url: 'https://images.unsplash.com/photo-1756504473770-2fab6e0df54d',
    title: 'مطعم الفندق الفاخر',
    category: 'restaurant'
  },
  {
    id: 5,
    url: 'https://images.unsplash.com/photo-1762417422532-7bdaaf7d457a',
    title: 'مدخل الفندق في المساء',
    category: 'exterior'
  },
  {
    id: 6,
    url: 'https://images.unsplash.com/photo-1631048730670-ff5cd0d08f15',
    title: 'راحة سريرية بدرجات فاخرة',
    category: 'rooms'
  }
];

export const testimonials = [
  {
    id: 1,
    name: 'أحمد العبدلي',
    role: 'رجل أعمال',
    rating: 5,
    text: 'تجربة استثنائية! الخدمة رائعة والموقع ممتاز. الإنترنت فائق السرعة ساعدني كثيراً في عملي.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmed'
  },
  {
    id: 2,
    name: 'فاطمة الحضرمي',
    role: 'زائرة',
    rating: 5,
    text: 'فندق رائع جداً! الأجنحة العائلية واسعة ومريحة. الطاقم محترف ومتعاون. ننصح به بشدة.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Fatima'
  },
  {
    id: 3,
    name: 'خالد السلامي',
    role: 'سائح',
    rating: 5,
    text: 'موقع ممتاز في قلب عدن. الطيرمانات الخاصة توفر خصوصية تامة. المطعم يقدم أشهى الأطباق.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Khaled'
  }
];

export const news = [
  {
    id: 1,
    date: '١١ أغسطس ٢٠٢٥',
    title: 'افتتاح الطيرمانة الملكية الجديدة',
    description: 'أطلقنا جناحاً ملكياً مخصصاً للضيوف الرسميين مع مجلس استقبال خاص وخدمة ضيافة متميزة.',
    image: 'https://images.unsplash.com/photo-1720540244592-b4124532b318'
  },
  {
    id: 2,
    date: '٣١ مايو ٢٠٢٥',
    title: 'توظيف دفعة جديدة من الكوادر المحلية',
    description: 'وسعنا الفريق إلى 45 موظفاً مع برنامج تدريب يجمع بين الضيافة والفندقة الحديثة.',
    image: 'https://images.unsplash.com/photo-1625244724120-1fd1d34d00f6'
  },
  {
    id: 3,
    date: '١٨ أبريل ٢٠٢٥',
    title: 'ترقية شبكة Starlink',
    description: 'حصل جميع النزلاء على تغطية سرعات تتجاوز 200 ميجابت في الثانية داخل الغرف والمجالس.',
    image: 'https://images.unsplash.com/photo-1723119787969-954b056bcd0b'
  }
];

export const aboutInfo = {
  title: 'من نحن',
  subtitle: 'ضيافة متكاملة بقيادة عائلة العدار',
  description: 'فندق وأجنحة برج السفينة السياحي تأسس ليكون العنوان الأول للفخامة في عدن، بفضل رؤية الشيخ محسن العدار وإدارته إلى جانب عبدالجليل محسن العدار وعلي محسن العدار.',
  text: 'نوفر لكم بيئة متكاملة للراحة والاستجمام مع أجنحة ملكية، غرف عائلية، مجلسات خاصة، ومطعم فاخر يقدم أشهى الأطباق المحلية. منذ الافتتاح استقبلنا عشرات الوفود والضيوف، ونستمر في التوسع بخدمات إضافية تشمل السوبر ماركت، الاستراحات، وخدمات الإنترنت المتطورة.',
  highlights: [
    'إدارة محلية بخبرة عالمية',
    'طاقم يتجاوز 45 موظفاً لخدمتكم',
    'صيانة وتشغيل مستمر للكهرباء والتكييف',
    'موقع استراتيجي مقابل فرزة السفر الخارجية'
  ],
  image: 'https://images.unsplash.com/photo-1702814160779-4a88cfb330c7'
};

export const videos = [
  {
    id: 1,
    title: 'جولة في فندق برج السفينة',
    youtubeId: '', // ضع رابط الفيديو من يوتيوب هنا
    thumbnail: 'https://images.unsplash.com/photo-1723465308831-29da05e011f3',
    description: 'شاهد جولة شاملة في الفندق وجميع مرافقه'
  },
  {
    id: 2,
    title: 'الأجنحة الملكية',
    youtubeId: '', // ضع رابط الفيديو من يوتيوب هنا
    thumbnail: 'https://images.unsplash.com/photo-1720540244592-b4124532b318',
    description: 'تعرف على الأجنحة الملكية الفاخرة'
  }
];

export const contactInfo = {
  address: 'أمام فرزة باصات السفر إلى الخارج، جولة السفينة – حي السنافر – أمام المطعم الطويل – عدن',
  phone: '781499911',
  email: 'onehelx@gmail.com',
  workingHours: '24/7',
  location: {
    lat: 12.7855,
    lng: 45.0187
  }
};