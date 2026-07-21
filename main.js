/**
 * Core JavaScript Logic - X4 Restaurant
 */
document.addEventListener('DOMContentLoaded', () => {

    // 1. نظام المؤشر التفاعلي (Custom Pointer)
    // وضعته داخل شرط التحقق من عرض الشاشة لضمان عدم استهلاكه لموارد المعالج في الهواتف المحمولة
    if (window.innerWidth > 768) {
        const cursorDot = document.querySelector('.cursor-dot');
        const cursorOutline = document.querySelector('.cursor-outline');
        const interactiveEls = document.querySelectorAll('a, button, select, .tilt-card, input');

        window.addEventListener('mousemove', (e) => {
            const posX = e.clientX;
            const posY = e.clientY;
            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;
            // تتبع الإطار الخارجي لحركة الماوس بنعومة
            cursorOutline.style.left = `${posX}px`;
            cursorOutline.style.top = `${posY}px`;
        });

        interactiveEls.forEach(el => {
            el.addEventListener('mouseover', () => document.body.classList.add('hovered'));
            el.addEventListener('mouseout', () => document.body.classList.remove('hovered'));
        });
    }

    // 2. إدارة الثيمات (Theme Controller)
    // استخدمت LocalStorage هنا بحيث يتذكر الموقع خيار المستخدم إذا انتقل من صفحة لأخرى
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    const savedTheme = localStorage.getItem('x4-theme') || 'dark';
    htmlElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('x4-theme', newTheme);
        updateThemeIcon(newTheme);
    });

    function updateThemeIcon(theme) {
        const iconSpan = themeToggleBtn.querySelector('.icon');
        iconSpan.textContent = theme === 'dark' ? '☀️' : '🌙';
    }

    // 3. محرك الترجمة (i18n Engine)
    // بنيت قاموساً محلياً لترجمة كل نصوص الموقع ديناميكياً لتجنب الحاجة لإعادة توجيه الروابط
    const translations = {
        ar: {
            title: "مطعم X4 | الفخامة المطلقة",
            nav_home: "الرئيسية", nav_about: "قصتنا", nav_menu: "القائمة الذهبية", nav_location: "موقعنا", nav_book: "الحجز",
            hero_title: "ملاذك الفاخر في دمشق", hero_desc: "حيث تلتقي عراقة الماضي مع فنون الطهي المستقبلية لنقدم لك سيمفونية من الحواس.", hero_btn: "احجز طاولتك الملكية",
            about_title: "أسطورة X4", about_subtitle: "من حلم صغير إلى أيقونة الفخامة",
            about_desc1: "بدأت قصة مطعم X4 في أزقة دمشق القديمة، حيث كان الشغف بدمج النكهات الشرقية الأصيلة مع تقنيات الطهي الجزيئي العالمية هو الدافع الأول. لم نكن نسعى لافتتاح مطعم، بل لتأسيس مسرح حسي يتذوق فيه الزائر الفن قبل الطعام.",
            about_desc2: "اليوم، وبعد سنوات من السعي نحو الكمال، يقف X4 كصرح يجمع بين الهندسة المعمارية الحديثة والأطباق التي تُصاغ كالذهب، لنضمن لك تجربة لا تُنسى تتجاوز كل التوقعات.",
            stat_year: "عام التأسيس", stat_chef: "شيف عالمي",
            menu_title: "إبداعات الشيف",
            filter_all: "الكل", filter_starters: "مقبلات", filter_mains: "أطباق رئيسية", filter_seafood: "بحريات", filter_desserts: "حلويات", filter_drinks: "مشروبات",
            st1_title: "لؤلؤ الكافيار ", st1_desc: "كافيار بيلوجا فاخر مع خبز البريوش.",
            st2_title: "حساء الكمأة ", st2_desc: "حساء كريمي مع شرائح الكمأة السوداء.",
            st3_title: "كارباتشيو ", st3_desc: "شرائح لحم واغيو نية مع زيت الزيتون.",
            st4_title: "كبد الأوز ", st4_desc: "كبد أوز فرنسي مع تين مكرمل.",
            st5_title: "بوراتا مدخنة", st5_desc: "جبنة بوراتا إيطالية مع طماطم كرزية.",
            st6_title: "سلطة الأوركيد", st6_desc: "أوراق خضراء نادرة مع غبار الذهب.",
            mn1_title: "ستيك الذهب  ", mn1_desc: "عجل واغيو مع رقائق الذهب عيار 24.",
            mn2_title: "سيمفونية الكمأة", mn2_desc: "ريزوتو إيطالي أسود مع الكمأة النادرة.",
            mn3_title: "أضلاع الضأن  ", mn3_desc: "أضلاع الأغنام المشوية على فحم السنديان.",
            mn4_title: "صدر البط البري", mn4_desc: "مع صلصة البرتقال والزعفران.",
            mn5_title: "توماهوك العملاق", mn5_desc: "لحم بعظمه معتّق لمدة 45 يوماً.",
            mn6_title: "عجل ميلانيز", mn6_desc: "مغطى بفتات الخبز الإيطالي والبارميزان.",
            sf1_title: "سلمون الأورورا", sf1_desc: "سلمون مدخن بخشب الكرز مع كافيار.",
            sf2_title: "أخطبوط الجمر", sf2_desc: "أخطبوط مشوي مع صلصة الليمون الحار.",
            sf3_title: "القد الأسود الياباني", sf3_desc: "متبل بصلصة الميسو لمدة 72 ساعة.",
            sf4_title: "أرجل السلطعون  ", sf4_desc: "مطهوة بالبخار مع زبدة الأعشاب.",
            sf5_title: "محار الإسكالوب", sf5_desc: "محار بحري طازج مع هريس القرنبيط.",
            sf6_title: "لوبستر ثيرميدور", sf6_desc: "كركند فرنسي غني بالكريمة والجبن.",
            ds1_title: "ماسة الشوكولاتة", ds1_desc: "شوكولاتة بلجيكية داكنة مع غبار الذهب.",
            ds2_title: "ماكارون الذهب", ds2_desc: "محشو بكريمة الفستق الحلبي الصافي.",
            ds3_title: "بانا كوتا الزعفران", ds3_desc: "حلوى إيطالية ناعمة بخيوط الزعفران.",
            ds4_title: "تارت التوت الملكي", ds4_desc: "عجينة مقرمشة مع توت بري طازج.",
            ds5_title: "ميل فوي الفانيليا", ds5_desc: "طبقات هشة من العجين وفانيليا مدغشقر.",
            ds6_title: "تيراميسو الإسبريسو", ds6_desc: "كلاسيكية إيطالية بقهوة مطحونة طازجة.",
            dr1_title: "إكسير الزعفران", dr1_desc: "مزيج منعش من الزعفران النقي وماء الورد.",
            dr2_title: "ليموناضة الورد الشامي", dr2_desc: "عصير ليمون طازج مع خلاصة الورد.",
            dr3_title: "موهيتو الزمرد", dr3_desc: "نعناع طازج ولايم مع لمسة استوائية.",
            dr4_title: "المحيط الأزرق", dr4_desc: "مشروب غازي منعش بنكهة التوت الأزرق.",
            dr5_title: "قهوة X4 المختصة", dr5_desc: "مقطرة ببطء من حبوب كولومبية نادرة.",
            dr6_title: "الفقاعات الفاخرة", dr6_desc: "مياه معدنية فوارة مرصعة بالذهب.",
            book_title: "تأكيد حضورك", form_btn: "أرسل الطلب",
            form_name: "الاسم الكريم", form_guests: "عدد الأشخاص",
            form_date: "تاريخ الحجز",
            footer_desc: "الفخامة ليست خياراً، بل أسلوب حياة.", footer_copy: "2026 مطعم X4.جميع الحقوق محفوظة ©.",
            nav_del: "طلبات التوصيل", del_title: "التوصيل للمنزل",
            del_phone: "رقم الهاتف للتواصل",
            del_area: "اختر المنطقة", del_address: "العنوان التفصيلي (الشارع، البناء، الطابق)",
            del_item: "اختر الطبق", del_order_price: "سعر الطبق:",
            del_fee: "أجرة التوصيل:", del_free: "مجاني",
            del_total: "الإجمالي:", del_confirm: "تأكيد الطلب",
            cat_starters: "مقبلات", cat_mains: "أطباق رئيسية", cat_seafood: "بحريات", cat_desserts: "حلويات", cat_drinks: "مشروبات",
            area_1: "أبو رمانة", area_2: "المالكي", area_3: "المزة", area_4: "كفرسوسة", area_5: "مشروع دمر",
            area_6: "جرمانا", area_7: "باب توما", area_8: "القصاع", area_9: "الميدان", area_10: "ركن الدين",
            area_11: "المهاجرين", area_12: "البرامكة", area_13: "الروضة", area_14: "ساروجة", area_15: "القنوات",
            opt_st1: "لؤلؤ الكافيار  - $450", opt_st2: "حساء الكمأة   - $120", opt_st3: "كارباتشيو الواغيو - $150",
            opt_st4: "كبد الأوز  - $180", opt_st5: "بوراتا مدخنة - $95", opt_st6: "سلطة الأوركيد - $85",
            opt_mn1: "ستيك الذهب  - $250", opt_mn2: "سيمفونية الكمأة - $180", opt_mn3: "أضلاع الضأن  - $210",
            opt_mn4: "صدر البط البري - $190", opt_mn5: "توماهوك العملاق - $320", opt_mn6: "عجل ميلانيز - $160",
            opt_sf1: "سلمون الأورورا - $320", opt_sf2: "أخطبوط الجمر - $195", opt_sf3: "القد الأسود الياباني - $280",
            opt_sf4: "أرجل السلطعون  - $410", opt_sf5: "محار الإسكالوب - $170", opt_sf6: "لوبستر ثيرميدور - $390",
            opt_ds1: "ماسة الشوكولاتة - $110", opt_ds2: "ماكارون الذهب - $85", opt_ds3: "بانا كوتا الزعفران - $90",
            opt_ds4: "تارت التوت  - $95", opt_ds5: "ميل فوي الفانيليا - $105", opt_ds6: "تيراميسو الإسبريسو - $80",
            opt_dr1: "إكسير الزعفران - $65", opt_dr2: "ليموناضة الورد الشامي - $45", opt_dr3: "موهيتو الزمرد - $55",
            opt_dr4: "المحيط الأزرق - $60", opt_dr5: "قهوة X4 المختصة - $40", opt_dr6: "الفقاعات الفاخرة - $85",
        },
        en: {
            title: "X4 Restaurant | Absolute Luxury",
            nav_home: "Home", nav_about: "Our Story", nav_menu: "Golden Menu", nav_location: "Location", nav_book: "Reservation",
            hero_title: "Your Luxury Have in Damascus", hero_desc: "Where the heritage of the past meets futuristic culinary arts to offer a symphony of senses.", hero_btn: "Book Your Royal Table",
            about_title: "The Legend of X4", about_subtitle: "From a Small Dream to a Luxury Icon",
            about_desc1: "The story of X4 began in the old alleys of Damascus, driven by a passion to merge authentic Eastern flavors with global molecular gastronomy. We didn't just want to open a restaurant; we wanted a sensory theater.",
            about_desc2: "Today, after years of pursuing perfection, X4 stands as an architectural and culinary masterpiece, ensuring an unforgettable experience.",
            stat_year: "Established", stat_chef: "Global Chefs",
            menu_title: "Chef's Creations",
            filter_all: "All", filter_starters: "Starters", filter_mains: "Mains", filter_seafood: "Seafood", filter_desserts: "Desserts", filter_drinks: "Drinks",
            st1_title: " Caviar Pearls", st1_desc: "Premium Beluga caviar with brioche.",
            st2_title: " Truffle Soup", st2_desc: "Creamy soup with black truffle slices.",
            st3_title: " Carpaccio", st3_desc: "Raw wagyu slices with olive oil.",
            st4_title: "Foie Gras", st4_desc: "French foie gras with caramelized figs.",
            st5_title: "Smoked Burrata", st5_desc: "Italian burrata with cherry tomatoes.",
            st6_title: "Orchid Salad", st6_desc: "Rare green leaves with gold dust.",
            mn1_title: "Gold-Steak", mn1_desc: "Wagyu beef with 24k gold flakes.",
            mn2_title: "Truffle Symphony", mn2_desc: "Black Italian risotto with rare truffles.",
            mn3_title: "Royal Lamb Chops", mn3_desc: "Oak-charcoal grilled lamb chops.",
            mn4_title: "Wild Duck Breast", mn4_desc: "With orange and saffron sauce.",
            mn5_title: "Giant Tomahawk", mn5_desc: "Bone-in meat aged for 45 days.",
            mn6_title: "Veal Milanese", mn6_desc: "Coated with Italian breadcrumbs.",
            sf1_title: "Aurora Salmon", sf1_desc: "Cherry-wood smoked salmon with caviar.",
            sf2_title: "Charcoal Octopus", sf2_desc: "Grilled octopus with spicy lemon sauce.",
            sf3_title: "Japanese Black Cod", sf3_desc: "Marinated in miso for 72 hours.",
            sf4_title: "King Crab Legs", sf4_desc: "Steamed with herb butter.",
            sf5_title: "Sea Scallops", sf5_desc: "Fresh scallops with cauliflower puree.",
            sf6_title: "Lobster Thermidor", sf6_desc: "French lobster rich in cream and cheese.",
            ds1_title: "Chocolate Diamond", ds1_desc: "Dark Belgian chocolate with gold dust.",
            ds2_title: "Gold Macaron", ds2_desc: "Stuffed with pure pistachio cream.",
            ds3_title: "Saffron Panna Cotta", ds3_desc: "Smooth Italian dessert with saffron.",
            ds4_title: "Royal Berry Tart", ds4_desc: "Crispy dough with fresh berries.",
            ds5_title: "Vanilla Millefeuille", ds5_desc: "Crispy layers with Madagascar vanilla.",
            ds6_title: "Espresso Tiramisu", ds6_desc: "Italian classic with fresh coffee.",
            dr1_title: "Saffron Elixir", dr1_desc: "Blend of pure saffron and rose water.",
            dr2_title: "Damascene Rose Lemonade", dr2_desc: "Fresh lemon with rose extract.",
            dr3_title: "Emerald Mojito", dr3_desc: "Fresh mint and lime with a tropical touch.",
            dr4_title: "Blue Ocean", dr4_desc: "Refreshing blueberry soda.",
            dr5_title: "X4 Specialty Coffee", dr5_desc: "Slow-drip rare Colombian beans.",
            dr6_title: "Luxury Bubbles", dr6_desc: "Sparkling mineral water with gold.",
            form_name: "Full Name", form_guests: "Number of Guests",
            book_title: "Confirm Your Presence", form_btn: "Submit Request",
            form_date: "Booking Date",
            nav_del: "Delivery", del_title: "Home Delivery",
            del_phone: "Phone Number",
            del_area: "Select Area", del_address: "Detailed Address",
            del_item: "Select Dish", del_order_price: "Dish Price:",
            del_fee: "Delivery Fee:", del_free: "Free",
            del_total: "Total:", del_confirm: "Confirm Order",
            cat_starters: "Starters", cat_mains: "Mains", cat_seafood: "Seafood", cat_desserts: "Desserts", cat_drinks: "Drinks",
            area_1: "Abu Rummaneh", area_2: "Al-Malki", area_3: "Al-Mazzah", area_4: "Kafersouseh", area_5: "Dummar",
            area_6: "Jaramana", area_7: "Bab Tuma", area_8: "Al-Qassaa", area_9: "Al-Midan", area_10: "Rukn Al-Din",
            area_11: "Al-Muhajireen", area_12: "Baramkeh", area_13: "Al-Roda", area_14: "Sarouja", area_15: "Al-Qanawat",
            opt_st1: "Royal Caviar Pearls - $450", opt_st2: "Golden Truffle Soup - $120", opt_st3: "Wagyu Carpaccio - $150",
            opt_st4: "Foie Gras - $180", opt_st5: "Smoked Burrata - $95", opt_st6: "Orchid Salad - $85",
            opt_mn1: "Gold-Crusted Steak - $250", opt_mn2: "Truffle Symphony - $180", opt_mn3: "Royal Lamb Chops - $210",
            opt_mn4: "Wild Duck Breast - $190", opt_mn5: "Giant Tomahawk - $320", opt_mn6: "Veal Milanese - $160",
            opt_sf1: "Aurora Salmon - $320", opt_sf2: "Charcoal Octopus - $195", opt_sf3: "Japanese Black Cod - $280",
            opt_sf4: "King Crab Legs - $410", opt_sf5: "Sea Scallops - $170", opt_sf6: "Lobster Thermidor - $390",
            opt_ds1: "Chocolate Diamond - $110", opt_ds2: "Gold Macaron - $85", opt_ds3: "Saffron Panna Cotta - $90",
            opt_ds4: "Royal Berry Tart - $95", opt_ds5: "Vanilla Millefeuille - $105", opt_ds6: "Espresso Tiramisu - $80",
            opt_dr1: "Saffron Elixir - $65", opt_dr2: "Damascene Rose Lemonade - $45", opt_dr3: "Emerald Mojito - $55",
            opt_dr4: "Blue Ocean - $60", opt_dr5: "X4 Specialty Coffee - $40", opt_dr6: "Luxury Bubbles - $85",
            footer_desc: "Luxury is not an option, it's a lifestyle.", footer_copy: " 2026 X4 Restaurant. All rights reserved ©.",
        },
        fr: {
            title: "Restaurant X4 | Luxe Absolu",
            nav_home: "Accueil", nav_about: "Notre Histoire", nav_menu: "Menu Doré", nav_location: "Localisation", nav_book: "Réservation",
            hero_title: "Votre Havre de Luxe à Damas", hero_desc: "Où l'héritage du passé rencontre les arts culinaires futuristes pour offrir une symphonie des sens.", hero_btn: "Réservez Votre Table Royale",
            about_title: "La Légende de X4", about_subtitle: "D'un Petit Rêve à une Icône de Luxe",
            about_desc1: "L'histoire de X4 a commencé dans les vieilles ruelles de Damas, poussée par la passion de fusionner des saveurs orientales authentiques avec la gastronomie moléculaire mondiale. Nous ne voulions pas seulement ouvrir un restaurant ; nous voulions un théâtre sensoriel.",
            about_desc2: "Aujourd'hui, après des années de quête de la perfection, X4 se dresse comme un chef-d'œuvre architectural et culinaire, garantissant une expérience inoubliable.",
            stat_year: "Fondé en", stat_chef: "Chefs Mondiaux",
            menu_title: "Créations du Chef",
            filter_all: "Tout", filter_starters: "Entrées", filter_mains: "Plats Principaux", filter_seafood: "Fruits de Mer", filter_desserts: "Desserts", filter_drinks: "Boissons",
            st1_title: "Perles de Caviar ", st1_desc: "Caviar Beluga premium avec brioche.",
            st2_title: "Soupe à la Truffe  ", st2_desc: "Soupe crémeuse aux éclats de truffe noire.",
            st3_title: "Carpaccio ", st3_desc: "Fines tranches de wagyu cru à l'huile d'olive.",
            st4_title: "Foie Gras", st4_desc: "Foie gras français aux figues caramélisées.",
            st5_title: "Burrata Fumée", st5_desc: "Burrata italienne aux tomates cerises.",
            st6_title: "Salade d'Orchidée", st6_desc: "Feuilles vertes rares avec poussière d'or.",
            mn1_title: "Steak Croûte d'Or", mn1_desc: "Bœuf Wagyu avec flocons d'or 24 carats.",
            mn2_title: "Symphonie aux Truffes", mn2_desc: "Risotto noir italien aux truffes rares.",
            mn3_title: "Côtelettes d'Agneau Royales", mn3_desc: "Côtelettes d'agneau grillées au charbon de chêne.",
            mn4_title: "Magret de Canard Sauvage", mn4_desc: "Avec sauce à l'orange et au safran.",
            mn5_title: "Tomahawk Géant", mn5_desc: "Viande à l'os vieillie pendant 45 jours.",
            mn6_title: "Escalope Milanaise", mn6_desc: "Enrobée de chapelure italienne.",
            sf1_title: "Saumon Aurore", sf1_desc: "Saumon fumé au bois de cerisier avec caviar.",
            sf2_title: "Poulpe au Charbon", sf2_desc: "Poulpe grillé avec sauce citronnée épicée.",
            sf3_title: "Morue Charbonnière Japonaise", sf3_desc: "Marinée au miso pendant 72 heures.",
            sf4_title: "Pattes de Crabe Royal", sf4_desc: "Cuites à la vapeur avec beurre aux herbes.",
            sf5_title: "Coquilles Saint-Jacques", sf5_desc: "Coquilles Saint-Jacques fraîches avec purée de chou-fleur.",
            sf6_title: "Homard Thermidor", sf6_desc: "Homard français riche en crème et fromage.",
            ds1_title: "Diamant Chocolat", ds1_desc: "Chocolat noir belge à la poussière d'or.",
            ds2_title: "Macaron Doré", ds2_desc: "Garni de crème de pistache pure.",
            ds3_title: "Panna Cotta au Safran", ds3_desc: "Dessert italien onctueux au safran.",
            ds4_title: "Tarte Royale aux Fruits Rouges", ds4_desc: "Pâte croustillante avec des fruits rouges frais.",
            ds5_title: "Millefeuille Vanille", ds5_desc: "Couches croustillantes à la vanille de Madagascar.",
            ds6_title: "Tiramisu Espresso", ds6_desc: "Classique italien au café frais.",
            dr1_title: "Élixir de Safran", dr1_desc: "Mélange de safran pur et d'eau de rose.",
            dr2_title: "Limonade à la Rose de Damas", dr2_desc: "Citron frais avec extrait de rose.",
            dr3_title: "Mojito Émeraude", dr3_desc: "Menthe fraîche et citron vert avec une touche tropicale.",
            dr4_title: "Océan Bleu", dr4_desc: "Soda rafraîchissant à la myrtille.",
            dr5_title: "Café de Spécialité X4", dr5_desc: "Grains colombiens rares torréfiés lentement.",
            dr6_title: "Bulles de Luxe", dr6_desc: "Eau minérale pétillante à l'or.",
            form_name: "Nom Complet", form_guests: "Nombre de Personnes",
            book_title: "Confirmez Votre Présence", form_btn: "Envoyer la Demande",
            form_date: "Date de Réservation",
            nav_del: "Livraison", del_title: "Livraison à Domicile",
            del_phone: "Numéro de Téléphone",
            del_area: "Sélectionnez la Zone", del_address: "Adresse Détaillée",
            del_item: "Choisissez le Plat", del_order_price: "Prix du Plat :",
            del_fee: "Frais de Livraison :", del_free: "Gratuit",
            del_total: "Total :", del_confirm: "Confirmer la Commande",
            cat_starters: "Entrées", cat_mains: "Plats Principaux", cat_seafood: "Fruits de Mer", cat_desserts: "Desserts", cat_drinks: "Boissons",
            area_1: "Abou Roumaneh", area_2: "Al-Malki", area_3: "Al-Mezzeh", area_4: "Kafr Sousa", area_5: "Projet Dummar",
            area_6: "Jaramana", area_7: "Bab Touma", area_8: "Al-Qassaa", area_9: "Al-Midan", area_10: "Rukn Al-Din",
            area_11: "Al-Mouhajirine", area_12: "Baramkeh", area_13: "Al-Rawda", area_14: "Sarouja", area_15: "Al-Qanawat",
            opt_st1: "Perles de Caviar Royal - $450", opt_st2: "Soupe à la Truffe Dorée - $120", opt_st3: "Carpaccio de Wagyu - $150",
            opt_st4: "Foie Gras - $180", opt_st5: "Burrata Fumée - $95", opt_st6: "Salade d'Orchidée - $85",
            opt_mn1: "Steak Croûte d'Or - $250", opt_mn2: "Symphonie aux Truffes - $180", opt_mn3: "Côtelettes d'Agneau Royales - $210",
            opt_mn4: "Magret de Canard Sauvage - $190", opt_mn5: "Tomahawk Géant - $320", opt_mn6: "Escalope Milanaise - $160",
            opt_sf1: "Saumon Aurore - $320", opt_sf2: "Poulpe au Charbon - $195", opt_sf3: "Morue Charbonnière Japonaise - $280",
            opt_sf4: "Pattes de Crabe Royal - $410", opt_sf5: "Coquilles Saint-Jacques - $170", opt_sf6: "Homard Thermidor - $390",
            opt_ds1: "Diamant Chocolat - $110", opt_ds2: "Macaron Doré - $85", opt_ds3: "Panna Cotta au Safran - $90",
            opt_ds4: "Tarte Royale aux Fruits Rouges - $95", opt_ds5: "Millefeuille Vanille - $105", opt_ds6: "Tiramisu Espresso - $80",
            opt_dr1: "Élixir de Safran - $65", opt_dr2: "Limonade à la Rose de Damas - $45", opt_dr3: "Mojito Émeraude - $55",
            opt_dr4: "Océan Bleu - $60", opt_dr5: "Café de Spécialité X4 - $40", opt_dr6: "Bulles de Luxe - $85",
            footer_desc: "Le luxe n'est pas une option, c'est un mode de vie.", footer_copy: " 2026 Restaurant X4. Tous droits réservés©."
        },
        de: {
            title: "X4 Restaurant | Absoluter Luxus",
            nav_home: "Startseite", nav_about: "Unsere Geschichte", nav_menu: "Goldenes Menü", nav_location: "Standort", nav_book: "Reservierung",
            hero_title: "Ihre Luxusoase in Damaskus", hero_desc: "Wo das Erbe der Vergangenheit auf futuristische kulinarische Künste trifft, um eine Symphonie der Sinne zu bieten.", hero_btn: "Buchen Sie Ihren Königlichen Tisch",
            about_title: "Die Legende von X4", about_subtitle: "Von einem Kleinen Traum zur Luxusikone",
            about_desc1: "Die Geschichte von X4 begann in den alten Gassen von Damaskus, angetrieben von der Leidenschaft, authentische östliche Aromen mit globaler Molekulargastronomie zu verschmelzen. Wir wollten nicht einfach nur ein Restaurant eröffnen; wir wollten ein sensorisches Theater.",
            about_desc2: "Heute, nach Jahren des Strebens nach Perfektion, steht X4 als architektonisches und kulinarisches Meisterwerk und garantiert ein unvergessliches Erlebnis.",
            stat_year: "Gegründet", stat_chef: "Globale Köche",
            menu_title: "Kreationen des Kochs",
            filter_all: "Alle", filter_starters: "Vorspeisen", filter_mains: "Hauptgerichte", filter_seafood: "Meeresfrüchte", filter_desserts: "Desserts", filter_drinks: "Getränke",
            st1_title: "Königliche Kaviarperlen", st1_desc: "Premium Beluga-Kaviar mit Brioche.",
            st2_title: "Goldene Trüffelsuppe", st2_desc: "Cremesuppe mit schwarzen Trüffelscheiben.",
            st3_title: " Carpaccio", st3_desc: "Rohe Wagyu-Scheiben mit Olivenöl.",
            st4_title: "Foie Gras", st4_desc: "Französische Gänseleber mit karamellisierten Feigen.",
            st5_title: "Geräucherte Burrata", st5_desc: "Italienische Burrata mit Kirschtomaten.",
            st6_title: "Orchideensalat", st6_desc: "Seltene grüne Blätter mit Goldstaub.",
            mn1_title: "Gold-Steak", mn1_desc: "Wagyu-Rind mit 24 Karat Blattgold.",
            mn2_title: "Trüffel-Symphonie", mn2_desc: "Schwarzes italienisches Risotto mit seltenen Trüffeln.",
            mn3_title: "Königliche Lammkoteletts", mn3_desc: "Über Eichenholzkohle gegrillte Lammkoteletts.",
            mn4_title: "Wildentenbrust", mn4_desc: "Mit Orangen- und Safransauce.",
            mn5_title: "Riesen-Tomahawk", mn5_desc: "45 Tage lang gereiftes Fleisch am Knochen.",
            mn6_title: "Kalbfleisch Milanese", mn6_desc: "Mit italienischen Semmelbröseln paniert.",
            sf1_title: "Aurora Lachs", sf1_desc: "Über Kirschholz geräucherter Lachs mit Kaviar.",
            sf2_title: "Holzkohle-Oktopus", sf2_desc: "Gegrillter Oktopus mit würziger Zitronensauce.",
            sf3_title: "Japanischer schwarzer Kabeljau", sf3_desc: "72 Stunden in Miso mariniert.",
            sf4_title: "Königskrabbenbeine", sf4_desc: "Gedämpft mit Kräuterbutter.",
            sf5_title: "Jakobsmuscheln", sf5_desc: "Frische Jakobsmuscheln mit Blumenkohlpüree.",
            sf6_title: "Hummer Thermidor", sf6_desc: "Französischer Hummer reich an Sahne und Käse.",
            ds1_title: "Schokoladen-Diamant", ds1_desc: "Dunkle belgische Schokolade mit Goldstaub.",
            ds2_title: "Gold-Macaron", ds2_desc: "Gefüllt mit reiner Pistaziencreme.",
            ds3_title: "Safran Panna Cotta", ds3_desc: "Zartes italienisches Dessert mit Safran.",
            ds4_title: "Königliche Beerentorte", ds4_desc: "Knuspriger Teig mit frischen Beeren.",
            ds5_title: "Vanille Millefeuille", ds5_desc: "Knusprige Schichten mit Madagaskar-Vanille.",
            ds6_title: "Espresso Tiramisu", ds6_desc: "Italienischer Klassiker mit frischem Kaffee.",
            dr1_title: "Safran-Elixier", dr1_desc: "Mischung aus reinem Safran und Rosenwasser.",
            dr2_title: "Damaszener Rosenlimonade", dr2_desc: "Frische Zitrone mit Rosenextrakt.",
            dr3_title: "Smaragd-Mojito", dr3_desc: "Frische Minze und Limette mit tropischem Touch.",
            dr4_title: "Blauer Ozean", dr4_desc: "Erfrischende Blaubeer-Limonade.",
            dr5_title: "X4 Spezialitätenkaffee", dr5_desc: "Seltene kolumbianische Bohnen, langsam gebrüht.",
            dr6_title: "Luxus-Sprudel", dr6_desc: "Prickelndes Mineralwasser mit Gold.",
            form_name: "Vollständiger Name", form_guests: "Anzahl der Gäste",
            book_title: "Bestätigen Sie Ihre Anwesenheit", form_btn: "Anfrage Senden",
            form_date: "Buchungsdatum",
            nav_del: "Lieferung", del_title: "Hauslieferung",
            del_phone: "Telefonnummer",
            del_area: "Bereich Auswählen", del_address: "Genaue Adresse",
            del_item: "Gericht Auswählen", del_order_price: "Gerichtspreis:",
            del_fee: "Liefergebühr:", del_free: "Kostenlos",
            del_total: "Gesamt:", del_confirm: "Bestellung Bestätigen",
            cat_starters: "Vorspeisen", cat_mains: "Hauptgerichte", cat_seafood: "Meeresfrüchte", cat_desserts: "Desserts", cat_drinks: "Getränke",
            area_1: "Abu Rummaneh", area_2: "Al-Malki", area_3: "Al-Mezzeh", area_4: "Kafr Sousa", area_5: "Dummar",
            area_6: "Jaramana", area_7: "Bab Tuma", area_8: "Al-Qassaa", area_9: "Al-Midan", area_10: "Rukn Al-Din",
            area_11: "Al-Muhajireen", area_12: "Baramkeh", area_13: "Al-Rawda", area_14: "Sarouja", area_15: "Al-Qanawat",
            opt_st1: "Königliche Kaviarperlen - $450", opt_st2: "Goldene Trüffelsuppe - $120", opt_st3: "Wagyu Carpaccio - $150",
            opt_st4: "Gänseleber (Foie Gras) - $180", opt_st5: "Geräucherte Burrata - $95", opt_st6: "Orchideensalat - $85",
            opt_mn1: "Gold-Steak - $250", opt_mn2: "Trüffel-Symphonie - $180", opt_mn3: "Königliche Lammkoteletts - $210",
            opt_mn4: "Wildentenbrust - $190", opt_mn5: "Riesen-Tomahawk - $320", opt_mn6: "Kalbfleisch Milanese - $160",
            opt_sf1: "Aurora Lachs - $320", opt_sf2: "Holzkohle-Oktopus - $195", opt_sf3: "Japanischer schwarzer Kabeljau - $280",
            opt_sf4: "Königskrabbenbeine - $410", opt_sf5: "Jakobsmuscheln - $170", opt_sf6: "Hummer Thermidor - $390",
            opt_ds1: "Schokoladen-Diamant - $110", opt_ds2: "Gold-Macaron - $85", opt_ds3: "Safran Panna Cotta - $90",
            opt_ds4: "Königliche Beerentorte - $95", opt_ds5: "Vanille Millefeuille - $105", opt_ds6: "Espresso Tiramisu - $80",
            opt_dr1: "Safran-Elixier - $65", opt_dr2: "Damaszener Rosenlimonade - $45", opt_dr3: "Smaragd-Mojito - $55",
            opt_dr4: "Blauer Ozean - $60", opt_dr5: "X4 Spezialitätenkaffee - $40", opt_dr6: "Luxus-Sprudel - $85",
            footer_desc: "Luxus ist keine Option, es ist ein Lebensstil.", footer_copy: " 2026 X4 Restaurant. Alle Rechte vorbehalten©."
        }
    };

    const langSwitch = document.getElementById('lang-switch');
    // جلب اللغة المحفوظة في الجلسة أو تعيين العربية كافتراضية
    const savedLang = localStorage.getItem('x4-lang') || 'ar';
    langSwitch.value = savedLang;
    setLanguage(savedLang);

    langSwitch.addEventListener('change', (e) => {
        const lang = e.target.value;
        setLanguage(lang);
        localStorage.setItem('x4-lang', lang); // حفظ خيار المستخدم لتجربة متصلة بين الصفحات
    });

    function setLanguage(lang) {
        htmlElement.setAttribute('lang', lang);
        htmlElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

        // تحديث النصوص العادية
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                el.textContent = translations[lang][key];
            }
        });

        // تحديث الـ Placeholders في الحقول العادية إن وجدت
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (translations[lang] && translations[lang][key]) {
                el.setAttribute('placeholder', translations[lang][key]);
            }
        });

        // تحديث عناوين الـ Select Groups (أصناف المنيو)
        document.querySelectorAll('[data-i18n-label]').forEach(el => {
            const key = el.getAttribute('data-i18n-label');
            if (translations[lang] && translations[lang][key]) {
                el.setAttribute('label', translations[lang][key]);
            }
        });
    }

    // 4. نظام فلترة القائمة (Menu Filtering Logic)
    // برمجته ليتوافق مع هيكلية شبكة Bootstrap (Grid System) باستخدام d-none
    const filterBtns = document.querySelectorAll('.filter-btn');
    const menuItemsWrapper = document.querySelectorAll('.menu-item-wrapper');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            menuItemsWrapper.forEach(wrapper => {
                wrapper.classList.add('d-none');

                if (filterValue === 'all' || wrapper.getAttribute('data-category') === filterValue) {
                    wrapper.classList.remove('d-none');

                    // إضافة حركة ظهرو ناعمة (Staggered Animation Effect)
                    const card = wrapper.querySelector('.tilt-card');
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                }
            });
        });
    });

    // 5. تقنية المراقبة البصرية (Intersection Observer API)
    // أفضل بكثير من استهلاك الـ Scroll Event، تقوم بإظهار العناصر فقط عند وصولها للشاشة
    const scrollRevealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                scrollRevealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });

    document.querySelectorAll('.hidden').forEach(el => scrollRevealObserver.observe(el));

    // 6. برمجة الميلان ثلاثي الأبعاد للبطاقات (3D Tilt Effect)
    // حساب موقع المؤشر بدقة داخل العنصر لعكس الزوايا وإعطاء إحساس الواقعية
    const tiltCards = document.querySelectorAll('.card-inner');
    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const cardRect = card.getBoundingClientRect();
            const mouseXInsideCard = e.clientX - cardRect.left;
            const mouseYInsideCard = e.clientY - cardRect.top;
            const cardCenterX = cardRect.width / 2;
            const cardCenterY = cardRect.height / 2;
            const rotateAngleX = ((mouseYInsideCard - cardCenterY) / cardCenterY) * -15;
            const rotateAngleY = ((mouseXInsideCard - cardCenterX) / cardCenterX) * 15;
            card.style.transform = `perspective(1200px) rotateX(${rotateAngleX}deg) rotateY(${rotateAngleY}deg) scale3d(1.05, 1.05, 1.05)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transition = "transform 0.5s ease";
            card.style.transform = `perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
        });

        card.addEventListener('mouseenter', () => {
            card.style.transition = "none";
        });
    });

    // 7. معالجة نماذج الحجز (Form Submission & Validation Mockup)
    const bookingForm = document.getElementById('bookingForm');
    const formMessage = document.getElementById('formMessage');
    const guestNameInput = document.getElementById('guestName');

    if (bookingForm) {
        bookingForm.addEventListener('submit', (event) => {
            event.preventDefault(); // منع إعادة تحميل الصفحة الافتراضي
            const guestName = guestNameInput.value.trim();
            const submitButton = bookingForm.querySelector('.form-btn');
            const currentLang = htmlElement.getAttribute('lang') || 'ar';

            // تأثير إرسال الطلب (Micro-interaction)
            submitButton.style.opacity = '0';
            submitButton.style.pointerEvents = 'none';

            setTimeout(() => {
                submitButton.style.display = 'none';
                formMessage.style.display = 'block';

                if (currentLang === 'ar') formMessage.innerHTML = `بانتظار تشريفك يا <strong>${guestName}</strong>. تم تأكيد الحجز!`;
                else if (currentLang === 'en') formMessage.innerHTML = `Looking forward to hosting you, <strong>${guestName}</strong>. Booking confirmed!`;
                else if (currentLang === 'fr') formMessage.innerHTML = `Au plaisir de vous recevoir, <strong>${guestName}</strong>.  Réservation confirmée !`;
                else if (currentLang === 'de') formMessage.innerHTML = `Wir freuen uns auf Sie, <strong>${guestName}</strong>.  Buchung bestätigt!`;

                // تحفيز المؤشر كإشعار إضافي للنجاح
                document.body.classList.add('hovered');
                setTimeout(() => document.body.classList.remove('hovered'), 600);
            }, 400);
        });

    }

    // 8. نظام الفواتير الديناميكي لطلبات التوصيل (Real-time Receipt Generation)
    const deliveryItem = document.getElementById('deliveryItem');
    const receiptBox = document.getElementById('receiptBox');
    const resItemPrice = document.getElementById('resItemPrice');
    const resTotal = document.getElementById('resTotal');
    const deliveryForm = document.getElementById('deliveryForm');
    const deliveryMessage = document.getElementById('deliveryMessage');
    const confirmDeliveryBtn = document.getElementById('confirmDeliveryBtn');

    if (deliveryItem) {
        deliveryItem.addEventListener('change', () => {
            const itemPrice = parseFloat(deliveryItem.value);

            // حساب التكلفة (مجهز لإضافة ضرائب أو أجرة توصيل لاحقاً إذا لزم الأمر)
            resItemPrice.textContent = `$${itemPrice}`;
            resTotal.textContent = `$${itemPrice}`;

            receiptBox.classList.remove('d-none');
        });
    }

    if (deliveryForm) {
        deliveryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const currentLang = document.documentElement.getAttribute('lang') || 'ar';

            confirmDeliveryBtn.style.display = 'none';
            receiptBox.style.display = 'none';

            if (currentLang === 'ar') {
                deliveryMessage.innerHTML = 'تم استلام طلبك بنجاح! سيتم التواصل معك قريباً لتأكيد التوصيل المجاني.';
            } else if (currentLang === 'en') {
                deliveryMessage.innerHTML = 'Order received successfully! We will contact you soon for free delivery.';
            } else if (currentLang === 'fr') {
                deliveryMessage.innerHTML = 'Commande reçue avec succès ! Nous vous contacterons bientôt pour votre livraison gratuite.';
            } else if (currentLang === 'de') {
                deliveryMessage.innerHTML = 'Ihre Bestellung wurde erfolgreich entgegengenommen! Wir werden Sie in Kürze bezüglich der kostenlosen Lieferung kontaktieren.';
            }

            deliveryMessage.style.display = 'block';
        });
    }

    // 9. نظام القائمة المنسدلة للجوال (Hamburger Menu)
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navLinks = document.querySelector('.nav-links');

    if (hamburgerBtn && navLinks) {
        hamburgerBtn.addEventListener('click', () => {
            hamburgerBtn.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                hamburgerBtn.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

});