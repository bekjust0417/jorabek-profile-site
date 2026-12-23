(function () {
  const translations = {
    uz: {
      nav_aria: "Asosiy navigatsiya",
      nav_home: "BOSH SAHIFA",
      nav_about: "MEN HAQIMDA",
      nav_career: "FAOLIYAT",
      nav_shelfguard: "SHELFGUARD",
      nav_contact: "ALOQA",
      menu_toggle: "Menyu",
      language_menu_aria: "Sayt tilini tanlash",
      language_menu_label: "Tilni tanlang",
      language_label: "Til",
      mobile_home: "BOSH SAHIFA",
      mobile_about: "MEN HAQIMDA",
      mobile_career: "FAOLIYAT",
      mobile_shelfguard: "SHELFGUARD",
      mobile_contact: "ALOQA",
      hero_badge: "Binafsha-pushti tumanliklar",
      hero_role: "Tadbirkor | Dasturiy mahsulotlar asoschisi | Texnologiyalar va innovatsiyalar ishqibozi",
      hero_intro: "Iqtisodiyot, moliya va bank tajribasini zamonaviy texnologiyalar, sun’iy intellekt va avtomatlashtirish bilan uyg‘unlashtiruvchi yosh tadbirkor. Hozirda ShelfGuard loyihasini ishlab chiqmoqda.",
      hero_shelfguard: "ShelfGuard loyihasi →",
      hero_about: "Men haqimda",
      hero_career: "Faoliyatim",
      hero_contact: "Aloqa",
      about_badge: "ABOUT — Oltin va pushti kosmik muhit",
      nav_about_title: "Men haqimda",
      bio_title: "Biografik ma’lumotlar",
      full_name_label: "To‘liq ism-sharif",
      birth_date_label: "Tug‘ilgan sana",
      birth_place_label: "Tug‘ilgan joy",
      birth_place: "O‘zbekiston Respublikasi, Namangan viloyati, Mingbuloq tumani",
      profession_label: "Kasbiy yo‘nalish",
      profession: "Tadbirkor, dasturiy mahsulotlar va texnologik loyihalar asoschisi",
      bio_text: "Boronov Jorabek O‘zbekiston Respublikasi Namangan viloyati Mingbuloq tumanida tug‘ilgan. U iqtisodiyot, moliya va bank sohasida tajriba orttirgan, keyinchalik sun’iy intellekt, dasturiy mahsulotlar, avtomatlashtirish va raqamli biznes yo‘nalishlariga qiziqib, innovatsion loyihalar ustida ishlamoqda.",
      education_title: "Ta’lim tarixi",
      school: "Namangan viloyati Mingbuloq tumani 14-sonli umumta’lim maktabi",
      college: "Jomashuy melioratsiya kasb-hunar kolleji",
      university: "Namangan davlat universiteti",
      speciality: "Mutaxassisligi: Iqtisodiyot (soha va tarmoqlar bo‘yicha)",
      goals_title: "Shaxsiy maqsadlar",
      goals_text: "Kelajakdagi asosiy maqsad — zamonaviy texnologiyalar sohasida professional rivojlanish, o‘z dasturiy mahsulotlarini yaratish, innovatsion loyihalarni amaliyotga tatbiq etish va raqamli tadbirkorlik yo‘nalishini kengaytirish. Asosiy intilish — foydali texnologik yechimlar yaratish va g‘oyalarni real mahsulotlarga aylantirish.",
      career_badge: "CAREER — Ko‘k-binafsha galaktika",
      career_title: "Mehnat faoliyatim",
      career1_title: "Mingbuloq tumani Moliya bo‘limi",
      career1_text: "Moliya sohasida dastlabki amaliy tajriba. Moliyaviy jarayonlar va tashkilot faoliyatini yuritish bo‘yicha tajriba.",
      career2_title: "O‘zbekiston Milliy banki, Namangan filiali",
      career2_text: "Birinchi toifali mutaxassis. Bank xizmatlari, mijozlar bilan ishlash va moliyaviy operatsiyalar bo‘yicha tajriba.",
      career3_title: "Ipak Yo‘li banki, Namangan mikroqarzlar bo‘limi",
      career3_text: "Birinchi toifali mutaxassis. Mikroqarz yo‘nalishi, mijozlar va bank xizmatlari bo‘yicha amaliy tajriba.",
      career4_year: "2026-yildan",
      career4_title: "Axborot texnologiyalari va dasturiy mahsulotlar",
      career4_text: "Dasturiy mahsulotlar, sun’iy intellekt, avtomatlashtirish va texnologik loyihalar ustida faoliyat.",
      career4_note: "ShelfGuard loyihasi ishlab chiqish bosqichida.",
      shelfguard_badge: "SHELFGUARD — Texnologik futuristik kosmos",
      shelfguard_status: "Ishlab chiqish bosqichida · 2026-yildan",
      shelfguard_project: "Dasturiy mahsulot loyihasi",
      shelfguard_desc: "ShelfGuard — biznes jarayonlarini raqamlashtirish, nazorat qilish va avtomatlashtirishga qaratilgan dasturiy mahsulot konsepsiyasi.",
      shelfguard_goal: "Loyiha biznes jarayonlarini samarali boshqarish, nazorat mexanizmlarini takomillashtirish va inson mehnatini yengillashtirish maqsadida ishlab chiqilmoqda.",
      founder_label: "Asoschi va ishlab chiquvchi",
      started_label: "Boshlangan yil",
      started_since: "2026-yildan",
      official_link_label: "Rasmiy havola",
      official_link: "Rasmiy ishga tushirish bilan e’lon qilinadi.",
      jorabek_uz: "Shaxsiy brend va raqamli faoliyat yo‘nalishi. Texnologiyalar, sun’iy intellekt, dasturiy mahsulotlar, innovatsion g‘oyalar va raqamli kontentni rivojlantirishga qaratilgan.",
      interests_title: "Qiziqishlari",
      interest_ai: "Sun’iy intellekt va AI agentlar",
      interest_software: "Dasturlash va dasturiy mahsulotlar yaratish",
      interest_automation: "Raqamli texnologiyalar va biznes jarayonlarini avtomatlashtirish",
      interest_startups: "Tadbirkorlik, startaplar va innovatsion g‘oyalar",
      interest_video: "Video montaj, grafik dizayn va vizual effektlar",
      interest_brand: "Shaxsiy brend va raqamli kontent yaratish",
      interest_fitness: "Sport, fitness va jismoniy rivojlanish",
      interest_cars: "Avtomobillar va elektromobillar",
      interest_travel: "Tabiat, tog‘lar va ko‘l sayohatlari",
      interest_movies: "Detektiv, romantik, jangari va triller janridagi filmlar",
      contact_badge: "CONTACT — Pushti, binafsha va oltin portal",
      contact_title: "Aloqa portali",
      social_title: "Ijtimoiy tarmoqlar va havolalar",
      social_text: "Shaxsiy sahifalar va loyiha havolalari:",
      website_link: "Veb-sayt ↗",
      cosmos_credit: "Kosmos: NASA, ESA, CSA, STScI (JWST / Hubble)",
      message_title: "Xabar yuborish",
      name_placeholder: "Ismingiz",
      message_placeholder: "Xabaringiz...",
      prepare_message: "Xabarni tayyorlash",
      footer_text: "Biografik ma’lumotlar muallif tomonidan taqdim etilgan.",
      contact_thanks: "Rahmat, {name}! Xabaringiz tayyorlandi.",
      page_title: "Boronov Jorabek Ulug‘bek o‘g‘li — Tadbirkor va Texnologiyalar Mutaxassisi",
      meta_description: "Boronov Jorabek Ulug‘bek o‘g‘li — tadbirkor, sun’iy intellekt va dasturiy mahsulotlar yo‘nalishidagi mutaxassis."
    },
    en: {
      nav_aria: "Main navigation",
      nav_home: "HOME", nav_about: "ABOUT", nav_career: "CAREER", nav_shelfguard: "SHELFGUARD", nav_contact: "CONTACT",
      menu_toggle: "Menu", language_menu_aria: "Choose website language", language_menu_label: "Choose language",
      language_label: "Language",
      mobile_home: "HOME — Home", mobile_about: "ABOUT — About me", mobile_career: "CAREER — Career", mobile_shelfguard: "SHELFGUARD — My project", mobile_contact: "CONTACT — Contact",
      hero_badge: "Purple-pink nebulas",
      hero_role: "Entrepreneur | Software Product Founder | Technology and Innovation Enthusiast",
      hero_intro: "A young entrepreneur combining economics, finance and banking experience with modern technology, artificial intelligence and automation. Currently developing the ShelfGuard project.",
      hero_shelfguard: "ShelfGuard project →", hero_about: "About me", hero_career: "My career", hero_contact: "Contact",
      about_badge: "ABOUT — Gold and pink cosmic environment", nav_about_title: "About me",
      bio_title: "Biographical information", full_name_label: "Full name", birth_date_label: "Date of birth", birth_place_label: "Place of birth",
      birth_place: "Republic of Uzbekistan, Namangan Region, Mingbulak District",
      profession_label: "Professional field", profession: "Entrepreneur and founder of software products and technology projects",
      bio_text: "Boronov Jorabek was born in Mingbulak District of Namangan Region, Republic of Uzbekistan. He gained experience in economics, finance and banking, and later became interested in artificial intelligence, software products, automation and digital business, working on innovative projects.",
      education_title: "Education", school: "Secondary School No. 14, Mingbulak District, Namangan Region",
      college: "Jomashuy Vocational College of Land Reclamation", university: "Namangan State University",
      speciality: "Specialization: Economics (by sectors and industries)",
      goals_title: "Personal goals",
      goals_text: "My main future goal is professional growth in modern technology, creating my own software products, applying innovative projects in practice and expanding digital entrepreneurship. My primary aspiration is to create useful technological solutions and turn ideas into real products.",
      career_badge: "CAREER — Blue-purple galaxy", career_title: "My career",
      career1_title: "Finance Department, Mingbulak District",
      career1_text: "Initial practical experience in finance, including financial processes and organizational operations.",
      career2_title: "National Bank of Uzbekistan, Namangan Branch",
      career2_text: "First-category specialist with experience in banking services, customer relations and financial transactions.",
      career3_title: "Ipak Yoli Bank, Namangan Microcredit Department",
      career3_text: "First-category specialist with practical experience in microcredit, customer relations and banking services.",
      career4_year: "From 2026", career4_title: "Information Technology and Software Products",
      career4_text: "Working with software products, artificial intelligence, automation and technology projects.",
      career4_note: "The ShelfGuard project is in development.",
      shelfguard_badge: "SHELFGUARD — Futuristic technology cosmos", shelfguard_status: "In development · Since 2026",
      shelfguard_project: "Software product project",
      shelfguard_desc: "ShelfGuard is a software product concept focused on digitizing, monitoring and automating business processes.",
      shelfguard_goal: "The project is being developed to improve the efficiency of business processes, enhance monitoring mechanisms and reduce manual work.",
      founder_label: "Founder and developer", started_label: "Started", started_since: "Since 2026",
      official_link_label: "Official link", official_link: "The official launch will be announced.",
      jorabek_uz: "A personal brand and digital activity direction focused on technology, artificial intelligence, software products, innovative ideas and digital content.",
      interests_title: "Interests",
      interest_ai: "Artificial intelligence and AI agents", interest_software: "Programming and creating software products",
      interest_automation: "Digital technology and business process automation", interest_startups: "Entrepreneurship, startups and innovative ideas",
      interest_video: "Video editing, graphic design and visual effects", interest_brand: "Personal branding and digital content creation",
      interest_fitness: "Sports, fitness and physical development", interest_cars: "Cars and electric vehicles",
      interest_travel: "Nature, mountain and lake travel", interest_movies: "Detective, romantic, action and thriller movies",
      contact_badge: "CONTACT — Pink, purple and gold portal", contact_title: "Contact portal",
      social_title: "Social networks and links", social_text: "Personal pages and project links:",
      website_link: "Website ↗", cosmos_credit: "Cosmos: NASA, ESA, CSA, STScI (JWST / Hubble)",
      message_title: "Send a message", name_placeholder: "Your name", message_placeholder: "Your message...",
      prepare_message: "Prepare message", footer_text: "Biographical information provided by the author.",
      contact_thanks: "Thank you, {name}! Your message is ready.",
      page_title: "Boronov Jorabek Ulugbek — Entrepreneur and Technology Specialist",
      meta_description: "Boronov Jorabek Ulugbek — entrepreneur and specialist in artificial intelligence and software products."
    },
    ru: {
      nav_aria: "Основная навигация",
      nav_home: "ГЛАВНАЯ", nav_about: "ОБО МНЕ", nav_career: "КАРЬЕРА", nav_shelfguard: "SHELFGUARD", nav_contact: "КОНТАКТЫ",
      menu_toggle: "Меню", language_menu_aria: "Выбрать язык сайта", language_menu_label: "Выберите язык",
      language_label: "Язык",
      mobile_home: "ГЛАВНАЯ", mobile_about: "ОБО МНЕ", mobile_career: "КАРЬЕРА", mobile_shelfguard: "SHELFGUARD — Проект", mobile_contact: "КОНТАКТЫ",
      hero_badge: "Фиолетово-розовые туманности",
      hero_role: "Предприниматель | Основатель программных продуктов | Энтузиаст технологий и инноваций",
      hero_intro: "Молодой предприниматель, совмещающий опыт в экономике, финансах и банковском деле с современными технологиями, искусственным интеллектом и автоматизацией. В настоящее время разрабатывает проект ShelfGuard.",
      hero_shelfguard: "Проект ShelfGuard →", hero_about: "Обо мне", hero_career: "Моя карьера", hero_contact: "Контакты",
      about_badge: "ABOUT — Золотая и розовая космическая среда", nav_about_title: "Обо мне",
      bio_title: "Биографические данные", full_name_label: "Полное имя", birth_date_label: "Дата рождения", birth_place_label: "Место рождения",
      birth_place: "Республика Узбекистан, Наманганская область, Мингбулакский район",
      profession_label: "Профессиональное направление", profession: "Предприниматель и основатель программных продуктов и технологических проектов",
      bio_text: "Боронов Жорабек родился в Мингбулакском районе Наманганской области Республики Узбекистан. Он получил опыт в сфере экономики, финансов и банковского дела, а затем заинтересовался искусственным интеллектом, программными продуктами, автоматизацией и цифровым бизнесом и начал работать над инновационными проектами.",
      education_title: "Образование", school: "14-я общеобразовательная школа Мингбулакского района Наманганской области",
      college: "Джомашуйский профессиональный колледж по мелиорации", university: "Наманганский государственный университет",
      speciality: "Специализация: Экономика (по отраслям и сферам)",
      goals_title: "Личные цели",
      goals_text: "Основная цель на будущее — профессиональное развитие в сфере современных технологий, создание собственных программных продуктов, практическое внедрение инновационных проектов и расширение цифрового предпринимательства. Главное стремление — создавать полезные технологические решения и превращать идеи в реальные продукты.",
      career_badge: "CAREER — Сине-фиолетовая галактика", career_title: "Моя профессиональная деятельность",
      career1_title: "Финансовый отдел Мингбулакского района",
      career1_text: "Начальный практический опыт в сфере финансов, финансовых процессов и организационной деятельности.",
      career2_title: "Национальный банк Узбекистана, Наманганский филиал",
      career2_text: "Специалист первой категории. Опыт работы с банковскими услугами, клиентами и финансовыми операциями.",
      career3_title: "Банк Ипак Йули, отдел микрозаймов Намангана",
      career3_text: "Специалист первой категории. Практический опыт в сфере микрокредитования, работы с клиентами и банковских услуг.",
      career4_year: "С 2026 года", career4_title: "Информационные технологии и программные продукты",
      career4_text: "Работа над программными продуктами, искусственным интеллектом, автоматизацией и технологическими проектами.",
      career4_note: "Проект ShelfGuard находится в стадии разработки.",
      shelfguard_badge: "SHELFGUARD — Футуристический технологический космос", shelfguard_status: "В разработке · С 2026 года",
      shelfguard_project: "Проект программного продукта",
      shelfguard_desc: "ShelfGuard — концепция программного продукта для цифровизации, мониторинга и автоматизации бизнес-процессов.",
      shelfguard_goal: "Проект разрабатывается с целью повышения эффективности бизнес-процессов, совершенствования механизмов контроля и облегчения ручного труда.",
      founder_label: "Основатель и разработчик", started_label: "Год начала", started_since: "С 2026 года",
      official_link_label: "Официальная ссылка", official_link: "Официальный запуск будет объявлен.",
      jorabek_uz: "Персональный бренд и направление цифровой деятельности, ориентированные на технологии, искусственный интеллект, программные продукты, инновационные идеи и цифровой контент.",
      interests_title: "Интересы",
      interest_ai: "Искусственный интеллект и AI-агенты", interest_software: "Программирование и создание программных продуктов",
      interest_automation: "Цифровые технологии и автоматизация бизнес-процессов", interest_startups: "Предпринимательство, стартапы и инновационные идеи",
      interest_video: "Монтаж видео, графический дизайн и визуальные эффекты", interest_brand: "Персональный бренд и создание цифрового контента",
      interest_fitness: "Спорт, фитнес и физическое развитие", interest_cars: "Автомобили и электромобили",
      interest_travel: "Природа, горные и озёрные поездки", interest_movies: "Детективы, мелодрамы, боевики и триллеры",
      contact_badge: "CONTACT — Розово-фиолетовый и золотой портал", contact_title: "Портал связи",
      social_title: "Социальные сети и ссылки", social_text: "Личные страницы и ссылки на проекты:",
      website_link: "Веб-сайт ↗", cosmos_credit: "Космос: NASA, ESA, CSA, STScI (JWST / Hubble)",
      message_title: "Отправить сообщение", name_placeholder: "Ваше имя", message_placeholder: "Ваше сообщение...",
      prepare_message: "Подготовить сообщение", footer_text: "Биографические данные предоставлены автором.",
      contact_thanks: "Спасибо, {name}! Ваше сообщение подготовлено.",
      page_title: "Боронов Жорабек Улугбек — Предприниматель и специалист по технологиям",
      meta_description: "Боронов Жорабек Улугбек — предприниматель и специалист по искусственному интеллекту и программным продуктам."
    },
    tr: {
      nav_aria: "Ana navigasyon",
      nav_home: "ANA SAYFA", nav_about: "HAKKIMDA", nav_career: "KARIYER", nav_shelfguard: "SHELFGUARD", nav_contact: "İLETİŞİM",
      menu_toggle: "Menü", language_menu_aria: "Site dilini seç", language_menu_label: "Dil seçin",
      language_label: "Dil",
      mobile_home: "ANA SAYFA", mobile_about: "HAKKIMDA", mobile_career: "KARIYER", mobile_shelfguard: "SHELFGUARD — Projem", mobile_contact: "İLETİŞİM",
      hero_badge: "Mor-pembe bulutsular",
      hero_role: "Girişimci | Yazılım Ürünleri Kurucusu | Teknoloji ve İnovasyon Meraklısı",
      hero_intro: "Ekonomi, finans ve bankacılık deneyimini modern teknolojiler, yapay zekâ ve otomasyonla birleştiren genç bir girişimci. Şu anda ShelfGuard projesini geliştirmektedir.",
      hero_shelfguard: "ShelfGuard projesi →", hero_about: "Hakkımda", hero_career: "Kariyerim", hero_contact: "İletişim",
      about_badge: "ABOUT — Altın ve pembe kozmik ortam", nav_about_title: "Hakkımda",
      bio_title: "Biyografik bilgiler", full_name_label: "Ad soyad", birth_date_label: "Doğum tarihi", birth_place_label: "Doğum yeri",
      birth_place: "Özbekistan Cumhuriyeti, Namangan Vilayeti, Mingbülak İlçesi",
      profession_label: "Meslek alanı", profession: "Girişimci ve yazılım ürünleri ile teknolojik projelerin kurucusu",
      bio_text: "Boronov Jorabek, Özbekistan Cumhuriyeti Namangan Vilayeti Mingbülak İlçesi’nde doğdu. Ekonomi, finans ve bankacılık alanlarında deneyim kazandı; ardından yapay zekâ, yazılım ürünleri, otomasyon ve dijital işletmelere ilgi duyarak yenilikçi projeler üzerinde çalışmaya başladı.",
      education_title: "Eğitim geçmişi", school: "Namangan Vilayeti Mingbülak İlçesi 14 numaralı genel ortaokulu",
      college: "Comashuy Meliorasyon Meslek Koleji", university: "Namangan Devlet Üniversitesi",
      speciality: "Uzmanlık alanı: Ekonomi (sektörler ve endüstriler)",
      goals_title: "Kişisel hedefler",
      goals_text: "Gelecekteki temel hedefim modern teknolojiler alanında profesyonel gelişim sağlamak, kendi yazılım ürünlerimi oluşturmak, yenilikçi projeleri uygulamaya geçirmek ve dijital girişimcilik alanını genişletmektir. En önemli amaç, faydalı teknolojik çözümler üretmek ve fikirleri gerçek ürünlere dönüştürmektir.",
      career_badge: "CAREER — Mavi-mor galaksi", career_title: "İş kariyerim",
      career1_title: "Mingbülak İlçesi Maliye Dairesi",
      career1_text: "Finans alanında ilk pratik deneyim. Mali süreçler ve kurumsal faaliyetlerle ilgili deneyim.",
      career2_title: "Özbekistan Ulusal Bankası, Namangan Şubesi",
      career2_text: "Birinci kategori uzman. Bankacılık hizmetleri, müşteri ilişkileri ve finansal işlemler konusunda deneyim.",
      career3_title: "Ipak Yoli Bankası, Namangan Mikro Kredi Bölümü",
      career3_text: "Birinci kategori uzman. Mikro kredi, müşteri ilişkileri ve bankacılık hizmetleri alanında pratik deneyim.",
      career4_year: "2026’dan itibaren", career4_title: "Bilgi Teknolojileri ve Yazılım Ürünleri",
      career4_text: "Yazılım ürünleri, yapay zekâ, otomasyon ve teknolojik projeler üzerinde çalışmaktadır.",
      career4_note: "ShelfGuard projesi geliştirme aşamasındadır.",
      shelfguard_badge: "SHELFGUARD — Teknolojik futuristik kozmos", shelfguard_status: "Geliştirme aşamasında · 2026’dan itibaren",
      shelfguard_project: "Yazılım ürünü projesi",
      shelfguard_desc: "ShelfGuard, iş süreçlerini dijitalleştirmeye, izlemeye ve otomatikleştirmeye odaklanan bir yazılım ürünü konseptidir.",
      shelfguard_goal: "Proje, iş süreçlerinin verimliliğini artırmak, izleme mekanizmalarını geliştirmek ve insan emeğini hafifletmek amacıyla geliştirilmektedir.",
      founder_label: "Kurucu ve geliştirici", started_label: "Başlangıç yılı", started_since: "2026’dan itibaren",
      official_link_label: "Resmî bağlantı", official_link: "Resmî lansman duyurulacaktır.",
      jorabek_uz: "Teknoloji, yapay zekâ, yazılım ürünleri, yenilikçi fikirler ve dijital içerik geliştirmeye odaklanan kişisel marka ve dijital faaliyet alanı.",
      interests_title: "İlgi alanları",
      interest_ai: "Yapay zekâ ve yapay zekâ ajanları", interest_software: "Programlama ve yazılım ürünleri oluşturma",
      interest_automation: "Dijital teknolojiler ve iş süreçlerinin otomasyonu", interest_startups: "Girişimcilik, startuplar ve yenilikçi fikirler",
      interest_video: "Video düzenleme, grafik tasarım ve görsel efektler", interest_brand: "Kişisel marka ve dijital içerik oluşturma",
      interest_fitness: "Spor, fitness ve fiziksel gelişim", interest_cars: "Otomobiller ve elektrikli araçlar",
      interest_travel: "Doğa, dağ ve göl gezileri", interest_movies: "Dedektif, romantik, aksiyon ve gerilim filmleri",
      contact_badge: "CONTACT — Pembe, mor ve altın portal", contact_title: "İletişim portalı",
      social_title: "Sosyal ağlar ve bağlantılar", social_text: "Kişisel sayfalar ve proje bağlantıları:",
      website_link: "Web sitesi ↗", cosmos_credit: "Uzay: NASA, ESA, CSA, STScI (JWST / Hubble)",
      message_title: "Mesaj gönder", name_placeholder: "Adınız", message_placeholder: "Mesajınız...",
      prepare_message: "Mesajı hazırla", footer_text: "Biyografik bilgiler yazar tarafından sağlanmıştır.",
      contact_thanks: "Teşekkürler, {name}! Mesajınız hazırlandı.",
      page_title: "Boronov Jorabek Ulugbek — Girişimci ve Teknoloji Uzmanı",
      meta_description: "Boronov Jorabek Ulugbek — girişimci ve yapay zekâ ile yazılım ürünleri uzmanı."
    }
  };

  const languageMeta = {
    uz: { flag: "🇺🇿", code: "UZ" },
    en: { flag: "🇬🇧", code: "EN" },
    ru: { flag: "🇷🇺", code: "RU" },
    tr: { flag: "🇹🇷", code: "TR" }
  };

  window.SITE_TRANSLATIONS = translations;

  function applyLanguage(language) {
    if (!translations[language]) language = "uz";
    window.SITE_LANGUAGE = language;
    try { localStorage.setItem("siteLanguage", language); } catch (_) {}
    document.documentElement.lang = language;

    const dict = translations[language];
    document.querySelectorAll("[data-i18n]").forEach(element => {
      const key = element.dataset.i18n;
      if (dict[key] !== undefined) element.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
      const key = element.dataset.i18nPlaceholder;
      if (dict[key] !== undefined) element.placeholder = dict[key];
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(element => {
      const key = element.dataset.i18nAria;
      if (dict[key] !== undefined) element.setAttribute("aria-label", dict[key]);
    });
    document.title = dict.page_title;
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) metaDescription.setAttribute("content", dict.meta_description);

    const meta = languageMeta[language];
    document.getElementById("language-flag").textContent = meta.flag;
    document.getElementById("language-code").textContent = meta.code;
    document.querySelectorAll(".language-option").forEach(option => {
      const active = option.dataset.language === language;
      option.classList.toggle("is-active", active);
      if (active) option.setAttribute("aria-current", "true");
      else option.removeAttribute("aria-current");
    });

    const status = document.getElementById("c-status");
    if (status && status.style.display !== "none") {
      const name = document.getElementById("c-name").dataset.lastName || "";
      status.textContent = dict.contact_thanks.replace("{name}", name);
    }
  }

  window.applySiteLanguage = applyLanguage;

  document.addEventListener("DOMContentLoaded", () => {
    let saved = "uz";
    try { saved = localStorage.getItem("siteLanguage") || "uz"; } catch (_) {}
    applyLanguage(saved);

    const toggle = document.getElementById("language-toggle");
    const menu = document.getElementById("language-menu");
    toggle.addEventListener("click", event => {
      event.stopPropagation();
      const open = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    document.querySelectorAll(".language-option").forEach(option => {
      option.addEventListener("click", () => {
        applyLanguage(option.dataset.language);
        menu.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
    document.addEventListener("click", event => {
      if (!menu.contains(event.target) && event.target !== toggle) {
        menu.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        menu.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  });
})();
