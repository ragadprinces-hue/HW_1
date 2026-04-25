const App = (() => {
  const categories = {
    culture: { ar: 'ثقافية', en: 'Culture' },
    sports: { ar: 'رياضية', en: 'Sports' },
    music: { ar: 'موسيقية', en: 'Music' },
    family: { ar: 'عائلية', en: 'Family' },
    academic: { ar: 'أكاديمية', en: 'Academic' },
    innovation: { ar: 'ابتكار', en: 'Innovation' }
  };

  const translations = {
    ar: {
      brandName: 'دليل فعاليات الجامعة الافتراضية',
      skipToMain: 'تخطي إلى المحتوى الرئيسي',
      toggleNavigation: 'فتح وإغلاق القائمة',
      previousSlide: 'الشريحة السابقة',
      nextSlide: 'الشريحة التالية',
      backToTop: 'العودة إلى الأعلى',
      switchToEnglish: 'التبديل إلى الإنجليزية',
      switchToArabic: 'التبديل إلى العربية',
      switchToLight: 'التبديل إلى الوضع الفاتح',
      switchToDark: 'التبديل إلى الوضع الداكن',
      navHome: 'الرئيسية',
      navEvents: 'الفعاليات',
      navDetails: 'تفاصيل فعالية',
      navAbout: 'عن الدليل',
      navContact: 'اتصل بنا',
      footerTagline: 'بوابتك السريعة لاكتشاف فعاليات الجامعة.',
      footerCopy: 'منصة جامعية ثابتة لعرض الفعاليات بطريقة واضحة، تفاعلية، ومتجاوبة.',
      footerLinks: 'روابط سريعة',
      footerContact: 'تواصل',
      footerRights: '© 2026 دليل فعاليات الجامعة الافتراضية. جميع الحقوق محفوظة.',
      footerBuilt: 'مبني باستخدام HTML وCSS وJavaScript وBootstrap.',
      homeKicker: 'بوابة الفعاليات الجامعية',
      homeHeroTitle: 'اكتشف فعاليات الجامعة الافتراضية بسهولة',
      homeHeroText: 'دليل تفاعلي يساعد الطلاب والزوار على استكشاف الفعاليات، تصفيتها، ومعرفة التفاصيل المهمة بسرعة.',
      browseEvents: 'تصفح الفعاليات',
      submitQuestion: 'اسأل عن فعالية',
      statPages: 'صفحات',
      statEvents: 'فعاليات',
      statBilingual: 'ثنائي اللغة',
      heroMonth: 'مايو',
      featuredLabel: 'مميز هذا الأسبوع',
      floatingTitle: 'معرض الابتكار الطلابي',
      floatingFilters: 'فلترة ذكية',
      floatingFiltersText: 'حسب التاريخ، التصنيف، والمكان',
      featuredKicker: 'مختارات الأسبوع',
      featuredTitle: 'فعاليات مميزة',
      viewAllEvents: 'عرض كل الفعاليات',
      categoriesKicker: 'وصول سريع',
      categoriesTitle: 'اختر نوع الفعالية',
      categoriesText: 'احفظ التصنيف المفضل لديك وانتقل مباشرة إلى صفحة الفعاليات.',
      latestKicker: 'أحدث الإضافات',
      latestTitle: 'آخر الفعاليات',
      filterNow: 'جرّب الفلترة الآن',
      teamKicker: 'متطلب التسليم',
      teamTitle: 'أعضاء الفريق والأرقام الجامعية',
      teamNote: 'استبدل هذه البيانات بالأسماء والأرقام النهائية قبل التسليم.',
      teamMember1: 'عضو الفريق 1',
      teamMember2: 'عضو الفريق 2',
      teamMember3: 'عضو الفريق 3',
      eventsKicker: 'استكشاف منظم',
      eventsTitle: 'كل الفعاليات',
      eventsIntro: 'استخدم البحث والفلاتر للوصول إلى الفعالية المناسبة حسب التاريخ أو التصنيف أو المكان.',
      featuredDetails: 'تفاصيل فعالية مميزة',
      filterKicker: 'أدوات البحث',
      filterTitle: 'فلترة الفعاليات',
      resetFilters: 'إعادة ضبط',
      searchLabel: 'بحث',
      searchPlaceholder: 'ابحث عن عنوان أو وصف',
      dateLabel: 'التاريخ',
      dateAll: 'كل التواريخ',
      dateUpcoming: 'القادمة',
      dateMonth: 'هذا الشهر',
      categoryLabel: 'التصنيف',
      locationLabel: 'المكان',
      filterHint: 'يمكن حفظ التصنيف المفضل من الصفحة الرئيسية تلقائياً.',
      emptyTitle: 'لا توجد نتائج مطابقة',
      emptyText: 'جرّب تعديل الفلاتر أو إعادة ضبط البحث.',
      allCategories: 'كل التصنيفات',
      allLocations: 'كل الأماكن',
      results: (count) => `${count} فعالية مطابقة`,
      dateText: 'التاريخ',
      placeText: 'المكان',
      detailsText: 'التفاصيل',
      actionsTitle: 'إجراءات سريعة',
      addCalendar: 'إضافة إلى التقويم',
      shareEvent: 'مشاركة الفعالية',
      backToEvents: 'العودة إلى الفعاليات',
      mapTitle: 'الخريطة',
      mapNote: 'خريطة ثابتة توضيحية لموقع الفعالية داخل الحرم الجامعي الافتراضي.',
      relatedKicker: 'قد يهمك أيضاً',
      relatedTitle: 'فعاليات ذات صلة',
      fullDescriptionTitle: 'وصف الفعالية',
      galleryTitle: 'معرض الصور',
      calendarReady: 'تم تجهيز ملف التقويم وتنزيله كتجربة أمامية.',
      shareCopied: 'تم نسخ رابط الفعالية إلى الحافظة.',
      shareUnavailable: 'المشاركة غير متاحة حالياً، لكن يمكنك نسخ الرابط من المتصفح.',
      aboutKicker: 'عن المنصة',
      aboutTitle: 'منصة عملية تجمع فعاليات الجامعة في مكان واحد',
      aboutIntro: 'صُمم الدليل لتسهيل الوصول إلى الأنشطة الأكاديمية والثقافية والرياضية، مع تجربة استخدام واضحة ومتجاوبة.',
      missionLabel: 'رسالتنا',
      missionTitle: 'تقليل الوقت بين اكتشاف الفعالية والمشاركة فيها',
      visionTitle: 'الرؤية',
      visionText: 'أن يكون الدليل نقطة البداية لكل طالب يبحث عن فرصة للتعلم، التواصل، أو المشاركة.',
      missionBlockTitle: 'الهدف',
      missionBlockText: 'تنظيم معلومات الفعاليات في بطاقات قابلة للمسح السريع مع فلاتر عملية.',
      qualityTitle: 'الجودة',
      qualityText: 'واجهة عربية/إنجليزية، ألوان واضحة، وتوافق جيد مع الهاتف والحاسوب.',
      partnersKicker: 'الفريق والشركاء',
      partnersTitle: 'الأدوار المقترحة لإدارة الدليل',
      partnersText: 'يمكن تعديل الأسماء والصور حسب الفريق الحقيقي قبل التسليم.',
      profile1Name: 'منسق الفعاليات',
      profile1Role: 'تنظيم المحتوى والبيانات',
      profile2Name: 'مصمم الواجهة',
      profile2Role: 'تحسين تجربة المستخدم',
      profile3Name: 'مطور JavaScript',
      profile3Role: 'الفلاتر والتحقق والتفاعل',
      policyKicker: 'سياسة النشر',
      policyTitle: 'كيف تُنشر فعالية؟',
      policyIntro: 'هذه سياسة مبسطة مناسبة لموقع واجهة أمامية ثابت.',
      policy1: 'تقديم عنوان واضح وتاريخ ومكان وتصنيف مناسب.',
      policy2: 'إضافة وصف مختصر يساعد المستخدم على اتخاذ قرار سريع.',
      policy3: 'تجنب المحتوى غير المرتبط بالجامعة أو غير المناسب.',
      policy4: 'إرسال الاستفسارات عبر صفحة التواصل لإجراء مراجعة مبدئية.',
      contactKicker: 'الدعم والتواصل',
      contactTitle: 'هل لديك سؤال عن فعالية؟',
      contactIntro: 'أرسل استفسارك وسنظهر لك رسالة نجاح أو خطأ مباشرة باستخدام JavaScript وBootstrap Alerts.',
      contactHighlightTitle: 'استجابة سريعة',
      contactHighlightText: 'تحقق فوري من الاسم والبريد والرسالة قبل الإرسال.',
      nameLabel: 'الاسم',
      namePlaceholder: 'اكتب اسمك',
      emailLabel: 'البريد الإلكتروني',
      emailPlaceholder: 'name@example.com',
      messageLabel: 'الرسالة',
      messagePlaceholder: 'اكتب رسالتك هنا',
      nameError: 'الاسم مطلوب.',
      emailError: 'يرجى إدخال بريد إلكتروني صحيح.',
      messageError: 'الرسالة مطلوبة.',
      sendMessage: 'إرسال الرسالة',
      emailContactTitle: 'البريد',
      socialContactTitle: 'الشبكات الاجتماعية',
      socialContactText: 'تابع الأخبار السريعة عبر Instagram وX وLinkedIn.',
      faqTitle: 'قبل التواصل',
      faqText: 'جرّب صفحة الفعاليات أولاً؛ قد تجد الفعالية المطلوبة باستخدام الفلاتر.',
      formSuccess: 'تم إرسال الرسالة بنجاح كتجربة أمامية. شكراً لتواصلك!',
      formError: 'يرجى تصحيح الحقول المحددة قبل الإرسال.'
    },
    en: {
      brandName: 'Virtual University Events Guide',
      skipToMain: 'Skip to main content',
      toggleNavigation: 'Toggle navigation menu',
      previousSlide: 'Previous slide',
      nextSlide: 'Next slide',
      backToTop: 'Back to top',
      switchToEnglish: 'Switch to English',
      switchToArabic: 'Switch to Arabic',
      switchToLight: 'Switch to light mode',
      switchToDark: 'Switch to dark mode',
      navHome: 'Home',
      navEvents: 'Events',
      navDetails: 'Event Details',
      navAbout: 'About',
      navContact: 'Contact',
      footerTagline: 'Your quick gateway to university events.',
      footerCopy: 'A static university platform for clear, interactive, and responsive event discovery.',
      footerLinks: 'Quick links',
      footerContact: 'Contact',
      footerRights: '© 2026 Virtual University Events Guide. All rights reserved.',
      footerBuilt: 'Built with HTML, CSS, JavaScript, and Bootstrap.',
      homeKicker: 'University events portal',
      homeHeroTitle: 'Discover virtual university events with ease',
      homeHeroText: 'An interactive guide that helps students and visitors discover events, filter them, and access key details quickly.',
      browseEvents: 'Browse events',
      submitQuestion: 'Ask about an event',
      statPages: 'Pages',
      statEvents: 'Events',
      statBilingual: 'Bilingual',
      heroMonth: 'May',
      featuredLabel: 'Featured this week',
      floatingTitle: 'Student Innovation Fair',
      floatingFilters: 'Smart filtering',
      floatingFiltersText: 'By date, category, and location',
      featuredKicker: 'Weekly picks',
      featuredTitle: 'Featured events',
      viewAllEvents: 'View all events',
      categoriesKicker: 'Quick access',
      categoriesTitle: 'Choose an event type',
      categoriesText: 'Save your preferred category and jump directly to the events page.',
      latestKicker: 'Newest additions',
      latestTitle: 'Latest events',
      filterNow: 'Try filters now',
      teamKicker: 'Submission requirement',
      teamTitle: 'Team members and university IDs',
      teamNote: 'Replace these placeholders with final names and IDs before submission.',
      teamMember1: 'Team member 1',
      teamMember2: 'Team member 2',
      teamMember3: 'Team member 3',
      eventsKicker: 'Organized discovery',
      eventsTitle: 'All events',
      eventsIntro: 'Use search and filters to find the right event by date, category, or location.',
      featuredDetails: 'Featured event details',
      filterKicker: 'Search tools',
      filterTitle: 'Filter events',
      resetFilters: 'Reset filters',
      searchLabel: 'Search',
      searchPlaceholder: 'Search by title or description',
      dateLabel: 'Date',
      dateAll: 'All dates',
      dateUpcoming: 'Upcoming',
      dateMonth: 'This month',
      categoryLabel: 'Category',
      locationLabel: 'Location',
      filterHint: 'Your preferred category can be saved from the homepage automatically.',
      emptyTitle: 'No matching results',
      emptyText: 'Try changing filters or resetting search.',
      allCategories: 'All categories',
      allLocations: 'All locations',
      results: (count) => `${count} matching event${count === 1 ? '' : 's'}`,
      dateText: 'Date',
      placeText: 'Location',
      detailsText: 'Details',
      actionsTitle: 'Quick actions',
      addCalendar: 'Add to calendar',
      shareEvent: 'Share event',
      backToEvents: 'Back to events',
      mapTitle: 'Map',
      mapNote: 'A static illustrative map for the event location inside the virtual university campus.',
      relatedKicker: 'You may also like',
      relatedTitle: 'Related events',
      fullDescriptionTitle: 'Event description',
      galleryTitle: 'Image gallery',
      calendarReady: 'Calendar file prepared and downloaded as a front-end simulation.',
      shareCopied: 'Event link copied to clipboard.',
      shareUnavailable: 'Sharing is unavailable right now, but you can copy the browser link.',
      aboutKicker: 'About the platform',
      aboutTitle: 'A practical platform that gathers university events in one place',
      aboutIntro: 'The guide is designed to simplify access to academic, cultural, and sports activities through a clear responsive experience.',
      missionLabel: 'Our mission',
      missionTitle: 'Reduce the time between discovering an event and joining it',
      visionTitle: 'Vision',
      visionText: 'To be the starting point for every student looking for learning, networking, or participation opportunities.',
      missionBlockTitle: 'Goal',
      missionBlockText: 'Organize event information into scannable cards with practical filters.',
      qualityTitle: 'Quality',
      qualityText: 'Arabic/English UI, clear colors, and strong support for mobile and desktop.',
      partnersKicker: 'Team and partners',
      partnersTitle: 'Suggested roles for managing the guide',
      partnersText: 'Names and images can be edited according to the real team before submission.',
      profile1Name: 'Events coordinator',
      profile1Role: 'Content and data organization',
      profile2Name: 'UI designer',
      profile2Role: 'User experience refinement',
      profile3Name: 'JavaScript developer',
      profile3Role: 'Filters, validation, and interactions',
      policyKicker: 'Publishing policy',
      policyTitle: 'How is an event published?',
      policyIntro: 'A simplified policy suitable for a static front-end website.',
      policy1: 'Provide a clear title, date, location, and relevant category.',
      policy2: 'Add a concise description that helps users decide quickly.',
      policy3: 'Avoid content unrelated to the university or unsuitable for students.',
      policy4: 'Send questions through the contact page for initial review.',
      contactKicker: 'Support and contact',
      contactTitle: 'Have a question about an event?',
      contactIntro: 'Send your question and receive success or error feedback immediately using JavaScript and Bootstrap Alerts.',
      contactHighlightTitle: 'Fast response',
      contactHighlightText: 'Instant validation for name, email, and message before submission.',
      nameLabel: 'Name',
      namePlaceholder: 'Enter your name',
      emailLabel: 'Email',
      emailPlaceholder: 'name@example.com',
      messageLabel: 'Message',
      messagePlaceholder: 'Write your message here',
      nameError: 'Name is required.',
      emailError: 'Please enter a valid email address.',
      messageError: 'Message is required.',
      sendMessage: 'Send message',
      emailContactTitle: 'Email',
      socialContactTitle: 'Social channels',
      socialContactText: 'Follow quick updates on Instagram, X, and LinkedIn.',
      faqTitle: 'Before contacting',
      faqText: 'Try the events page first; filters may help you find the event you need.',
      formSuccess: 'Message sent successfully as a front-end demo. Thank you!',
      formError: 'Please correct the highlighted fields before submitting.'
    }
  };

  const events = [
    {
      id: 'innovation-fair',
      categoryKey: 'innovation',
      date: '2026-05-05',
      time: '10:00',
      featured: true,
      image: 'assets/img/event-innovation.svg',
      gallery: ['assets/img/event-innovation.svg', 'assets/img/event-academic.svg'],
      location: { ar: 'قاعة الابتكار', en: 'Innovation Hall' },
      title: { ar: 'معرض الابتكار الطلابي', en: 'Student Innovation Fair' },
      shortDescription: {
        ar: 'مساحة لعرض مشاريع الطلاب التقنية والإبداعية مع لجنة تقييم مصغرة.',
        en: 'A showcase for student technical and creative projects with a mini review panel.'
      },
      fullDescription: {
        ar: 'يجمع المعرض مشاريع الطلاب في مجالات التقنية، التصميم، والخدمات الرقمية. يمكن للزوار مشاهدة النماذج الأولية، طرح الأسئلة، والتصويت لأفضل مشروع من حيث الفائدة والإبداع.',
        en: 'The fair gathers student projects in technology, design, and digital services. Visitors can explore prototypes, ask questions, and vote for the most useful and creative project.'
      },
      relatedEventIds: ['ai-workshop', 'research-day']
    },
    {
      id: 'culture-night',
      categoryKey: 'culture',
      date: '2026-05-08',
      time: '18:30',
      featured: true,
      image: 'assets/img/event-culture.svg',
      gallery: ['assets/img/event-culture.svg', 'assets/img/event-music.svg'],
      location: { ar: 'المسرح الجامعي', en: 'University Theater' },
      title: { ar: 'ليلة الثقافة الجامعية', en: 'University Culture Night' },
      shortDescription: {
        ar: 'أمسية تجمع عروضاً ثقافية، قراءات، وتجارب طلابية من تخصصات مختلفة.',
        en: 'An evening of cultural performances, readings, and student stories from different majors.'
      },
      fullDescription: {
        ar: 'تسلط الليلة الضوء على تنوع المجتمع الجامعي من خلال فقرات قصيرة ومنظمة. تشمل الفعالية منصة مفتوحة للقراءات، معرض صور مصغر، ومساحة حوار بعد العروض.',
        en: 'This night highlights campus diversity through short, organized segments including open readings, a mini photo exhibition, and a discussion space after the performances.'
      },
      relatedEventIds: ['music-evening', 'family-day']
    },
    {
      id: 'sports-tournament',
      categoryKey: 'sports',
      date: '2026-05-12',
      time: '16:00',
      featured: false,
      image: 'assets/img/event-sports.svg',
      gallery: ['assets/img/event-sports.svg', 'assets/img/event-family.svg'],
      location: { ar: 'الصالة الرياضية', en: 'Sports Hall' },
      title: { ar: 'بطولة الفرق الجامعية', en: 'Campus Teams Tournament' },
      shortDescription: {
        ar: 'منافسات ودية بين الفرق الطلابية مع جوائز رمزية وتشجيع مجتمعي.',
        en: 'Friendly competitions between student teams with symbolic awards and community support.'
      },
      fullDescription: {
        ar: 'تتيح البطولة للطلاب المشاركة ضمن فرق صغيرة في منافسات قصيرة وسريعة. تهدف الفعالية إلى دعم الروح الرياضية، التعاون، وبناء العلاقات بين الطلاب.',
        en: 'The tournament lets students join small teams in short, fast-paced competitions. It supports sportsmanship, teamwork, and stronger student connections.'
      },
      relatedEventIds: ['family-day', 'culture-night']
    },
    {
      id: 'music-evening',
      categoryKey: 'music',
      date: '2026-05-15',
      time: '19:00',
      featured: true,
      image: 'assets/img/event-music.svg',
      gallery: ['assets/img/event-music.svg', 'assets/img/event-culture.svg'],
      location: { ar: 'حديقة الجامعة', en: 'University Garden' },
      title: { ar: 'أمسية موسيقية مفتوحة', en: 'Open Music Evening' },
      shortDescription: {
        ar: 'عروض موسيقية طلابية في الهواء الطلق مع جلسات قصيرة للتعارف.',
        en: 'Outdoor student music performances with short social meetups.'
      },
      fullDescription: {
        ar: 'تجمع الأمسية مواهب موسيقية طلابية في مساحة مريحة ومفتوحة. يمكن للحضور الاستماع للعروض، التعرف على الفرق، والمشاركة في فقرة ختامية تفاعلية.',
        en: 'This evening brings student musical talent into a relaxed outdoor space. Attendees can enjoy performances, meet the groups, and join an interactive closing segment.'
      },
      relatedEventIds: ['culture-night', 'family-day']
    },
    {
      id: 'family-day',
      categoryKey: 'family',
      date: '2026-05-20',
      time: '11:00',
      featured: false,
      image: 'assets/img/event-family.svg',
      gallery: ['assets/img/event-family.svg', 'assets/img/event-sports.svg'],
      location: { ar: 'الساحة الرئيسية', en: 'Main Plaza' },
      title: { ar: 'يوم العائلة الجامعي', en: 'University Family Day' },
      shortDescription: {
        ar: 'أنشطة مناسبة للعائلات تشمل أركان تعريفية ومساحات لعب ومسابقات خفيفة.',
        en: 'Family-friendly activities with info booths, play areas, and light competitions.'
      },
      fullDescription: {
        ar: 'يهدف يوم العائلة إلى تعريف الزوار بأجواء الجامعة من خلال أنشطة مريحة ومناسبة لمختلف الأعمار، مع أركان خدمات ومسابقة ختامية بسيطة.',
        en: 'Family Day introduces visitors to campus life through relaxed activities for different ages, service booths, and a simple closing competition.'
      },
      relatedEventIds: ['sports-tournament', 'music-evening']
    },
    {
      id: 'ai-workshop',
      categoryKey: 'academic',
      date: '2026-05-25',
      time: '13:00',
      featured: false,
      image: 'assets/img/event-academic.svg',
      gallery: ['assets/img/event-academic.svg', 'assets/img/event-innovation.svg'],
      location: { ar: 'مختبر الحاسوب', en: 'Computer Lab' },
      title: { ar: 'ورشة مقدمة في الذكاء الاصطناعي', en: 'Intro to AI Workshop' },
      shortDescription: {
        ar: 'جلسة تطبيقية مبسطة للتعرف على مفاهيم الذكاء الاصطناعي واستخداماته.',
        en: 'A practical beginner session on AI concepts and common uses.'
      },
      fullDescription: {
        ar: 'تقدم الورشة شرحاً مبسطاً لمفاهيم الذكاء الاصطناعي، مع أمثلة تطبيقية قصيرة وتمرين جماعي يساعد المشاركين على فهم الاستخدامات الواقعية للتقنية.',
        en: 'The workshop introduces AI concepts with short practical examples and a group exercise to help participants understand real-world uses of the technology.'
      },
      relatedEventIds: ['innovation-fair', 'research-day']
    },
    {
      id: 'research-day',
      categoryKey: 'academic',
      date: '2026-06-02',
      time: '09:30',
      featured: false,
      image: 'assets/img/event-research.svg',
      gallery: ['assets/img/event-research.svg', 'assets/img/event-academic.svg'],
      location: { ar: 'مركز المؤتمرات', en: 'Conference Center' },
      title: { ar: 'يوم البحث العلمي', en: 'Research Day' },
      shortDescription: {
        ar: 'عروض ملصقات بحثية وجلسات قصيرة لأفضل مشاريع التخرج.',
        en: 'Research poster presentations and short sessions for top graduation projects.'
      },
      fullDescription: {
        ar: 'يعرض يوم البحث العلمي نماذج من أعمال الطلاب وأعضاء الهيئة التدريسية، مع جلسات نقاش قصيرة تساعد على تبادل الخبرات وتطوير الأفكار البحثية.',
        en: 'Research Day showcases work by students and faculty, with short discussions that encourage knowledge exchange and research idea development.'
      },
      relatedEventIds: ['ai-workshop', 'innovation-fair']
    }
  ];

  function storageGet(key, fallback = '') {
    try {
      return localStorage.getItem(key) || fallback;
    } catch (error) {
      return fallback;
    }
  }

  function storageSet(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      // localStorage may be unavailable in privacy-restricted browsers.
    }
  }

  function storageRemove(key) {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      // localStorage may be unavailable in privacy-restricted browsers.
    }
  }

  const getLang = () => storageGet('svuLang', 'ar');
  const setLang = (lang) => storageSet('svuLang', lang);
  const getTheme = () => storageGet('svuTheme', 'light');
  const setTheme = (theme) => storageSet('svuTheme', theme);
  const byId = (id) => document.getElementById(id);

  const escapeHtml = (value) => String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');

  const t = (key, ...args) => {
    const value = translations[getLang()][key] ?? translations.ar[key] ?? key;
    return typeof value === 'function' ? value(...args) : value;
  };

  const formatDate = (dateString) => {
    const date = new Date(`${dateString}T12:00:00`);
    return new Intl.DateTimeFormat(getLang() === 'ar' ? 'ar-SY' : 'en-US', {
      year: 'numeric', month: 'long', day: 'numeric'
    }).format(date);
  };

  const getPageName = () => {
    const file = window.location.pathname.split('/').pop() || 'index.html';
    return file.replace('.html', '') || 'index';
  };

  function applyLanguage() {
    const lang = getLang();
    const isArabic = lang === 'ar';
    document.documentElement.lang = lang;
    document.documentElement.dir = isArabic ? 'rtl' : 'ltr';

    const bootstrap = byId('bootstrapStylesheet');
    if (bootstrap) {
      bootstrap.href = isArabic
        ? 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.rtl.min.css'
        : 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css';
    }

    document.querySelectorAll('[data-i18n]').forEach((node) => {
      node.textContent = t(node.dataset.i18n);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((node) => {
      node.setAttribute('placeholder', t(node.dataset.i18nPlaceholder));
    });

    document.querySelectorAll('[data-i18n-aria-label]').forEach((node) => {
      node.setAttribute('aria-label', t(node.dataset.i18nAriaLabel));
    });

    const languageToggle = byId('languageToggle');
    if (languageToggle) {
      languageToggle.textContent = isArabic ? 'English' : 'العربية';
      languageToggle.setAttribute('aria-label', isArabic ? t('switchToEnglish') : t('switchToArabic'));
    }
  }

  function applyTheme() {
    const theme = getTheme();
    document.body.classList.toggle('theme-dark', theme === 'dark');
    const toggle = byId('themeToggle');
    if (toggle) {
      toggle.textContent = theme === 'dark' ? '☀' : '☾';
      toggle.setAttribute('aria-label', theme === 'dark' ? t('switchToLight') : t('switchToDark'));
    }
  }

  function activateNav() {
    const page = getPageName();
    document.querySelectorAll('.nav-link[data-page]').forEach((link) => {
      link.classList.toggle('active', link.dataset.page === page);
      if (link.dataset.page === page) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  function categoryBadge(event) {
    return `<span class="badge rounded-pill event-category-badge">${escapeHtml(categories[event.categoryKey][getLang()])}</span>`;
  }

  function eventCard(event, extraClass = '') {
    return `
      <article class="card event-card card-elevated ${extraClass}">
        <img src="${event.image}" class="card-img-top" alt="${escapeHtml(event.title[getLang()])}">
        <div class="card-body d-flex flex-column">
          <div>${categoryBadge(event)}</div>
          <h3 class="h5 mt-3 mb-0">${escapeHtml(event.title[getLang()])}</h3>
          <div class="event-meta">
            <span>📅 ${formatDate(event.date)}</span>
            <span>📍 ${escapeHtml(event.location[getLang()])}</span>
          </div>
          <p class="text-muted flex-grow-1">${escapeHtml(event.shortDescription[getLang()])}</p>
          <a class="btn btn-primary align-self-start" href="event.html?id=${encodeURIComponent(event.id)}">${t('detailsText')}</a>
        </div>
      </article>
    `;
  }

  function renderHome() {
    const featuredContainer = byId('featuredEventsContainer');
    if (featuredContainer) {
      const featured = events.filter((event) => event.featured);
      featuredContainer.innerHTML = featured.map((event, index) => `
        <div class="carousel-item ${index === 0 ? 'active' : ''}">
          <div class="row g-0 align-items-stretch featured-slide">
            <div class="col-lg-6">
              <img src="${event.image}" alt="${escapeHtml(event.title[getLang()])}">
            </div>
            <div class="col-lg-6 d-flex align-items-center">
              <div class="featured-slide-content">
                ${categoryBadge(event)}
                <h3 class="display-6 fw-bold mt-3">${escapeHtml(event.title[getLang()])}</h3>
                <p class="lead">${escapeHtml(event.shortDescription[getLang()])}</p>
                <div class="event-meta text-white-50">
                  <span>📅 ${formatDate(event.date)}</span>
                  <span>📍 ${escapeHtml(event.location[getLang()])}</span>
                </div>
                <a class="btn btn-light mt-3" href="event.html?id=${encodeURIComponent(event.id)}">${t('detailsText')}</a>
              </div>
            </div>
          </div>
        </div>
      `).join('');
    }

    const homeCategories = byId('homeCategories');
    if (homeCategories) {
      homeCategories.innerHTML = Object.entries(categories).map(([key, label]) => `
        <a class="category-chip" href="events.html?category=${encodeURIComponent(key)}" data-category-chip="${key}">
          <span>${categoryIcon(key)}</span>${escapeHtml(label[getLang()])}
        </a>
      `).join('');
      homeCategories.querySelectorAll('[data-category-chip]').forEach((chip) => {
        chip.addEventListener('click', () => storageSet('svuPreferredCategory', chip.dataset.categoryChip));
      });
    }

    const latestContainer = byId('latestEventsContainer');
    if (latestContainer) {
      latestContainer.innerHTML = [...events]
        .sort((a, b) => new Date(a.date) - new Date(b.date))
        .slice(0, 3)
        .map((event) => `<div class="col-md-6 col-lg-4">${eventCard(event)}</div>`)
        .join('');
    }
  }

  function categoryIcon(key) {
    return ({ culture: '◆', sports: '●', music: '♪', family: '★', academic: '✦', innovation: '✧' })[key] || '•';
  }

  function populateFilters() {
    const categoryFilter = byId('categoryFilter');
    const locationFilter = byId('locationFilter');
    if (!categoryFilter || !locationFilter) return;

    const urlCategory = new URLSearchParams(window.location.search).get('category');
    const preferred = storageGet('svuPreferredCategory', '');
    const selectedCategory = urlCategory || categoryFilter.value || preferred || 'all';
    const selectedLocation = locationFilter.value || 'all';
    const locations = [...new Map(events.map((event) => [event.location.en, event.location[getLang()]])).entries()];

    categoryFilter.innerHTML = `<option value="all">${t('allCategories')}</option>` + Object.entries(categories)
      .map(([key, label]) => `<option value="${key}">${escapeHtml(label[getLang()])}</option>`)
      .join('');
    categoryFilter.value = categories[selectedCategory] ? selectedCategory : 'all';

    locationFilter.innerHTML = `<option value="all">${t('allLocations')}</option>` + locations
      .map(([value, label]) => `<option value="${escapeHtml(value)}">${escapeHtml(label)}</option>`)
      .join('');
    locationFilter.value = [...locations.map(([value]) => value), 'all'].includes(selectedLocation) ? selectedLocation : 'all';
  }

  function isThisMonth(dateString) {
    const eventDate = new Date(`${dateString}T12:00:00`);
    const now = new Date();
    return eventDate.getFullYear() === now.getFullYear() && eventDate.getMonth() === now.getMonth();
  }

  function renderEventsPage() {
    const grid = byId('eventsGrid');
    if (!grid) return;

    const search = (byId('searchInput')?.value || '').trim().toLowerCase();
    const dateFilter = byId('dateFilter')?.value || 'all';
    const categoryFilter = byId('categoryFilter')?.value || 'all';
    const locationFilter = byId('locationFilter')?.value || 'all';
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const filtered = events.filter((event) => {
      const haystack = `${event.title[getLang()]} ${event.shortDescription[getLang()]} ${event.location[getLang()]} ${categories[event.categoryKey][getLang()]}`.toLowerCase();
      const matchesSearch = !search || haystack.includes(search);
      const eventDate = new Date(`${event.date}T00:00:00`);
      const matchesDate = dateFilter === 'all'
        || (dateFilter === 'upcoming' && eventDate >= today)
        || (dateFilter === 'this-month' && isThisMonth(event.date));
      const matchesCategory = categoryFilter === 'all' || event.categoryKey === categoryFilter;
      const matchesLocation = locationFilter === 'all' || event.location.en === locationFilter;
      return matchesSearch && matchesDate && matchesCategory && matchesLocation;
    });

    grid.innerHTML = filtered.map((event) => `<div class="col-md-6 col-xl-4">${eventCard(event)}</div>`).join('');
    const emptyState = byId('emptyState');
    if (emptyState) emptyState.classList.toggle('d-none', filtered.length > 0);
    const resultsCount = byId('resultsCount');
    if (resultsCount) resultsCount.textContent = t('results', filtered.length);
  }

  function setupFilters() {
    const form = byId('eventFilters');
    if (!form) return;
    populateFilters();
    form.querySelectorAll('input, select').forEach((control) => {
      control.addEventListener('input', renderEventsPage);
      control.addEventListener('change', renderEventsPage);
    });
    byId('resetFilters')?.addEventListener('click', () => {
      byId('searchInput').value = '';
      byId('dateFilter').value = 'all';
      byId('categoryFilter').value = 'all';
      byId('locationFilter').value = 'all';
      storageRemove('svuPreferredCategory');
      renderEventsPage();
    });
    renderEventsPage();
  }

  function getSelectedEvent() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    return events.find((event) => event.id === id) || events[0];
  }

  function renderEventDetail() {
    const hero = byId('eventDetailHero');
    const main = byId('eventMainContent');
    if (!hero || !main) return;
    const event = getSelectedEvent();

    hero.innerHTML = `
      <div class="row g-4 align-items-center">
        <div class="col-lg-7">
          ${categoryBadge(event)}
          <h1 class="detail-title mt-3">${escapeHtml(event.title[getLang()])}</h1>
          <p class="lead mt-3">${escapeHtml(event.shortDescription[getLang()])}</p>
          <div class="detail-meta-grid">
            <div class="detail-meta-item"><span>${t('dateText')}</span><strong>${formatDate(event.date)} · ${escapeHtml(event.time)}</strong></div>
            <div class="detail-meta-item"><span>${t('placeText')}</span><strong>${escapeHtml(event.location[getLang()])}</strong></div>
            <div class="detail-meta-item"><span>${t('categoryLabel')}</span><strong>${escapeHtml(categories[event.categoryKey][getLang()])}</strong></div>
          </div>
        </div>
        <div class="col-lg-5">
          <img src="${event.image}" class="img-fluid rounded-4 shadow" alt="${escapeHtml(event.title[getLang()])}">
        </div>
      </div>
    `;

    main.innerHTML = `
      <h2 class="h4">${t('fullDescriptionTitle')}</h2>
      <p class="fs-5">${escapeHtml(event.fullDescription[getLang()])}</p>
      <h2 class="h4 mt-4">${t('galleryTitle')}</h2>
      <div class="detail-gallery">
        ${event.gallery.map((img) => `<img src="${img}" alt="${escapeHtml(event.title[getLang()])}">`).join('')}
      </div>
    `;

    const related = byId('relatedEventsContainer');
    if (related) {
      related.innerHTML = event.relatedEventIds
        .map((id) => events.find((item) => item.id === id))
        .filter(Boolean)
        .map((item) => `<div class="col-md-6 col-lg-4">${eventCard(item)}</div>`)
        .join('');
    }

    setupEventActions(event);
  }

  function showDetailAlert(message, type = 'success') {
    const wrapper = byId('detailAlert');
    if (!wrapper) return;
    wrapper.innerHTML = `<div class="alert alert-${type} alert-dismissible fade show" role="alert">${escapeHtml(message)}<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button></div>`;
  }

  function escapeIcs(value) {
    return String(value)
      .replaceAll('\\', '\\\\')
      .replaceAll(';', '\\;')
      .replaceAll(',', '\\,')
      .replaceAll('\n', '\\n');
  }

  function formatIcsDateTime(dateString, timeString, hoursToAdd = 0) {
    const [year, month, day] = dateString.split('-').map(Number);
    const [hour, minute] = timeString.split(':').map(Number);
    const date = new Date(year, month - 1, day, hour + hoursToAdd, minute, 0);
    const pad = (value) => String(value).padStart(2, '0');
    return `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}T${pad(date.getHours())}${pad(date.getMinutes())}00`;
  }

  function setupEventActions(event) {
    const calendarBtn = byId('addCalendarBtn');
    if (calendarBtn) {
      calendarBtn.onclick = () => {
        const cleanTitle = event.title.en.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase() || 'university-event';
        const icsContent = [
          'BEGIN:VCALENDAR',
          'VERSION:2.0',
          'PRODID:-//SVU Events Guide//Static Website//EN',
          'BEGIN:VEVENT',
          `UID:${event.id}@svu-events-guide`,
          `DTSTAMP:${formatIcsDateTime(event.date, event.time)}`,
          `DTSTART:${formatIcsDateTime(event.date, event.time)}`,
          `DTEND:${formatIcsDateTime(event.date, event.time, 1)}`,
          `SUMMARY:${escapeIcs(event.title.en)}`,
          `LOCATION:${escapeIcs(event.location.en)}`,
          `DESCRIPTION:${escapeIcs(event.shortDescription.en)}`,
          'END:VEVENT',
          'END:VCALENDAR'
        ].join('\r\n');
        const objectUrl = URL.createObjectURL(new Blob([icsContent], { type: 'text/calendar;charset=utf-8' }));
        const link = document.createElement('a');
        link.href = objectUrl;
        link.download = `${cleanTitle}.ics`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(objectUrl);
        showDetailAlert(t('calendarReady'));
      };
    }

    const shareBtn = byId('shareBtn');
    if (shareBtn) {
      shareBtn.onclick = async () => {
        const shareData = {
          title: event.title[getLang()],
          text: event.shortDescription[getLang()],
          url: window.location.href
        };
        try {
          if (navigator.share) {
            await navigator.share(shareData);
            showDetailAlert(t('shareCopied'));
          } else if (navigator.clipboard) {
            await navigator.clipboard.writeText(window.location.href);
            showDetailAlert(t('shareCopied'));
          } else {
            showDetailAlert(t('shareUnavailable'), 'warning');
          }
        } catch (error) {
          showDetailAlert(t('shareUnavailable'), 'warning');
        }
      };
    }
  }

  function setupContactForm() {
    const form = byId('contactForm');
    if (!form) return;
    const alertBox = byId('formAlert');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    form.querySelectorAll('input, textarea').forEach((field) => {
      field.addEventListener('input', () => field.classList.remove('is-invalid'));
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = byId('name');
      const email = byId('email');
      const message = byId('message');
      const fields = [name, email, message];
      fields.forEach((field) => field.classList.remove('is-invalid'));

      let valid = true;
      if (!name.value.trim()) {
        name.classList.add('is-invalid');
        valid = false;
      }
      if (!email.value.trim() || !emailPattern.test(email.value.trim())) {
        email.classList.add('is-invalid');
        valid = false;
      }
      if (!message.value.trim()) {
        message.classList.add('is-invalid');
        valid = false;
      }

      alertBox.innerHTML = valid
        ? `<div class="alert alert-success" role="alert">${t('formSuccess')}</div>`
        : `<div class="alert alert-danger" role="alert">${t('formError')}</div>`;

      if (valid) {
        form.reset();
      } else {
        form.querySelector('.is-invalid')?.focus();
      }
    });
  }

  function setupGlobalControls() {
    byId('languageToggle')?.addEventListener('click', () => {
      setLang(getLang() === 'ar' ? 'en' : 'ar');
      applyLanguage();
      renderHome();
      populateFilters();
      renderEventsPage();
      renderEventDetail();
    });

    byId('themeToggle')?.addEventListener('click', () => {
      setTheme(getTheme() === 'dark' ? 'light' : 'dark');
      applyTheme();
    });

    const scrollTop = byId('scrollTop');
    if (scrollTop) {
      window.addEventListener('scroll', () => scrollTop.classList.toggle('show', window.scrollY > 500));
      scrollTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }
  }

  function init() {
    applyLanguage();
    applyTheme();
    activateNav();
    setupGlobalControls();
    renderHome();
    setupFilters();
    renderEventDetail();
    setupContactForm();
  }

  return { init };
})();

document.addEventListener('DOMContentLoaded', App.init);
