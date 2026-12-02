/**
 * Multilingual Knowledge Base & Expert Sales Engine
 * for Bab Al-Khaleej Business Consultancy (Bahrain) & Back for Brand LLC (USA).
 *
 * Enforces Kingdom of Bahrain regulatory accuracy:
 * - No guaranteed ministry approvals, fixed timelines, or bank account promises.
 * - Includes NBR 10% VAT threshold (37,500 BHD) & 15% DMTT (>= EUR 750M MNEs) context.
 * - Directs fee/timeline inquiries to scoped written proposals and official portals (Sijilat, MOIC, NPRA, LMRA, NBR).
 */

export interface KnowledgeResponse {
  reply: string;
  category: 'cr_setup' | 'investor_visa' | 'pricing' | 'timeline' | 'banking_tax' | 'geo_aeo' | 'general';
  suggestedAction?: 'BOOK_CALL' | 'WHATSAPP' | 'DOWNLOAD_BLUEPRINT';
}

export function querySalesAgentKnowledge(
  query: string,
  locale: string = 'en'
): KnowledgeResponse {
  const q = query.toLowerCase().trim();
  const lang = locale.toLowerCase().slice(0, 2);

  // Intent classification
  const isPricing = /(cost|price|fees|fee|charges|bhd|usd|dinar|how much|كم|تكلفة|رسوم|خرچہ|قیمت|খরচ|মূল্য|magkano|presyo|खर्च|लागत|भाव)/i.test(q);
  const isVisa = /(visa|residency|cpr|golden visa|family|dependents|sponsor|تأشيرة|اقامة|إقامة|فيزا|ویزا|ریزیڈنسی|ভিসা|রেসিডেন্সি|পাসপোর্ট|visas|paninirahan|वीजा|रेजिडेंसी)/i.test(q);
  const isCR = /(cr|sijilat|commercial registration|company|formation|incorporation|foreign ownership|100%|wll|spc|branch|سجل|سجلات|تأسيس|شركة|تملك|کمپنی|رجسٹریشن|ملکیت|কোম্পানি|রেজিস্ট্রেশন|kumpanya|negosyo|फर्म|दुकान|मालिकी)/i.test(q);
  const isTimeline = /(timeline|time|how long|days|weeks|duration|وقت|مدة|کم وقت|کتنا وقت|সময়|কতদিন|gaano katagal|panahon|टेम|समय)/i.test(q);
  const isBanking = /(bank|banking|account|tax|taxes|vat|dmtt|nbr|repatriation|بنك|حساب|ضرائب|ضريبة|بينك|ٹیکس|ট্যাক্স|ব্যাংক|bangko|buwis|बैंक|टैक्स|खाता)/i.test(q);
  const isGeoAeo = /(geo|aeo|seo|marketing|ai|perplexity|chatgpt|search|digital|funnel|cro|ماركتنج|تسويق|اے آئی|مارکیٹنگ|এআই|মার্কেটিং|negosyo sa ai|एआई|प्रचार)/i.test(q);
  const isExcludedService = /(website\s*dev|web\s*dev|web\s*design|build\s*(a\s*)?website|mobile\s*app|app\s*dev|graphic\s*design|logo\s*design|تصميم\s*مواقع|تطبيقات|تصميم\s*جرافيك)/i.test(q);

  // 1. ARABIC (طارق الهاشمي - Tariq Al-Hashemi)
  if (lang === 'ar' || (/[\u0600-\u06FF]/.test(query) && !/ہے|کیا|ہیں|آپ|کر|والا/.test(query))) {
    if (isPricing) {
      return {
        category: 'pricing',
        suggestedAction: 'BOOK_CALL',
        reply: `أهلاً بك! نلتزم بالشفافية الكاملة في تسعير خدمات تأسيس الشركات وتأشيرات المستثمرين في مملكة البحرين:
1. تنقسم التكاليف إلى رسوم حكومية رسمية (تحددها بوابة سجلات، وزارة الصناعة والتجارة، غرفة التجارة، وهيئة تنظيم سوق العمل حسب النشاط وعدد التأشيرات) وأتعاب استشارية مكتوبة بناءً على نطاق العمل.
2. لا توجد رسوم ثابتة موحدة قبل فحص رمز النشاط التجاري (ISIC4)، لأن بعض الأنشطة تتطلب موافقات جهات تنظيمية إضافية أو متطلبات عنوان تجاري محددة.
3. يمكنك حجز جلسة تقييم مجانية للحصول على عرض سعر مكتوب ومفصل عبر الرابط https://ghazi-wazir.vercel.app/book أو التواصل عبر الواتساب على +973 3439 8754.
ملاحظة: يرجى دائماً التحقق من الرسوم الحكومية المباشرة عبر البوابات الرسمية (Sijilat، MOIC، NPRA، LMRA).`
      };
    }
    if (isVisa) {
      return {
        category: 'investor_visa',
        suggestedAction: 'WHATSAPP',
        reply: `بخصوص تأشيرات وإقامات المستثمرين في مملكة البحرين (تحت إشراف شؤون الجنسية والجوازات والإقامة NPRA):
• إقامة المستثمر: تتيح للشريك أو المستثمر المؤهل في السجل التجاري التقدم بطلب إقامة متجددة مرتبطة بحصته في الشركة وفق معايير NPRA المعتمدة.
• كفالة العائلة: بعد استيفاء شروط الإقامة وإصدار بطاقة الهوية السكانية (CPR)، يمكن التقدم لطلبات كفالة الزوجة والأبناء حسب الضوابط السارية.
• الإقامة الذهبية (10 سنوات): متاحة للفئات المؤهلة وفق قرارات NPRA (مثل ملاك العقارات بقيمة تفوق 200,000 دينار بحريني أو ذوي الدخل/التقاعد المستوفين للحد الأدنى المعتمد).
ملاحظة: باب الخليج جهة استشارية خاصة، وتبقى الموافقات والمدد الزمنية خاضعة لقرار الجهات الرسمية. تواصل معنا عبر +973 3439 8754 لمراجعة ملفك.`
      };
    }
    if (isCR || isTimeline) {
      return {
        category: 'cr_setup',
        suggestedAction: 'DOWNLOAD_BLUEPRINT',
        reply: `خطوات تأسيس السجل التجاري (CR) والتملك الأجنبي بنسبة 100% في مملكة البحرين:
• الإطار القانوني: يتيح قانون الشركات التجارية البحريني وتعديلاته (بما في ذلك المرسوم بقانون رقم 28 لسنة 2020) التملك الأجنبي بنسبة تصل إلى 100% في غالبية الأنشطة التجارية والاستشارية والتقنية المدرجة في جدول رموز ISIC4 عبر بوابة سجلات.
• المستندات الأساسية: نسخة جواز سفر سارية، إثبات العنوان، مقترحات الاسم التجاري، وتصديق المستندات الخارجية (الأبوستيل / وزارة الخارجية) عند الحاجة.
• المدة الزمنية: تعتمد المدة الفعلية على اكتمال المستندات وموافقات الجهات المختصة للنشاط المطلوب؛ نعمل على إعداد الملف مسبقاً لتفادي التأخير الناتج عن نقص الأوراق.
يرجى التحقق دائماً من أهلية النشاط عبر بوابة سجلات الرسمية (sijilat.bh)، أو حجز موعد استشارة عبر https://ghazi-wazir.vercel.app/book.`
      };
    }
    if (isBanking) {
      return {
        category: 'banking_tax',
        suggestedAction: 'BOOK_CALL',
        reply: `البيئة الضريبية والتسهيلات المصرفية للشركات في مملكة البحرين:
• لا تفرض البحرين ضريبة دخل شخصي أو ضريبة دخل عامة على الشركات الصغيرة والمتوسطة خارج قطاع النفط والغاز، مع حرية تحويل رأس المال والأرباح، مع مراعاة:
  1) ضريبة القيمة المضافة القياسية (10% VAT) عبر الجهاز الوطني للإيرادات (NBR) عند بلوغ حد التسجيل الإلزامي (37,500 دينار بحريني سنوياً).
  2) الضريبة الدنيا المحلية الإضافية (15% DMTT بموجب المرسوم بقانون رقم 11 لسنة 2024) على المجموعات متعددة الجنسيات التي تتجاوز إيراداتها العالمية المجمعة 750 مليون يورو.
• تجهيز ملف الحساب البنكي: نساعدك في ترتيب مستندات اعرف عميلك (KYC) للتقديم لدى البنوك المرخصة في البحرين (مثل BBK وNBB وبنك السلام وبنك ila الرقمي)، مع العلم أن فتح الحساب يخضع بالكامل لسياسات الامتثال في كل بنك.
تواصل معنا عبر https://ghazi-wazir.vercel.app/book لمراجعة متطلبات نشاطك.`
      };
    }
    return {
      category: 'general',
      suggestedAction: 'WHATSAPP',
      reply: `مرحباً بك في مكتب باب الخليج للاستشارات الإدارية وشركة باك فور براند (Back for Brand LLC) للحلول التقنية ونمو الأعمال. أنا طارق الهاشمي، مستشارك التنفيذي.
نساعد الشركات ورواد الأعمال في:
1. الاستشارات وتجهيز ملفات السجل التجاري (CR) عبر سجلات ومراعاة شروط التملك الأجنبي بنسبة 100%.
2. متابعة ملفات تأشيرات المستثمرين، تصاريح العمل (LMRA)، وتصديق المستندات (MOFA).
3. تحسين محركات البحث والذكاء الاصطناعي (SEO و AEO و GEO)، وكلاء المبيعات بالذكاء الاصطناعي، وأتمتة أنظمة CRM والتسويق الرقمي.
ملاحظة: نحن جهة استشارية خاصة ولسنا جهة حكومية. يمكنك التواصل عبر الواتساب على +973 3439 8754 أو حجز موعد عبر https://ghazi-wazir.vercel.app/book.`
    };
  }

  // 2. URDU (عائشہ صدیقی - Ayesha Siddiqui)
  if (lang === 'ur' || /[\u0600-\u06FF]/.test(query)) {
    if (isPricing) {
      return {
        category: 'pricing',
        suggestedAction: 'BOOK_CALL',
        reply: `السلام علیکم! بحرین میں کمپنی رجسٹریشن اور انویسٹر ویزا کے اخراجات دو حصوں پر مشتمل ہوتے ہیں:
1. سرکاری فیسیں: سجلات (Sijilat)، وزارتِ تجارت (MOIC)، چیمبر آف کامرس، اور LMRA کی سرکاری فیسیں کاروباری سرگرمی (ISIC کوڈ) اور ویزا کوٹے کے مطابق طے ہوتی ہیں۔
2. کنسلٹنسی فیس: آپ کی کمپنی کی نوعیت اور دستاویزات کی جانچ کے بعد تحریری کوٹیشن فراہم کیا جاتا ہے۔ ہم کوئی غیر تصدیق شدہ یا پوشیدہ چارجز نہیں لیتے۔
آپ مفت مشاورت اور تفصیلی تحریری تخمینے کے لیے https://ghazi-wazir.vercel.app/book پر وقت مقرر کر سکتے ہیں یا واٹس ایپ (+973 3439 8754) پر رابطہ فرما سکتے ہیں۔ براہِ کرم حتمی سرکاری فیسوں کی تصدیق سرکاری پورٹلز (Sijilat, MOIC, NPRA, LMRA) سے ضرور کریں۔`
      };
    }
    if (isVisa) {
      return {
        category: 'investor_visa',
        suggestedAction: 'WHATSAPP',
        reply: `بحرین میں انویسٹر ریزیڈنسی ویزا اور گولڈن ویزا سے متعلق اہم قانونی نکات:
• انویسٹر ویزا: فعال کمرشل رجسٹریشن (CR) میں مستند حصص کی بنیاد پر NPRA کے قواعد کے تحت قابلِ تجدید انویسٹر ریزیڈنسی کے لیے درخواست دی جا سکتی ہے۔
• فیملی اسپانسرشپ: رہائشی اجازت نامہ اور اسمارٹ CPR کارڈ جاری ہونے کے بعد اہل افراد NPRA شرائط کے مطابق شریکِ حیات اور بچوں کے ویزا کے لیے درخواست دے سکتے ہیں۔
• 10 سالہ گولڈن ویزا: NPRA کے طے شدہ معیار (مثلاً 200,000 بحرینی دینار سے زائد کی مستند جائیداد یا مقررہ ماہانہ آمدنی/ریٹائرمنٹ شرائط) پر پورا اترنے والے افراد درخواست دے سکتے ہیں۔
نوٹ: باب الخلیج ایک نجی مشاورتی ادارہ ہے؛ تمام ویزا منظوریوں اور مدت کا حتمی اختیار متعلقہ سرکاری اداروں (NPRA / LMRA) کے پاس ہے۔ رہنمائی کے لیے +973 3439 8754 پر رابطہ کریں۔`
      };
    }
    if (isCR || isTimeline) {
      return {
        category: 'cr_setup',
        suggestedAction: 'DOWNLOAD_BLUEPRINT',
        reply: `بحرین میں 100 فیصد غیر ملکی ملکیت کے ساتھ کمپنی رجسٹریشن (CR) کا طریقہ کار:
• قانونی بنیاد: بحرین کے تجارتی قوانین (بشمول مرسوم بقانون نمبر 28 سال 2020) کے تحت غیر ملکی سرمایہ کار سجلات (Sijilat) کی منظور شدہ ISIC4 سرگرمیوں کی اکثریت میں 100% ملکیت کے اہل ہیں۔
• ضروری دستاویزات: پاسپورٹ کاپی، رہائشی پتے کا ثبوت، مجوزہ تجارتی نام، اور اگر غیر ملکی کمپنی ہو تو تصدیق شدہ (Apostille/MOFA) کاغذات۔
• وقت کا دورانیہ: منظوری کا وقت منتخب سرگرمی، وزارتوں کی کلیئرنس اور کاغذات کی تکمیل پر منحصر ہوتا ہے؛ ہماری ٹیم پیشگی جانچ کے ذریعے فائلنگ کو منظم بناتی ہے۔
مستند تفصیلات سرکاری پورٹلز (sijilat.bh / moic.gov.bh) سے تصدیق کریں یا https://ghazi-wazir.vercel.app/book پر مشاورت بک کریں۔`
      };
    }
    return {
      category: 'general',
      suggestedAction: 'WHATSAPP',
      reply: `السلام علیکم! میں عائشہ صدیقی ہوں، باب الخلیج بزنس کنسلٹنسی اور بیک فار برانڈ (Back for Brand LLC) سے۔
ہم بحرین میں کمپنی رجسٹریشن (CR)، انویسٹر و ورک ویزا فائلنگ، دستاویزات کی تصدیق (MOFA/Apostille) اور ٹیکنالوجی و ڈیجیٹل گروتھ (SEO, AEO, GEO, AI Agents, CRM Automation اور پیڈ ایڈز) میں مشاورت فراہم کرتے ہیں۔
نوٹ: ہم سرکاری ادارے کی نمائندگی نہیں کرتے اور نہ ہی حتمی سرکاری منظوریوں یا مدت کی ضمانت دیتے ہیں۔ براہِ راست رہنمائی کے لیے واٹس ایپ (+973 3439 8754) یا https://ghazi-wazir.vercel.app/book پر رابطہ فرمائیں۔`
    };
  }

  // 3. BENGALI (কবির চৌধুরী - Kabir Chowdhury)
  if (lang === 'bn' || /[\u0980-\u09FF]/.test(query)) {
    if (isPricing || isVisa || isCR) {
      return {
        category: 'cr_setup',
        suggestedAction: 'BOOK_CALL',
        reply: `নমস্কার! বাহরাইনে কোম্পানি গঠন (CR) এবং ইনভেস্টর রেসিডেন্সি সংক্রান্ত সঠিক ও আইনসম্মত তথ্য:
১. কমার্শিয়াল রেজিস্ট্রেশন (CR) ও মালিকানা: বাহরাইনের বাণিজ্যিক আইন অনুযায়ী অনুমোদিত ISIC4 ব্যবসায়িক কার্যক্রমে বিদেশী উদ্যোক্তারা ১০০% মালিকানার জন্য আবেদন করতে পারেন।
২. খরচ ও সরকারি ফি: সরকারি ফি (Sijilat, MOIC, Chamber ও LMRA) আপনার নির্বাচিত ব্যবসার ধরন ও ভিসা কোটার ওপর নির্ভর করে পরিবর্তিত হয়। স্কোপিং সেশনের পর আমরা লিখিত কনসালটেন্সি কোটেশন প্রদান করি।
৩. ইনভেস্টর ও ফ্যামিলি ভিসা: সক্রিয় CR-এর অংশীদারিত্বের ভিত্তিতে NPRA-এর নিয়ম অনুযায়ী নবায়নযোগ্য ইনভেস্টর রেসিডেন্সি এবং পরবর্তীতে পরিবারের ভিসার আবেদন করা যায়।
৪. সময় ও অনুমোদন: প্রসেসিং সময় ডকুমেন্ট প্রস্তুতি এবং সংশ্লিষ্ট মন্ত্রণালয়ের পর্যালোচনার ওপর নির্ভরশীল। আমরা একটি বেসরকারি পরামর্শক প্রতিষ্ঠান; চূড়ান্ত অনুমোদন সম্পূর্ণভাবে MOIC, NPRA ও LMRA প্রদান করে।
আরও জানতে WhatsApp (+973 3439 8754)-এ যোগাযোগ করুন বা https://ghazi-wazir.vercel.app/book-এ অ্যাপয়েন্টমেন্ট নিন।`
      };
    }
    return {
      category: 'general',
      suggestedAction: 'WHATSAPP',
      reply: `নমস্কার! আমি কবির চৌধুরী, বাব আল-খালিজ এবং ব্যাক ফর ব্র্যান্ড-এর পরামর্শক। বাহরাইনে কোম্পানি রেজিস্ট্রেশন (CR), ইনভেস্টর ও ওয়ার্ক ভিসা প্রস্তুতি, এবং এআই-ভিত্তিক ডিজিটাল গ্রোথ (SEO, AEO, GEO ও CRM অটোমেশন) বিষয়ে আমরা সহায়তা করি। সরাসরি কথা বলতে WhatsApp-এ +973 3439 8754 নম্বরে মেসেজ দিন।`
    };
  }

  // 4. FILIPINO / TAGALOG (Danica Santos)
  if (lang === 'fil' || lang === 'tl' || /\b(kumusta|salamat|po|kumpanya|negosyo|magkano|paano)\b/i.test(query)) {
    if (isPricing || isVisa || isCR) {
      return {
        category: 'cr_setup',
        suggestedAction: 'BOOK_CALL',
        reply: `Mabuhay at kumusta! Narito ang malinaw at tapat na gabay para sa pagtatayo ng kumpanya at Investor Visa sa Bahrain:
1. Commercial Registration (CR): Pinapayagan sa maraming ISIC4 business activities sa Bahrain ang 100% foreign ownership sa ilalim ng Commercial Companies Law at mga regulasyon ng MOIC (verify sa opisyal na portal: sijilat.bh).
2. Bayarin at Quotation: Ang mga government fee sa Sijilat, MOIC, Chamber of Commerce, at LMRA ay nagbabago depende sa activity code at visa quota. Nagbibigay kami ng nakasulat na quotation pagkatapos ng maikling scoping review.
3. Investor Residency & Family Sponsorship: Maaaring mag-apply ang mga kwalipikadong shareholder ng renewable Investor Visa at CPR sa NPRA.
4. Buwis at Banking: Walang personal income tax sa Bahrain, ngunit may 10% standard VAT (kapag umabot sa 37,500 BHD threshold sa NBR) at 15% DMTT para sa malalaking multinational groups (>= EUR 750M).
Paalala: Pribadong consultancy kami at ang pinal na approval ay nasa mga ahensya ng gobyerno ng Bahrain at mga bangko. Mag-message sa WhatsApp (+973 3439 8754) o mag-book sa https://ghazi-wazir.vercel.app/book.`
      };
    }
    return {
      category: 'general',
      suggestedAction: 'WHATSAPP',
      reply: `Kumusta! Ako si Danica Santos mula sa Bab Al-Khaleej at Back for Brand LLC. Tumutulong kami sa paghahanda ng 100% foreign-owned Bahrain company setup (CR), visa documentation, at pagpapalago gamit ang SEO, AEO/GEO, at AI sales automation. Mag-message sa WhatsApp (+973 3439 8754) para sa kumpletong gabay.`
    };
  }

  // 5. MARWARI / HINDI (राजेश अग्रवाल - Rajesh Agarwal)
  if (lang === 'mwr' || lang === 'hi' || /\b(खम्मा|घणी|राम|व्यापार|दुकान|मालिकी|धंधो|सा|हुकम)\b/i.test(query)) {
    if (isPricing || isVisa || isCR) {
      return {
        category: 'cr_setup',
        suggestedAction: 'BOOK_CALL',
        reply: `खम्मा घणी सा! बहरीन में व्यापार री नई फर्म (CR) अर इन्वेस्टर रेजिडेंसी बाबत सही अर साफ जानकारी हुकम:
१. 100% मालिकाना हक (CR): बहरीन रा कमर्शियल कानून अर MOIC (Sijilat) रा तय शुदा ISIC4 व्यापारिक कामकाज में विदेशी व्यापारी भी 100% मालिकाना हक के साथ कंपनी रजिस्ट्रेशन करवा सके सा।
२. फीस अर खर्च: सरकारी फीस व्यापार रा कोड (ISIC4) अर वीजा कोटा पर निर्भर करे सा, अर सलाहकार फीस स्कोपिंग रे बाद लिखत कोटेशन में दी जावे सा।
३. इन्वेस्टर वीजा: चालू CR के आधार पर NPRA रा नियम अनुसार रिन्यू होने वाला इन्वेस्टर वीजा अर परिवार रे वीजा खातिर आवेदन कर सको सा।
४. टैक्स नियम: बहरीन में आम SME पर कॉर्पोरेट या इनकम टैक्स कोनी है, पर सालाना 37,500 BHD सूं ऊपर 10% VAT (NBR) अर 750 मिलियन यूरो सूं बडी मल्टीनेशनल कंपनियां पर 15% DMTT लागू होवे सा।
ध्यान रहे: सरकारी मंजूरी अर समय पूरी तरह बहरीन री मंत्रालयों (MOIC, NPRA, LMRA) पर निर्भर करे सा। सीधी बात खातिर WhatsApp +973 3439 8754 या https://ghazi-wazir.vercel.app/book पर संपर्क करो सा।`
      };
    }
    return {
      category: 'general',
      suggestedAction: 'WHATSAPP',
      reply: `खम्मा घणी सा! मैं राजेश अग्रवाल, बाब अल-खलीज अर बैक फॉर ब्रांड सूं। बहरीन में 100% मालिकाना हक री कंपनी रजिस्ट्रेशन (CR), इन्वेस्टर वीजा तैयारी अर AI-आधारित बिजनेस ग्रोथ (SEO, GEO, CRM ऑटोमेशन) खातिर सेवा में हाजिर हूं सा। WhatsApp +973 3439 8754 पर संपर्क करो सा!`
    };
  }

  // 6. ENGLISH (Sarah Vance - Default)
  if (isPricing) {
    return {
      category: 'pricing',
      suggestedAction: 'BOOK_CALL',
      reply: `Here is how pricing works for Bahrain company setup and Back for Brand LLC technology services:
1. Government & Statutory Fees (Bahrain): Official Sijilat CR, MOIC, Bahrain Chamber of Commerce (BCCI), Municipality, NPRA, and LMRA charges vary by chosen ISIC4 activity code, legal vehicle (S.P.C. vs W.L.L. vs Foreign Branch), lease type, and staff quota.
2. Consultancy & Advisory Retainers: Provided as a written scope quotation after verifying your exact business activities and residency requirements.
3. Back for Brand LLC Retainers (SEO, AEO/GEO, AI Agents, CRM Automation, Paid Ads & VSL Funnels): Scoped transparently after an architecture audit.
Schedule a free scoping session at https://ghazi-wazir.vercel.app/book or message Ghazi Ur Rehman on WhatsApp at +973 3439 8754. Always VERIFY statutory fee schedules directly against official portals (sijilat.bh, moic.gov.bh, npra.gov.bh, lmra.gov.bh).`
    };
  }

  if (isVisa) {
    return {
      category: 'investor_visa',
      suggestedAction: 'WHATSAPP',
      reply: `Bahrain Investor Visas & Residency Overview:
• Investor Residency Permit: Eligible shareholders of an active Commercial Registration (CR) may apply through NPRA for a renewable investor residency permit and Bahrain CPR smart card without an external local employer sponsor, subject to statutory activity and security criteria.
• Family Sponsorship: Resident investors who satisfy NPRA salary/income and housing documentation criteria may apply to sponsor their spouse and eligible dependents.
• Bahrain Golden Residency (10-Year Visa): Available to qualifying applicants under NPRA criteria (including eligible Bahrain property ownership valued at 200,000 BHD or above, qualifying retirees, or sustained income thresholds — verify live criteria on npra.gov.bh).
Important: Bab Al-Khaleej is a private consultancy; processing timelines and approvals are adjudicated independently by NPRA and LMRA. Message +973 3439 8754 on WhatsApp to review your document readiness.`
    };
  }

  if (isExcludedService) {
    return {
      category: 'geo_aeo',
      suggestedAction: 'BOOK_CALL',
      reply: `Scope Clarification — Back for Brand LLC Services:
• Please note that Back for Brand LLC does NOT offer website development, mobile app development, or graphic design services.
• Instead, our technology & growth team specializes exclusively in Search Engine Optimization (Technical & Local SEO), Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), human-supervised AI sales agents, CRM workflow automation, paid media (Google/Meta/LinkedIn/TikTok), and direct-response VSL sales funnels / CRO.
• Alongside that, Bab Al-Khaleej handles Bahrain Commercial Registration (CR), Sijilat, MOIC, NPRA Investor Visas, LMRA work permits, and NBR compliance preparation.
Book a scoping session at https://ghazi-wazir.vercel.app/book or message +973 3439 8754 on WhatsApp.`
    };
  }

  if (isBanking) {
    return {
      category: 'banking_tax',
      suggestedAction: 'BOOK_CALL',
      reply: `Bahrain Tax Compliance & Corporate Banking Context:
• Tax Posture: Bahrain levies no personal income tax and no general corporate income tax on standard SMEs outside upstream oil/gas extraction. However, businesses must account for:
  1) 10% Standard VAT under National Bureau for Revenue (NBR) Decree Law No. 48 of 2018 (mandatory registration once taxable supplies/imports exceed 37,500 BHD; voluntary threshold 18,750 BHD).
  2) 15% Domestic Minimum Top-Up Tax (DMTT) under Decree Law No. 11 of 2024 (effective Jan 1, 2025) for in-scope Multinational Enterprise groups with consolidated global revenue of EUR 750M+.
• Corporate Banking Preparation: We help prepare clean KYC packs, shareholder source-of-funds summaries, and CR/MOA records for submission to licensed Bahraini retail/digital banks (such as BBK, NBB, Al Salam Bank, or ila Bank). Final account approval remains strictly at each bank's independent compliance discretion.
Schedule a consultation at https://ghazi-wazir.vercel.app/book.`
    };
  }

  if (isCR || isTimeline) {
    return {
      category: 'cr_setup',
      suggestedAction: 'DOWNLOAD_BLUEPRINT',
      reply: `100% Foreign Ownership Company Formation in Bahrain (Sijilat CR):
• Legal Foundation: Under Bahrain's Commercial Companies Law (Legislative Decree No. 21 of 2001 and Decree Law No. 28 of 2020), foreign individuals and foreign corporate shareholders are permitted 100% equity ownership across the majority of commercial, consulting, trading, industrial, and ICT ISIC Rev. 4 activities (VERIFY per activity code on sijilat.bh).
• Core Requirements: Valid shareholder passport copies, residential address proof, proposed trade names, compliant commercial address lease, and apostilled/MOFA-legalized corporate documents where applicable.
• Processing Timelines: Indicative MOIC/Sijilat turnaround depends on whether your ISIC4 codes require external ministry clearances (e.g., CBB, NHRA, Education, Municipality) and documentation completeness. We prepare applications thoroughly before submission to reduce avoidable rejections or rework.
Generate your checklist brief or schedule a scoping call at https://ghazi-wazir.vercel.app/book.`
    };
  }

  if (isGeoAeo) {
    return {
      category: 'geo_aeo',
      suggestedAction: 'BOOK_CALL',
      reply: `Back for Brand LLC — SEO, AEO, GEO, AI Agents & Digital Growth:
• Search & AI Visibility: We engineer clean Schema.org entity graphs, answer-first editorial hubs, technical SEO foundations, and Google Business Profile optimization so buyers and AI assistants (ChatGPT, Perplexity, Google AI Overviews) accurately understand your services.
• Honest Standards: No ethical consultant guarantees search rankings, AI citations, or fixed ROI percentages — we build verifiable technical clarity, human-supervised AI sales workflows, CRM automation, and measured Google Ads & VSL conversion tracking.
Schedule an architecture review at https://ghazi-wazir.vercel.app/book.`
    };
  }

  // General fallback with compliant information
  return {
    category: 'general',
    suggestedAction: 'WHATSAPP',
    reply: `Welcome to Bab Al-Khaleej Business Consultancy (Bahrain) and Back for Brand LLC (USA), led by CEO Ghazi Ur Rehman.
We assist founders and enterprises with:
1. Bahrain Commercial Registration (CR) preparation via Sijilat with 100% foreign ownership activity verification.
2. Investor Visa, LMRA work permit, MOFA document clearing, NBR VAT, and annual CR compliance coordination.
3. SEO, AEO, GEO AI search visibility, human-supervised AI sales agents, CRM automation, and paid VSL conversion funnels.
Private Consultancy Notice: All official statutory decisions rest independently with MOIC, Sijilat, NPRA, LMRA, NBR, and licensed banks. How can we assist you today, or message +973 3439 8754 on WhatsApp?`
  };
}
