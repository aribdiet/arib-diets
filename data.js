/* ARIB DIETS : textes de l'interface et contenus.
   Statuts d'article : "brouillon" -> "a-valider" -> "publie".
   Seuls les articles "publie" apparaissent sur le site public. */
window.UI = {
  fr: {
    dir: 'ltr', name: 'Français',
    foodsTitle: 'Composition des aliments', foodsIntro: 'Énergie, protéines, sucres, acides gras, minéraux et vitamines de 3 484 aliments, d’après la table officielle Ciqual 2025 de l’Anses, avec un recalcul selon votre portion.', foodsCta: 'Chercher un aliment',
    nav: { home: 'Accueil', articles: 'Articles', dossiers: 'Dossiers', outils: 'Outils', aliments: 'Aliments', 'a-propos': 'À propos', contact: 'Rendez-vous' },
    heroTitle: 'Une nutrition fondée sur la science, avec les saveurs de chez nous.',
    heroText: 'Articles, dossiers et outils pratiques rédigés par un professionnel de la diététique. Chaque conseil s’appuie sur des références de moins de cinq ans.',
    heroCta: 'Lire les articles', heroCta2: 'Prendre rendez-vous',
    pillars: [['Références récentes', 'Sources de moins de 5 ans, citées au format Vancouver.'], ['Relu avant publication', 'Chaque article est validé par le diététicien avant d’être mis en ligne.'], ['Trois langues', 'Tout le contenu en arabe, en français et en anglais.']],
    latest: 'Derniers articles', allArticles: 'Tous les articles', dossiersTitle: 'Dossiers thématiques', dossiersIntro: 'Des collections d’articles pour approfondir un sujet.',
    toolsTitle: 'Outils pour les patients', toolsIntro: 'Des calculateurs simples pour faire le point sur votre santé et votre alimentation. Chaque outil explique sa formule et cite ses sources.', soon: 'Bientôt',
    read: 'Lire', minutes: 'min de lecture', refs: 'Références', keyPoints: 'À retenir', back: 'Retour aux articles', inDossier: 'Articles du dossier', noArticle: 'Aucun article publié pour l’instant dans ce dossier.',
    sample: 'Contenu d’exemple pour la mise en page, à valider ou remplacer.',
    aboutTitle: 'À propos', aboutText: 'ARIB DIETS accompagne chacun vers une alimentation équilibrée, adaptée à sa culture et à sa santé, en s’appuyant sur les données scientifiques les plus récentes.',
    aboutFields: [['Lieu de consultation', 'Clinique Internationale Al Badie, 355, lotissement Jardins El Badie, route d’Aïn Chkef, Fès 30000']],
    cv: [
      ['Formation', ['Master international en nutrition et diététique, spécialité nutrition clinique : Universidad Europea del Atlántico / FUNIBER, 2024–2026. Projet final : guide nutritionnel adapté à la population marocaine (9,25/10).', 'Diplôme d’État de diététicien, santé publique : IFCS, 2003–2006.']],
      ['Expérience', ['Diététicien-nutritionniste, CHU Fès : depuis 2009.']],
      ['Bénévolat', ['Responsable de l’éducation nutritionnelle collective, Association ISAAD de néphrologie : 2011.']],
      ['Certifications', ['Nutrition and Lifestyle in Pregnancy : Ludwig-Maximilians-Universität München (Coursera), 2026.', 'Formation au régime pauvre en FODMAP : Monash University.', 'Ketogenic Diet: Keto Nutrition Health Coach Certification (Udemy).']]
    ],
    verify: 'Voir le certificat',
    specialties: 'Spécialités : nutrition clinique, maladie rénale, grossesse, troubles digestifs (FODMAP).',
    aboutMethod: 'Notre méthode éditoriale', aboutMethodList: ['Sources primaires : OMS, ANSES, EFSA, études publiées sur PubMed.', 'Références de moins de cinq ans, au format Vancouver.', 'Aucun article publié sans relecture et validation.', 'Ces contenus informent et ne remplacent pas une consultation.'],
    contactTitle: 'Prendre rendez-vous', contactIntro: 'Laissez vos coordonnées et nous vous recontacterons pour fixer une consultation.',
    f: { name: 'Nom complet', phone: 'Téléphone', email: 'E-mail', reason: 'Motif de consultation', reasons: ['Perte de poids', 'Diabète', 'Grossesse et allaitement', 'Sport', 'Autre'], msg: 'Message', send: 'Envoyer la demande' },
    sent: 'Merci. La prise de rendez-vous en ligne sera activée à l’étape 4 ; votre demande n’a pas été envoyée dans cet aperçu.',
    coords: 'Coordonnées', phone: 'Rendez-vous : 06 65 20 24 55', phone2: 'Standard de la clinique : 05 35 97 15 00', address: 'Adresse : Clinique Internationale Al Badie, 355, lotissement Jardins El Badie, route d’Aïn Chkef, Fès 30000', hours: 'Horaires : du lundi au vendredi à partir de 17h00, le samedi à partir de 10h00',
    review: 'Espace de relecture', reviewIntro: 'Visible uniquement par vous. Les articles « brouillon » et « à valider » ne sont pas publiés.',
    status: { brouillon: 'Brouillon', 'a-valider': 'À valider', publie: 'Publié' },
    footer: 'Les informations de ce site sont générales et ne remplacent pas l’avis d’un professionnel de santé.', preview: 'Aperçu de développement'
  },
  ar: {
    dir: 'rtl', name: 'العربية',
    foodsTitle: 'تركيبة الأغذية', foodsIntro: 'الطاقة والبروتينات والسكريات والأحماض الدهنية والمعادن والفيتامينات لـ 3484 غذاءً، حسب الجدول الرسمي Ciqual 2025 للوكالة الفرنسية Anses، مع إعادة الحساب حسب حصتك.', foodsCta: 'ابحث عن غذاء',
    nav: { home: 'الرئيسية', articles: 'المقالات', dossiers: 'الملفات', outils: 'الأدوات', aliments: 'الأغذية', 'a-propos': 'من نحن', contact: 'حجز موعد' },
    heroTitle: 'تغذية مبنية على العلم، بنكهة مطبخنا.',
    heroText: 'مقالات وملفات وأدوات عملية يكتبها مختص في التغذية. كل نصيحة تستند إلى مراجع لا يتجاوز عمرها خمس سنوات.',
    heroCta: 'اقرأ المقالات', heroCta2: 'احجز موعدًا',
    pillars: [['مراجع حديثة', 'مصادر لا يتجاوز عمرها 5 سنوات، موثّقة بأسلوب فانكوفر.'], ['مراجعة قبل النشر', 'يُراجَع كل مقال ويُعتمد من طرف أخصائي التغذية قبل نشره.'], ['ثلاث لغات', 'كل المحتوى بالعربية والفرنسية والإنجليزية.']],
    latest: 'أحدث المقالات', allArticles: 'كل المقالات', dossiersTitle: 'ملفات موضوعية', dossiersIntro: 'مجموعات من المقالات للتعمق في موضوع معيّن.',
    toolsTitle: 'أدوات للمرضى', toolsIntro: 'حاسبات بسيطة لتقييم صحتك ونظامك الغذائي. كل أداة تشرح معادلتها وتذكر مصادرها.', soon: 'قريبًا',
    read: 'اقرأ', minutes: 'دقائق قراءة', refs: 'المراجع', keyPoints: 'خلاصة', back: 'العودة إلى المقالات', inDossier: 'مقالات الملف', noArticle: 'لا توجد مقالات منشورة في هذا الملف حاليًا.',
    sample: 'محتوى تجريبي لعرض التصميم، يجب اعتماده أو استبداله.',
    aboutTitle: 'من نحن', aboutText: 'ترافق ARIB DIETS كل شخص نحو تغذية متوازنة تناسب ثقافته وصحته، بالاعتماد على أحدث المعطيات العلمية.',
    aboutFields: [['مكان الاستشارة', 'المصحة الدولية البديع، 355، تجزئة حدائق البديع، طريق عين الشقف، فاس 30000']],
    cv: [
      ['التكوين', ['ماستر دولي في التغذية وعلم الحمية، تخصص التغذية السريرية: الجامعة الأوروبية الأطلسية / FUNIBER، 2024–2026. المشروع النهائي: دليل غذائي ملائم للسكان المغاربة (9,25/10).', 'دبلوم الدولة في علم الحمية، الصحة العامة: IFCS، 2003–2006.']],
      ['الخبرة المهنية', ['أخصائي حمية وتغذية، المركز الاستشفائي الجامعي بفاس: منذ 2009.']],
      ['العمل التطوعي', ['مسؤول التثقيف الغذائي الجماعي، جمعية إسعاد لأمراض الكلى: 2011.']],
      ['الشهادات', ['Nutrition and Lifestyle in Pregnancy: جامعة لودفيغ ماكسيميليان بميونخ (Coursera)، 2026.', 'تكوين في الحمية منخفضة FODMAP: جامعة موناش.', 'Ketogenic Diet: Keto Nutrition Health Coach Certification (Udemy).']]
    ],
    verify: 'عرض الشهادة',
    specialties: 'التخصصات: التغذية السريرية، أمراض الكلى، الحمل، اضطرابات الجهاز الهضمي (FODMAP).',
    aboutMethod: 'منهجيتنا في التحرير', aboutMethodList: ['مصادر أولية: منظمة الصحة العالمية، ANSES، EFSA، ودراسات منشورة في PubMed.', 'مراجع لا يتجاوز عمرها خمس سنوات، بأسلوب فانكوفر.', 'لا يُنشر أي مقال دون مراجعة واعتماد.', 'هذا المحتوى للتوعية ولا يغني عن الاستشارة.'],
    contactTitle: 'حجز موعد', contactIntro: 'اترك معلوماتك وسنتصل بك لتحديد موعد الاستشارة.',
    f: { name: 'الاسم الكامل', phone: 'الهاتف', email: 'البريد الإلكتروني', reason: 'سبب الاستشارة', reasons: ['إنقاص الوزن', 'السكري', 'الحمل والرضاعة', 'الرياضة', 'أخرى'], msg: 'رسالة', send: 'إرسال الطلب' },
    sent: 'شكرًا. سيتم تفعيل الحجز عبر الإنترنت في المرحلة 4؛ لم يُرسل طلبك في هذه المعاينة.',
    coords: 'معلومات الاتصال', phone: 'المواعيد: ‎06 65 20 24 55', phone2: 'الهاتف الرئيسي للمصحة: ‎05 35 97 15 00', address: 'العنوان: المصحة الدولية البديع، 355، تجزئة حدائق البديع، طريق عين الشقف، فاس 30000', hours: 'أوقات العمل: من الاثنين إلى الجمعة ابتداءً من الساعة 17:00، والسبت ابتداءً من الساعة 10:00',
    review: 'فضاء المراجعة', reviewIntro: 'مرئي لك فقط. المقالات «مسودة» و«للاعتماد» غير منشورة.',
    status: { brouillon: 'مسودة', 'a-valider': 'للاعتماد', publie: 'منشور' },
    footer: 'المعلومات الواردة في هذا الموقع عامة ولا تغني عن رأي مختص في الصحة.', preview: 'نسخة تجريبية'
  },
  en: {
    dir: 'ltr', name: 'English',
    foodsTitle: 'Food composition', foodsIntro: 'Energy, protein, sugars, fatty acids, minerals and vitamins for 3,484 foods, from the official Anses Ciqual 2025 table, recalculated for your portion.', foodsCta: 'Search a food',
    nav: { home: 'Home', articles: 'Articles', dossiers: 'Topics', outils: 'Tools', aliments: 'Foods', 'a-propos': 'About', contact: 'Appointments' },
    heroTitle: 'Science-based nutrition, with the flavours of home.',
    heroText: 'Articles, topic guides and practical tools written by a nutrition professional. Every recommendation is backed by references less than five years old.',
    heroCta: 'Read the articles', heroCta2: 'Book an appointment',
    pillars: [['Recent references', 'Sources under 5 years old, cited in Vancouver style.'], ['Reviewed before release', 'Every article is approved by the dietitian before it goes online.'], ['Three languages', 'All content in Arabic, French and English.']],
    latest: 'Latest articles', allArticles: 'All articles', dossiersTitle: 'Topic guides', dossiersIntro: 'Collections of articles to explore one subject in depth.',
    toolsTitle: 'Tools for patients', toolsIntro: 'Simple calculators to take stock of your health and diet. Each tool explains its formula and cites its sources.', soon: 'Soon',
    read: 'Read', minutes: 'min read', refs: 'References', keyPoints: 'Key points', back: 'Back to articles', inDossier: 'Articles in this guide', noArticle: 'No published articles in this guide yet.',
    sample: 'Sample content for layout, to be approved or replaced.',
    aboutTitle: 'About', aboutText: 'ARIB DIETS helps everyone towards a balanced diet that fits their culture and health, guided by the latest scientific evidence.',
    aboutFields: [['Practice location', 'Al Badie International Clinic, 355 Jardins El Badie estate, Route d’Aïn Chkef, Fez 30000']],
    cv: [
      ['Education', ['International Master in Nutrition and Dietetics, clinical nutrition specialty: Universidad Europea del Atlántico / FUNIBER, 2024–2026. Final project: a nutrition guide adapted to the Moroccan population (9.25/10).', 'State Diploma in Dietetics, public health: IFCS, 2003–2006.']],
      ['Experience', ['Dietitian-nutritionist, Fez University Hospital (CHU Fès): since 2009.']],
      ['Volunteering', ['Head of group nutrition education, ISAAD Nephrology Association: 2011.']],
      ['Certifications', ['Nutrition and Lifestyle in Pregnancy: Ludwig-Maximilians-Universität München (Coursera), 2026.', 'Low FODMAP diet training: Monash University.', 'Ketogenic Diet: Keto Nutrition Health Coach Certification (Udemy).']]
    ],
    verify: 'View certificate',
    specialties: 'Specialties: clinical nutrition, kidney disease, pregnancy, digestive disorders (FODMAP).',
    aboutMethod: 'Our editorial method', aboutMethodList: ['Primary sources: WHO, ANSES, EFSA and studies indexed in PubMed.', 'References under five years old, in Vancouver style.', 'No article is published without review and approval.', 'This content informs and does not replace a consultation.'],
    contactTitle: 'Book an appointment', contactIntro: 'Leave your details and we will contact you to schedule a consultation.',
    f: { name: 'Full name', phone: 'Phone', email: 'Email', reason: 'Reason for visit', reasons: ['Weight loss', 'Diabetes', 'Pregnancy and breastfeeding', 'Sport', 'Other'], msg: 'Message', send: 'Send request' },
    sent: 'Thank you. Online booking will be switched on in step 4; your request was not sent from this preview.',
    coords: 'Contact details', phone: 'Appointments: +212 6 65 20 24 55', phone2: 'Clinic switchboard: +212 5 35 97 15 00', address: 'Address: Al Badie International Clinic, 355 Jardins El Badie estate, Route d’Aïn Chkef, Fez 30000, Morocco', hours: 'Opening hours: Monday to Friday from 5:00 pm, Saturday from 10:00 am',
    review: 'Review area', reviewIntro: 'Visible to you only. Articles in "draft" or "to approve" are not published.',
    status: { brouillon: 'Draft', 'a-valider': 'To approve', publie: 'Published' },
    footer: 'The information on this site is general and does not replace the advice of a health professional.', preview: 'Development preview'
  }
};

window.CERT_LINKS = ['https://www.coursera.org/account/accomplishments/records/ZUMH02WCNRWZ', 'https://members.monashfodmap.com/lms/certificate/download/13/15882', 'https://www.udemy.com/certificate/UC-ee0284a8-69ed-4c53-99b2-471b5ce9f973/'];

window.DOSSIERS = [
  { id: 'sucres', color: '#d64933', title: { fr: 'Sucres et édulcorants', ar: 'السكريات والمحليات', en: 'Sugars and sweeteners' }, text: { fr: 'Sucres ajoutés, édulcorants et santé métabolique.', ar: 'السكريات المضافة والمحليات والصحة الأيضية.', en: 'Added sugars, sweeteners and metabolic health.' } },
  { id: 'equilibre', color: '#2f7d6d', title: { fr: 'Alimentation équilibrée', ar: 'التغذية المتوازنة', en: 'Balanced eating' }, text: { fr: 'Glucides, graisses, fibres : les bases d’une assiette saine.', ar: 'الكربوهيدرات والدهون والألياف: أسس الطبق الصحي.', en: 'Carbohydrates, fats, fibre: the basics of a healthy plate.' } },
  { id: 'diabete', color: '#1d3456', title: { fr: 'Diabète', ar: 'السكري', en: 'Diabetes' }, text: { fr: 'Prévenir et mieux vivre avec le diabète au quotidien.', ar: 'الوقاية من السكري والتعايش معه يوميًا.', en: 'Preventing diabetes and living well with it.' } },
  { id: 'grossesse', color: '#b5527a', title: { fr: 'Grossesse et allaitement', ar: 'الحمل والرضاعة', en: 'Pregnancy and breastfeeding' }, text: { fr: 'Les besoins de la mère et du bébé, étape par étape.', ar: 'احتياجات الأم والرضيع خطوة بخطوة.', en: 'What mother and baby need, step by step.' } },
  { id: 'poids', color: '#c7801f', title: { fr: 'Gestion du poids', ar: 'التحكم في الوزن', en: 'Weight management' }, text: { fr: 'Perdre ou stabiliser son poids sans régime extrême.', ar: 'إنقاص الوزن أو تثبيته دون حميات قاسية.', en: 'Losing or stabilising weight without extreme diets.' } },
  { id: 'cuisine', color: '#5b6fb5', title: { fr: 'Cuisine marocaine santé', ar: 'المطبخ المغربي الصحي', en: 'Healthy Moroccan cooking' }, text: { fr: 'Tajines, couscous et soupes revisités avec équilibre.', ar: 'طواجن وكسكس وحساء بلمسة متوازنة.', en: 'Tagines, couscous and soups, rebalanced.' } }
];

window.TOOLS = [
  { id: 'imc', title: { fr: 'Calculateur d’IMC', ar: 'حاسبة مؤشر كتلة الجسم', en: 'BMI calculator' }, desc: { fr: 'Situez votre corpulence selon les repères de l’OMS.', ar: 'حدّد وضع وزنك حسب مرجعيات منظمة الصحة العالمية.', en: 'See where your weight stands on the WHO scale.' } },
  { id: 'poids-forme', title: { fr: 'Poids de forme', ar: 'الوزن الصحي', en: 'Healthy weight' }, desc: { fr: 'La fourchette de poids santé pour votre taille.', ar: 'مجال الوزن الصحي المناسب لطولك.', en: 'The healthy weight range for your height.' } },
  { id: 'tour-taille', title: { fr: 'Tour de taille / taille', ar: 'نسبة محيط الخصر إلى الطول', en: 'Waist-to-height ratio' }, desc: { fr: 'Évaluez la graisse abdominale, un repère du risque cardiométabolique.', ar: 'قيّم دهون البطن، وهي مؤشر على خطر أمراض القلب والأيض.', en: 'Check belly fat, a marker of cardiometabolic risk.' } },
  { id: 'calories', title: { fr: 'Besoins caloriques', ar: 'الاحتياجات من السعرات', en: 'Calorie needs' }, desc: { fr: 'Estimez votre dépense énergétique quotidienne (Mifflin-St Jeor).', ar: 'قدّر إنفاقك اليومي من الطاقة (معادلة Mifflin-St Jeor).', en: 'Estimate your daily energy needs (Mifflin-St Jeor).' } },
  { id: 'macros', title: { fr: 'Répartition des macronutriments', ar: 'توزيع المغذيات الكبرى', en: 'Macronutrient split' }, desc: { fr: 'Protéines, lipides et glucides en grammes selon vos calories.', ar: 'البروتينات والدهون والكربوهيدرات بالغرام حسب سعراتك.', en: 'Protein, fat and carbohydrate in grams for your calories.' } },
  { id: 'hydratation', title: { fr: 'Besoins en eau', ar: 'الاحتياج من الماء', en: 'Water needs' }, desc: { fr: 'Combien boire chaque jour, selon votre situation et votre activité.', ar: 'كم تشرب يوميًا حسب وضعك ونشاطك.', en: 'How much to drink each day for your situation and activity.' } },
  { id: 'repas', title: { fr: 'Planificateur de repas', ar: 'مخطط الوجبات', en: 'Meal planner' }, desc: { fr: 'Répartissez vos calories sur la journée, avec des idées de repas marocains.', ar: 'وزّع سعراتك على اليوم مع أفكار لوجبات مغربية.', en: 'Spread your calories over the day, with Moroccan meal ideas.' } },
  { id: 'grossesse', title: { fr: 'Prise de poids pendant la grossesse', ar: 'زيادة الوزن أثناء الحمل', en: 'Pregnancy weight gain' }, desc: { fr: 'La prise de poids recommandée selon votre IMC avant la grossesse.', ar: 'الزيادة الموصى بها حسب مؤشر كتلة الجسم قبل الحمل.', en: 'Recommended gain based on your pre-pregnancy BMI.' } },
  { id: 'rein', title: { fr: 'Fonction rénale (DFG)', ar: 'وظيفة الكلى (معدل الترشيح)', en: 'Kidney function (eGFR)' }, desc: { fr: 'Estimez votre DFG à partir de la créatinine (CKD-EPI 2021) et votre stade.', ar: 'قدّر معدل الترشيح الكبيبي انطلاقًا من الكرياتينين (CKD-EPI 2021) ومرحلتك.', en: 'Estimate your eGFR from creatinine (CKD-EPI 2021) and your stage.' } },
  { id: 'sel', title: { fr: 'Sel et sodium', ar: 'الملح والصوديوم', en: 'Salt and sodium' }, desc: { fr: 'Convertissez le sodium d’une étiquette en sel et comparez à la limite de l’OMS.', ar: 'حوّل الصوديوم المكتوب على الملصق إلى ملح وقارنه بحد منظمة الصحة العالمية.', en: 'Convert label sodium to salt and compare with the WHO limit.' } }
];

const WHO = 'Geneva: World Health Organization; 2023.';
window.ARTICLES = [
  {
    id: 'edulcorants-oms', status: 'publie', date: '2026-12-16', minutes: 4, dossier: 'sucres',
    title: { fr: 'Édulcorants : pourquoi l’OMS déconseille de les utiliser pour maigrir', ar: 'المحليات: لماذا لا توصي منظمة الصحة العالمية باستعمالها لإنقاص الوزن', en: 'Sweeteners: why WHO advises against using them for weight loss' },
    summary: { fr: 'En 2023, l’OMS a recommandé de ne pas utiliser les édulcorants pour contrôler son poids.', ar: 'في 2023، أوصت منظمة الصحة العالمية بعدم استعمال المحليات للتحكم في الوزن.', en: 'In 2023, WHO recommended against using non-sugar sweeteners to control body weight.' },
    body: {
      fr: ['Aspartame, sucralose, stévia : les édulcorants sont souvent présentés comme une solution pour réduire le sucre sans renoncer au goût sucré.', 'Dans sa ligne directrice de 2023, l’OMS recommande de ne pas les utiliser pour contrôler le poids ou réduire le risque de maladies non transmissibles (1). Les données ne montrent pas de bénéfice durable sur le poids chez l’adulte et l’enfant.', 'La recommandation est dite conditionnelle et ne concerne pas les personnes déjà diabétiques. La meilleure stratégie reste de réduire progressivement le goût sucré de l’alimentation.'],
      ar: ['الأسبارتام والسكرالوز والستيفيا: تُقدَّم المحليات غالبًا كحل لتقليل السكر دون التخلي عن المذاق الحلو.', 'في توجيهاتها لسنة 2023، توصي منظمة الصحة العالمية بعدم استعمالها للتحكم في الوزن أو لتقليل خطر الأمراض غير السارية (1)، إذ لا تُظهر المعطيات فائدة دائمة على الوزن لدى البالغين والأطفال.', 'هذه التوصية مشروطة ولا تشمل الأشخاص المصابين بالسكري مسبقًا. وتبقى أفضل استراتيجية هي التقليل التدريجي من المذاق الحلو في النظام الغذائي.'],
      en: ['Aspartame, sucralose, stevia: sweeteners are often presented as a way to cut sugar without giving up sweetness.', 'In its 2023 guideline, WHO recommends against using them to control body weight or reduce the risk of noncommunicable diseases (1). The evidence shows no lasting benefit on weight in adults or children.', 'The recommendation is conditional and does not apply to people who already have diabetes. The best strategy remains gradually reducing the sweetness of the diet.']
    },
    points: { fr: ['Pas de bénéfice durable sur le poids', 'Réduire progressivement le goût sucré', 'Préférer l’eau aux boissons « light »'], ar: ['لا فائدة دائمة على الوزن', 'التقليل التدريجي من المذاق الحلو', 'تفضيل الماء على المشروبات «الخفيفة»'], en: ['No lasting benefit on weight', 'Gradually reduce sweetness', 'Choose water over "diet" drinks'] },
    refs: ['World Health Organization. Use of non-sugar sweeteners: WHO guideline. ' + WHO]
  },
  {
    id: 'glucides-qualite', status: 'publie', date: '2026-12-16', minutes: 5, dossier: 'equilibre',
    title: { fr: 'Glucides : la qualité compte plus que la quantité', ar: 'الكربوهيدرات: الجودة أهم من الكمية', en: 'Carbohydrates: quality matters more than quantity' },
    summary: { fr: 'Céréales complètes, légumes, fruits et légumineuses : les sources de glucides à privilégier.', ar: 'الحبوب الكاملة والخضر والفواكه والبقوليات: مصادر الكربوهيدرات المفضلة.', en: 'Whole grains, vegetables, fruit and pulses: the carbohydrate sources to favour.' },
    body: {
      fr: ['Les glucides ne sont pas l’ennemi : tout dépend de leur source.', 'L’OMS recommande que les glucides proviennent surtout des céréales complètes, des légumes, des fruits et des légumineuses, avec au moins 400 g de fruits et légumes et au moins 25 g de fibres naturellement présentes par jour chez l’adulte (1).', 'Dans la cuisine marocaine, cela se traduit simplement : pain complet ou d’orge, couscous complet, harira riche en pois chiches et lentilles, et des légumes à chaque tajine.'],
      ar: ['الكربوهيدرات ليست عدوًا: كل شيء يتوقف على مصدرها.', 'توصي منظمة الصحة العالمية بأن تأتي الكربوهيدرات أساسًا من الحبوب الكاملة والخضر والفواكه والبقوليات، مع 400 غرام على الأقل من الفواكه والخضر و25 غرامًا على الأقل من الألياف الطبيعية يوميًا لدى البالغين (1).', 'في المطبخ المغربي يعني ذلك ببساطة: خبز كامل أو خبز الشعير، كسكس كامل، حريرة غنية بالحمص والعدس، وخضر في كل طاجين.'],
      en: ['Carbohydrates are not the enemy: it all depends on where they come from.', 'WHO recommends that carbohydrates come mainly from whole grains, vegetables, fruit and pulses, with at least 400 g of fruit and vegetables and at least 25 g of naturally occurring fibre per day for adults (1).', 'In Moroccan cooking this is simple: wholemeal or barley bread, wholegrain couscous, harira rich in chickpeas and lentils, and vegetables in every tagine.']
    },
    points: { fr: ['Au moins 400 g de fruits et légumes par jour', 'Au moins 25 g de fibres par jour', 'Des légumineuses plusieurs fois par semaine'], ar: ['400 غرام على الأقل من الفواكه والخضر يوميًا', '25 غرامًا على الأقل من الألياف يوميًا', 'البقوليات عدة مرات في الأسبوع'], en: ['At least 400 g of fruit and vegetables a day', 'At least 25 g of fibre a day', 'Pulses several times a week'] },
    refs: ['World Health Organization. Carbohydrate intake for adults and children: WHO guideline. ' + WHO]
  },
  {
    id: 'graisses-saturees', status: 'publie', date: '2026-12-16', minutes: 4, dossier: 'equilibre',
    title: { fr: 'Graisses saturées : par quoi les remplacer ?', ar: 'الدهون المشبعة: بماذا نعوّضها؟', en: 'Saturated fat: what to replace it with?' },
    summary: { fr: 'Limiter les graisses saturées à 10 % des calories et privilégier l’huile d’olive.', ar: 'حصر الدهون المشبعة في 10% من السعرات وتفضيل زيت الزيتون.', en: 'Keep saturated fat under 10% of calories and favour olive oil.' },
    body: {
      fr: ['Beurre, smen, viandes grasses et produits ultra-transformés apportent l’essentiel des graisses saturées.', 'L’OMS recommande de limiter les acides gras saturés à 10 % de l’apport énergétique et les acides gras trans à 1 %, en les remplaçant par des graisses insaturées (1,2).', 'Concrètement : huile d’olive pour la cuisson, poisson deux fois par semaine, une poignée de noix ou d’amandes, et moins de charcuteries et de viennoiseries.'],
      ar: ['الزبدة والسمن واللحوم الدهنية والمنتجات فائقة التصنيع هي المصدر الأساسي للدهون المشبعة.', 'توصي منظمة الصحة العالمية بحصر الأحماض الدهنية المشبعة في 10% من الطاقة والأحماض الدهنية المتحولة في 1%، وتعويضها بالدهون غير المشبعة (1،2).', 'عمليًا: زيت الزيتون للطهي، السمك مرتين في الأسبوع، حفنة من الجوز أو اللوز، والتقليل من اللحوم المصنعة والمعجنات.'],
      en: ['Butter, smen, fatty meats and ultra-processed foods supply most saturated fat.', 'WHO recommends limiting saturated fatty acids to 10% of energy intake and trans fatty acids to 1%, replacing them with unsaturated fats (1,2).', 'In practice: olive oil for cooking, fish twice a week, a handful of walnuts or almonds, and fewer processed meats and pastries.']
    },
    points: { fr: ['Saturés : moins de 10 % des calories', 'Trans : moins de 1 %', 'Huile d’olive, poisson, fruits à coque'], ar: ['المشبعة: أقل من 10% من السعرات', 'المتحولة: أقل من 1%', 'زيت الزيتون والسمك والمكسرات'], en: ['Saturated: under 10% of calories', 'Trans: under 1%', 'Olive oil, fish, nuts'] },
    refs: ['World Health Organization. Saturated fatty acid and trans-fatty acid intake for adults and children: WHO guideline. ' + WHO, 'World Health Organization. Total fat intake for the prevention of unhealthy weight gain in adults and children: WHO guideline. ' + WHO]
  },
  {
    id: 'ramadan-hydratation', status: 'a-valider', date: '2026-12-16', minutes: 3, dossier: 'cuisine', sub: 'cuisine/ramadan',
    title: { fr: 'Bien s’hydrater pendant le Ramadan', ar: 'الترطيب الجيد خلال رمضان', en: 'Staying hydrated during Ramadan' },
    summary: { fr: 'Brouillon en attente de vos références et de votre validation.', ar: 'مسودة في انتظار المراجع والاعتماد.', en: 'Draft awaiting your references and approval.' },
    body: { fr: ['Texte à rédiger.'], ar: ['نص قيد التحرير.'], en: ['Text to be written.'] },
    points: { fr: [], ar: [], en: [] }, refs: []
  }
];
