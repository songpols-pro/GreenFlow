import './style.css';

/* -------------------------------------------------------------
 * 0. TRANSLATION DICTIONARY (BILINGUAL SUPPORT)
 * ------------------------------------------------------------- */
const i18nData = {
  en: {
    btn_order_fresh: "Order Fresh",
    btn_view_produce: "View Produce",
    btn_see_produce: "See Produce",
    btn_visit_farm: "Visit the Farm",
    btn_get_in_touch: "Get in Touch",
    
    nav_produce: "Produce",
    nav_grows: "How It Grows",
    nav_wholesale: "Wholesale",
    nav_contact: "Get In Touch",
    
    hero_title: 'Freshness <br><span class="flow">Flowing</span> Daily.',
    hero_tagline: "Crisp, clean, nutrient-rich lettuce and leafy greens grown in our local state-of-the-art water-flowing channels. Harvested at sunrise, delivered to your table by sunset.",
    
    fc1_label: 'Butterhead <small>Fresh</small>',
    fc2_label: 'Oakleaf <small>Daily</small>',
    fc3_label: 'Romaine <small>Crisp</small>',
    fc4_label: 'Basil <small>Herbs</small>',
    
    interactive_heading: "What's growing today?",
    interactive_caption: "✦ Move your cursor!",
    
    catalog_tag: "What We Grow",
    catalog_heading: "Explore Our Fresh Greens",
    catalog_desc: "Every leaf is grown hydroponically in clean, flowing water — pesticide-free and picked at peak crispness.",
    
    filter_all: "All Greens",
    filter_lettuce: "Lettuces",
    filter_herbs: "Herbs",
    filter_salad: "Salad Mixes",
    filter_micro: "Microgreens",
    
    grows_tag: "Beyond the Leaf",
    grows_title: "How Our Flowing-Water System Works",
    grows_desc: "We use the NFT (Nutrient Film Technique) hydroponic method. A very shallow stream of nutrient-rich water continuously recirculates through our white growing channels, directly bathing the bare roots of each plant.",
    
    grow_caption_greenhouse: "The Greenhouse",
    grow_caption_roots: "Roots in the Flow",
    
    step1_title: "No Soil, Just Water",
    step1_desc: "By eliminating soil, we eliminate soil-borne pests and diseases, keeping our crops 100% clean.",
    step2_title: "90% Less Water Used",
    step2_desc: "Our recirculating design uses a tiny fraction of the water required by traditional crop farming.",
    step3_title: "Continuous Flow",
    step3_desc: "Gentle flowing water ensures root systems have constant access to water, oxygen, and organic nutrients.",
    
    wholesale_tag: "Subscriptions & Supply",
    wholesale_title: "Fresh Greens, Delivered",
    wholesale_desc: "Subscribe to our weekly Greenbox program to receive hand-picked, crispy greens at your doorstep every Thursday morning. We also partner with local cafes and restaurants to provide consistent wholesale supply.",
    
    contact_tag: "Get in Touch",
    contact_title: "Talk to our growers",
    contact_text: "Have questions about our NFT systems, wholesale volumes, or weekly home subscription packages? We'd love to chat. Reach out directly below:",
    
    btn_label_wa: "WhatsApp",
    btn_label_email: "Email",
    btn_label_phone: "Phone",
    
    footer_summary: "Pioneering modern, clean, sustainable farming in local neighborhoods. Fresh greens with no compromise on quality or flavor.",
    footer_col_produce: "Produce",
    footer_col_farm: "Our Farm",
    footer_col_services: "Connect",
    
    foot_produce: "Produce",
    foot_lettuce: "Lettuce",
    foot_herbs: "Herbs",
    foot_farm: "Our Farm",
    foot_grows: "How It Grows",
    foot_about: "About",
    foot_contact: "Contact",
    foot_wholesale: "Wholesale",
    foot_delivery: "Delivery",
    
    footer_copyright: "© 2026 Greenflow Farm. All rights reserved. Locally grown, internationally minded.",
    
    modal_stat_cycle: "Growth Cycle",
    modal_stat_ec: "Nutrient Level (EC)",
    modal_stat_temp: "Water Temp",
    modal_pairing_title: "Culinary Pairings"
  },
  th: {
    btn_order_fresh: "สั่งผักสด",
    btn_view_produce: "ดูผลผลิต",
    btn_see_produce: "ดูผลผลิต",
    btn_visit_farm: "เยี่ยมชมฟาร์ม",
    btn_get_in_touch: "ติดต่อเรา",
    
    nav_produce: "ผลผลิต",
    nav_grows: "วิธีการปลูก",
    nav_wholesale: "ขายส่ง",
    nav_contact: "ติดต่อเรา",
    
    hero_title: 'ความสดชื่น <br>ที่<span class="flow">ไหลเวียน</span>ทุกวัน',
    hero_tagline: "ผักสลัดและผักใบเขียวที่กรอบ สะอาด อุดมด้วยสารอาหาร เติบโตในรางน้ำไหลที่ทันสมัยของเรา เก็บเกี่ยวตอนพระอาทิตย์ขึ้น ส่งตรงถึงโต๊ะอาหารของคุณก่อนพระอาทิตย์ตก",
    
    fc1_label: 'บัตเตอร์เฮด <small>สดใหม่</small>',
    fc2_label: 'โอ๊คลีฟ <small>รายวัน</small>',
    fc3_label: 'โรเมน <small>กรอบอร่อย</small>',
    fc4_label: 'โหระพา <small>สมุนไพร</small>',
    
    interactive_heading: "วันนี้มีอะไรโตบ้าง?",
    interactive_caption: "✦ ขยับเมาส์ไปรอบๆ!",
    
    catalog_tag: "สิ่งที่เราปลูก",
    catalog_heading: "สำรวจผักสดของเรา",
    catalog_desc: "ผักทุกใบปลูกด้วยระบบไฮโดรโปนิกส์ในน้ำไหลที่สะอาด ปลอดภัย ไร้สารเคมี และเก็บเกี่ยวที่ระดับความกรอบสูงสุด",
    
    filter_all: "ผักทั้งหมด",
    filter_lettuce: "ผักสลัด",
    filter_herbs: "สมุนไพร",
    filter_salad: "ผักสลัดมิกซ์",
    filter_micro: "ไมโครกรีน",
    
    grows_tag: "มากกว่าแค่ใบผัก",
    grows_title: "ระบบน้ำไหลของเราทำงานอย่างไร",
    grows_desc: "เราใช้วิธีไฮโดรโปนิกส์แบบ NFT (Nutrient Film Technique) โดยปล่อยให้น้ำผสมสารอาหารไหลเป็นแผ่นฟิล์มบางๆ หมุนเวียนผ่านรางปลูกสีขาวอย่างต่อเนื่อง เพื่อหล่อเลี้ยงรากของพืชโดยตรง",
    
    grow_caption_greenhouse: "กรีนเฮาส์",
    grow_caption_roots: "รากในน้ำไหล",
    
    step1_title: "ไม่มีดิน ใช้เพียงแค่น้ำ",
    step1_desc: "การไม่ใช้ดินช่วยลดปัญหาศัตรูพืชและโรคที่มาจากดิน ทำให้ผลผลิตของเราสะอาดบริสุทธิ์ 100%",
    step2_title: "ใช้น้ำน้อยลง 90%",
    step2_desc: "ระบบหมุนเวียนน้ำของเราใช้น้ำเพียงเสี้ยวเดียวเมื่อเทียบกับการทำเกษตรกรรมแบบดั้งเดิมบนดิน",
    step3_title: "การไหลเวียนอย่างต่อเนื่อง",
    step3_desc: "น้ำที่ไหลอย่างนุ่มนวลช่วยให้ระบบรากได้รับน้ำ ออกซิเจน และสารอาหารอย่างต่อเนื่องสม่ำเสมอ",
    
    wholesale_tag: "ขายส่ง & สมัครสมาชิก",
    wholesale_title: "จัดส่งผักสดใหม่ถึงมือคุณ",
    wholesale_desc: "สมัครสมาชิกโปรแกรม Greenbox รายสัปดาห์เพื่อรับผักสดกรอบที่คัดสรรด้วยมือส่งตรงถึงหน้าบ้านคุณทุกเช้าวันพฤหัสบดี นอกจากนี้เรายังร่วมมือกับร้านกาแฟและร้านอาหารในพื้นที่เพื่อจัดส่งผักราคาส่งอย่างสม่ำเสมอ",
    
    contact_tag: "ติดต่อเรา",
    contact_title: "พูดคุยกับผู้ปลูกของเรา",
    contact_text: "มีคำถามเกี่ยวกับระบบ NFT ของเรา, ปริมาณการขายส่ง หรือแพ็คเกจสมัครสมาชิกรายสัปดาห์สำหรับครัวเรือนใช่ไหม? เรายินดีที่จะพูดคุย ติดต่อเราโดยตรงด้านล่างนี้เลย:",
    
    btn_label_wa: "วอทส์แอปป์",
    btn_label_email: "อีเมล",
    btn_label_phone: "โทรเลย",
    
    footer_summary: "บุกเบิกการทำฟาร์มที่ทันสมัย สะอาด และยั่งยืนในชุมชน ผักสดใหม่คุณภาพสูงโดยไม่ลดทอนรสชาติ",
    footer_col_produce: "ผลผลิต",
    footer_col_farm: "ฟาร์มของเรา",
    footer_col_services: "เชื่อมต่อ",
    
    foot_produce: "ผลผลิต",
    foot_lettuce: "ผักสลัดสด",
    foot_herbs: "สมุนไพรอโรมา",
    foot_micro: "ไมโครกรีน",
    foot_salad: "ผักสลัดมิกซ์",
    foot_grows: "วิธีการปลูก",
    foot_nft: "เทคโนโลยี NFT",
    foot_about: "เกี่ยวกับเรา",
    foot_contact: "ติดต่อเรา",
    foot_wholesale: "การขายส่ง",
    foot_delivery: "พื้นที่จัดส่ง",
    
    footer_copyright: "© 2026 ฟาร์ม Greenflow สงวนลิขสิทธิ์ ปลูกในท้องถิ่น ใส่ใจระดับสากล",
    
    modal_stat_cycle: "ระยะเวลาเติบโต",
    modal_stat_ec: "แร่ธาตุอาหาร (EC)",
    modal_stat_temp: "อุณหภูมิน้ำ",
    modal_pairing_title: "เมนูแนะนำ"
  }
};

/* -------------------------------------------------------------
 * 1. DOM SELECTORS & STATE
 * ------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.querySelector('.hamburger');
  const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  const headerNav = document.querySelector('.nav');
  const fWord = document.getElementById('footerWord');
  const grid = document.getElementById('produceGrid');
  const cards = document.querySelectorAll('.float-card');
  const trail = document.getElementById('trail');
  const globalTrailContainer = document.getElementById('global-trail-container');

  /* ---------- 10 original produce catalog items ---------- */
  const produce = {
    en: [
      {
        id: 'butterhead',
        name: 'Butterhead Lettuce',
        cat: 'lettuce',
        img: 'butterhead.png',
        tag: '100% Hydroponic',
        desc: 'Known for its soft, buttery texture and sweet, mild flavor. Our butterhead grows in pristine flowing water channels, allowing the leaves to remain tender yet crisp at the core.',
        cycle: '40-45 Days',
        ph: '5.6 - 6.2',
        ec: '1.2 - 1.6 mS/cm',
        temp: '18°C - 22°C',
        pair: 'Ceasar salad, light vinaigrette wraps, and gourmet burgers.'
      },
      {
        id: 'romaine',
        name: 'Romaine Lettuce',
        cat: 'lettuce',
        img: 'romaine.png',
        tag: '100% Hydroponic',
        desc: 'A classic crunchy favorite with thick, sturdy leaves. It offers a fresh, earthy flavor and holds up beautifully to creamy dressings and light grilling.',
        cycle: '35-40 Days',
        ph: '6.0 - 6.5',
        ec: '1.4 - 1.8 mS/cm',
        temp: '16°C - 20°C',
        pair: 'Traditional Caesar Salad, grilled wedges, and healthy green smoothies.'
      },
      {
        id: 'oakleaf',
        name: 'Oakleaf Lettuce',
        cat: 'lettuce',
        img: 'oakleaf.png',
        tag: '100% Hydroponic',
        desc: 'Beautiful, deeply lobed leaves that resemble oak foliage. Tender and slightly nutty, this lettuce adds volume and a delicate texture to salad bowls.',
        cycle: '38-42 Days',
        ph: '5.8 - 6.2',
        ec: '1.1 - 1.5 mS/cm',
        temp: '18°C - 21°C',
        pair: 'Roasted sesame dressing salads, smoked salmon, and plating wraps.'
      },
      {
        id: 'frisee',
        name: 'Frisée Greens',
        cat: 'salad-mix',
        img: 'salad_mix.png',
        tag: '100% Hydroponic',
        desc: 'Curly, frizzy leaves with a slightly bitter, peppery kick. Highly valued by culinary chefs for adding complex textures and flavor depth to premium salad plates.',
        cycle: '42-48 Days',
        ph: '5.5 - 6.0',
        ec: '1.2 - 1.6 mS/cm',
        temp: '15°C - 18°C',
        pair: 'French bistro salads, warm bacon vinaigrette, and poached eggs.'
      },
      {
        id: 'basil',
        name: 'Sweet Basil',
        cat: 'herbs',
        img: 'basil.png',
        tag: 'Aromatic',
        desc: 'Intensely fragrant with sweet, peppery, and anise-like notes. Cultivated in optimized water channels for elevated essential oil content and larger, greener leaves.',
        cycle: '28-35 Days',
        ph: '5.5 - 6.5',
        ec: '1.6 - 2.2 mS/cm',
        temp: '20°C - 25°C',
        pair: 'Fresh Caprese salad, homemade pesto sauce, and classic tomato pasta.'
      },
      {
        id: 'rocket',
        name: 'Rocket / Arugula',
        cat: 'herbs',
        img: 'salad_mix.png',
        tag: 'Peppery Note',
        desc: 'Bold, peppery, and nutty greens that pack a punch. Rich in vitamins and anti-oxidants, rocket is the perfect accent for pizzas, pastas, and sharp cheeses.',
        cycle: '30-35 Days',
        ph: '6.0 - 6.8',
        ec: '1.5 - 2.0 mS/cm',
        temp: '16°C - 22°C',
        pair: 'Prosciutto pizzas, shaved parmesan salads, and lemon-olive oil dressings.'
      },
      {
        id: 'coriander',
        name: 'Coriander',
        cat: 'herbs',
        img: 'basil.png',
        tag: 'Aromatic',
        desc: 'Bright, citrusy, and refreshing herb essential to local and global cuisines. Grown cleanly without soil so it can be eaten root-to-leaf with zero washing hassle.',
        cycle: '32-38 Days',
        ph: '5.8 - 6.4',
        ec: '1.2 - 1.8 mS/cm',
        temp: '18°C - 24°C',
        pair: 'Spicy Thai soups (Tom Yum), fresh salsa dips, curry toppings, and rice wraps.'
      },
      {
        id: 'peashoots',
        name: 'Pea Shoots',
        cat: 'microgreens',
        img: 'pea_shoots.png',
        tag: 'Nutrient Dense',
        desc: 'Sweet, tender, and tasting exactly like fresh peas. Harvested young as microgreens, they are packed with vitamins A, C, and plant proteins.',
        cycle: '10-14 Days',
        ph: '5.5 - 6.0',
        ec: '0.8 - 1.2 mS/cm',
        temp: '15°C - 20°C',
        pair: 'Stir-fried garlic greens, raw spring salad mix, and decorative plating.'
      },
      {
        id: 'mixedsalad',
        name: 'Signature Salad Mix',
        cat: 'salad-mix',
        img: 'salad_mix.png',
        tag: 'Ready to Eat',
        desc: 'A curated mix of our finest lettuces, harvested and pre-washed. Ready to enjoy for quick lunches or healthy dinner sides.',
        cycle: '35-40 Days',
        ph: '5.8 - 6.2',
        ec: '1.2 - 1.6 mS/cm',
        temp: '17°C - 21°C',
        pair: 'Honey mustard vinaigrette, grilled chicken salads, and healthy lunch boxes.'
      },
      {
        id: 'spinach',
        name: 'Baby Spinach',
        cat: 'salad-mix',
        img: 'salad_mix.png',
        tag: 'Iron Rich',
        desc: 'Tender baby spinach leaves with a sweet, mild flavor. Highly nutritious, packed with iron and calcium, and perfect for raw salads or cooking.',
        cycle: '30-35 Days',
        ph: '6.0 - 7.0',
        ec: '1.4 - 2.0 mS/cm',
        temp: '16°C - 20°C',
        pair: 'Creamed spinach, morning green juices, and warm bacon spinach salads.'
      }
    ],
    th: [
      {
        id: 'butterhead',
        name: 'ผักกาดหอมบัตเตอร์เฮด',
        cat: 'lettuce',
        img: 'butterhead.png',
        tag: 'ไฮโดรโปนิกส์ 100%',
        desc: 'ผักที่มีเนื้อสัมผัสนุ่มละมุนลิ้นคล้ายเนย มีรสหวานและกลิ่นหอมอ่อนๆ บัตเตอร์เฮดของเราเติบโตในรางน้ำไหลที่บริสุทธิ์ ทำให้ปราศจากเศษดิน สะอาด ปลอดสารเคมี และใบอ่อนคงความชุ่มฉ่ำ',
        cycle: '40-45 วัน',
        ph: '5.6 - 6.2',
        ec: '1.2 - 1.6 mS/cm',
        temp: '18°C - 22°C',
        pair: 'สลัดซีซาร์, แรปผักสดทูน่า, และเบอร์เกอร์พรีเมียมเนื้อฉ่ำ'
      },
      {
        id: 'romaine',
        name: 'ผักกาดหอมคอส / โรเมน',
        cat: 'lettuce',
        img: 'romaine.png',
        tag: 'ไฮโดรโปนิกส์ 100%',
        desc: 'ผักสลัดยอดนิยมที่มีใบเรียวหนา ก้านหนาเนื้อกรอบมาก และมีรสชาติหวานธรรมชาติตามแบบฉบับโรมันโบราณ ทนทานต่อการคลุกเคล้าน้ำสลัดเนื้อข้น เหมาะที่สุดสำหรับเมนูสลัดคลาสสิก',
        cycle: '35-40 วัน',
        ph: '6.0 - 6.5',
        ec: '1.4 - 1.8 mS/cm',
        temp: '16°C - 20°C',
        pair: 'สลัดซีซาร์แท้ๆ, นำไปย่างกระทะแล้วราดซอสน้ำสลัดใส, และสมูทตี้ผักปั่น'
      },
      {
        id: 'oakleaf',
        name: 'ผักกาดหอมโอ๊คลีฟ',
        cat: 'lettuce',
        img: 'oakleaf.png',
        tag: 'ไฮโดรโปนิกส์ 100%',
        desc: 'ผักกาดหอมใบหยักเว้าลึกเป็นแฉกสวยงามคล้ายใบโอ๊ค เนื้อสัมผัสนุ่มเบา มีรสชาติมันๆ คล้ายถั่ว (Nutty flavor) ช่วยเพิ่มความน่าทาน มิติ และสัมผัสที่ซับซ้อนให้กับการจัดจานสลัด',
        cycle: '38-42 วัน',
        ph: '5.8 - 6.2',
        ec: '1.1 - 1.5 mS/cm',
        temp: '18°C - 21°C',
        pair: 'สลัดน้ำใสสไตล์ญี่ปุ่น, ทานเคียงปลาแซลมอนรมควัน, และใช้ตกแต่งขอบจาน'
      },
      {
        id: 'frisee',
        name: 'ผักกาดหอมฟริสเซ่',
        cat: 'salad-mix',
        img: 'salad_mix.png',
        tag: 'ไฮโดรโปนิกส์ 100%',
        desc: 'ผักสลัดใบฝอยหยิกสีเขียวอ่อนแกมขาว รสชาติแฝงความขมปนเผ็ดจางๆ เป็นที่ชื่นชอบของเชฟอาหารยุโรปในการเพิ่มรสสัมผัสกรอบเบาและความสมดุลของรสชาติให้กับจานสลัดหรู',
        cycle: '42-48 วัน',
        ph: '5.5 - 6.0',
        ec: '1.2 - 1.6 mS/cm',
        temp: '15°C - 18°C',
        pair: 'สลัดบิสโทรฝรั่งเศส, ไข่ดาวน้ำเยิ้มๆ (Poached Egg), และราดเบคอนเบิร์นน้ำส้มสายชู'
      },
      {
        id: 'basil',
        name: 'โหระพาหวาน',
        cat: 'herbs',
        img: 'basil.png',
        tag: 'กลิ่นหอม',
        desc: 'สมุนไพรอโรมาที่มีกลิ่นหอมอวล รสหวานเผ็ดปลายลิ้นอันเป็นเอกลักษณ์ ปลูกในระบบรางน้ำไหลหมุนเวียนเพื่อกระตุ้นต่อมน้ำมันหอมระเหยให้ใบมีกลิ่นหอมแรงและเข้มข้นที่สุด',
        cycle: '28-35 วัน',
        ph: '5.5 - 6.5',
        ec: '1.6 - 2.2 mS/cm',
        temp: '20°C - 25°C',
        pair: 'สลัดคาเปรเซ่มะเขือเทศชีสสด, ซอสโหระพาเพสโต้ทำเอง, และพาสต้าผัดแห้ง'
      },
      {
        id: 'rocket',
        name: 'ผักร็อคเก็ต / อะรูกูล่า',
        cat: 'herbs',
        img: 'salad_mix.png',
        tag: 'รสเผ็ดซ่า',
        desc: 'ผักใบเรียวหยักที่โดดเด่นด้วยรสเผ็ดร้อนพริกไทยปนความมัน อุดมไปด้วยวิตามินและสารต่อต้านอนุมูลอิสระสูง เหมาะสำหรับการตัดรสเลี่ยนบนแป้งและเนื้อสัตว์ชีสเยิ้ม',
        cycle: '30-35 วัน',
        ph: '6.0 - 6.8',
        ec: '1.5 - 2.0 mS/cm',
        temp: '16°C - 22°C',
        pair: 'โรยหน้าพิซซ่าพาร์มาแฮมชีส, สลัดพาร์เมซานชีสฝาน, และน้ำสลัดน้ำมันมะกอกมะนาว'
      },
      {
        id: 'coriander',
        name: 'ผักชี',
        cat: 'herbs',
        img: 'basil.png',
        tag: 'กลิ่นหอม',
        desc: 'สมุนไพรกลิ่นสะอาดเย็นสดชื่น หัวใจหลักของเมนูอาหารเอเชีย การเติบโตในระบบน้ำไหลไร้ดินช่วยให้คุณสามารถนำไปปรุงอาหารได้ทั้งราก ล้างง่าย ไม่เหม็นโคลนทราย 100%',
        cycle: '32-38 วัน',
        ph: '5.8 - 6.4',
        ec: '1.2 - 1.8 mS/cm',
        temp: '18°C - 24°C',
        pair: 'โรยหน้าแกงไทย, ต้มยำกุ้ง, สลัดน้ำจิ้มซีฟู้ดรสจัดจ้าน, และโรยหน้าทาโก้'
      },
      {
        id: 'peashoots',
        name: 'ยอดอ่อนถั่วลันเตา',
        cat: 'microgreens',
        img: 'pea_shoots.png',
        tag: 'สารอาหารสูง',
        desc: 'ต้นอ่อนรสชาติกรอบและมีรสหวานธรรมชาติเหมือนถั่วลันเตาฝักสด เก็บเกี่ยวในขณะยังเป็นยอดอ่อนไมโครกรีนเพื่อดึงโปรตีน วิตามิน A, C จากพืชออกมาในสัดส่วนที่สูงที่สุด',
        cycle: '10-14 วัน',
        ph: '5.5 - 6.0',
        ec: '0.8 - 1.2 mS/cm',
        temp: '15°C - 20°C',
        pair: 'ผัดน้ำมันหอยไฟแดงแป๊บเดียว, ทานสดในสลัดโรลแป้งบาง, และตกแต่งอาหารหรู'
      },
      {
        id: 'mixedsalad',
        name: 'สลัดมิกซ์สูตรพิเศษ',
        cat: 'salad-mix',
        img: 'salad_mix.png',
        tag: 'พร้อมรับประทาน',
        desc: 'การผสมผสานผักสลัดบัตเตอร์เฮด คอส และโอ๊คลีฟล้างทำความสะอาดสะอาดด้วยน้ำโอโซนพร้อมทาน สะดวกและได้คุณค่าสารอาหารครบถ้วนเหมาะสำหรับคนเมืองรักสุขภาพ',
        cycle: '35-40 วัน',
        ph: '5.8 - 6.2',
        ec: '1.2 - 1.6 mS/cm',
        temp: '17°C - 21°C',
        pair: 'ทานคู่กับน้ำสลัดงาครีมหรือน้ำสลัดผลไม้ใส, อกไก่อบ, และกล่องอาหารเพื่อสุขภาพ'
      },
      {
        id: 'spinach',
        name: 'เบบี้สปิแนช',
        cat: 'salad-mix',
        img: 'salad_mix.png',
        tag: 'ธาตุเหล็กสูง',
        desc: 'ใบเบบี้สปิแนชขนาดพอดีคำ เนื้อสัมผัสอ่อนนุ่มและรสหวานตามธรรมชาติ (ไม่ขมฝาดเหมือนผักโขมแก่) โดดเด่นด้วยวิตามินแร่เหล็ก แคลเซียม และสารบำรุงสายตาชั้นเลิศ',
        cycle: '30-35 วัน',
        ph: '6.0 - 7.0',
        ec: '1.4 - 2.0 mS/cm',
        temp: '16°C - 20°C',
        pair: 'ผักโขมอบชีสร้อนๆ, น้ำผักสกัดเย็นบำรุงผิวพรรณ, และสลัดเบบี้สปิแนชเบคอนกรอบ'
      }
    ]
  };

  /* -------------------------------------------------------------
   * 2. CARD RENDERING ENGINE (INTEGRATED WITH I18N)
   * ------------------------------------------------------------- */
  function renderCards(lang) {
    if (!grid) return;
    const list = produce[lang] || produce['en'];
    grid.innerHTML = list.map(p => `
      <div class="card" data-id="${p.id}" data-cat="${p.cat}" style="cursor: pointer;">
        <div class="photo">
          <span class="hydro-tag">${lang === 'en' ? '🌱 Pesticide-free' : '🌱 ปลอดสารพิษ'}</span>
          <img src="/images/${p.img}" alt="${p.name}" loading="lazy" />
        </div>
        <span class="name-pill">${p.name}</span>
      </div>`).join('');

    // Re-apply current active filter to new DOM cards
    const activeFilterBtn = document.querySelector('.filter.active');
    if (activeFilterBtn) {
      const f = activeFilterBtn.dataset.filter;
      document.querySelectorAll('.card').forEach(c => {
        const show = f === 'all' || c.dataset.cat === f;
        c.classList.toggle('hide', !show);
      });
    }
  }

  /* -------------------------------------------------------------
   * 3. BILINGUAL MULTI-LANGUAGE SWITCHER LOGIC
   * ------------------------------------------------------------- */
  let currentLang = 'en';

  function setLanguage(lang) {
    currentLang = lang;
    
    // Toggle active state on language buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
      if (btn.getAttribute('data-lang') === lang) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // Translate standard elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (i18nData[lang] && i18nData[lang][key] !== undefined) {
        el.textContent = i18nData[lang][key];
      }
    });

    // Translate HTML elements
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      if (i18nData[lang] && i18nData[lang][key] !== undefined) {
        el.innerHTML = i18nData[lang][key];
      }
    });

    // Re-render produce cards
    renderCards(lang);

    // Update document HTML language attribute
    document.documentElement.lang = lang;
  }

  // Attach language click listeners
  document.querySelectorAll('.lang-switch').forEach(switcher => {
    switcher.addEventListener('click', (e) => {
      const btn = e.target.closest('.lang-btn');
      if (btn) {
        const lang = btn.getAttribute('data-lang');
        setLanguage(lang);
      }
    });
  });

  // Default to English on start
  setLanguage('en');

  /* -------------------------------------------------------------
   * 4. MOBILE HAMBURGER MENU
   * ------------------------------------------------------------- */
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileMenuOverlay.classList.toggle('open');
      document.body.style.overflow = mobileMenuOverlay.classList.contains('open') ? 'hidden' : 'auto';
    });
  }

  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (hamburger) hamburger.classList.remove('active');
      mobileMenuOverlay.classList.remove('open');
      document.body.style.overflow = 'auto';
    });
  });

  /* -------------------------------------------------------------
   * 5. CATALOG FILTERS
   * ------------------------------------------------------------- */
  document.querySelectorAll('.filter').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const f = btn.dataset.filter;
      document.querySelectorAll('.card').forEach(c => {
        const show = f === 'all' || c.dataset.cat === f;
        c.classList.toggle('hide', !show);
      });
    });
  });

  /* -------------------------------------------------------------
   * 6. FLOATING CARDS PARALLAX LOOP
   * ------------------------------------------------------------- */
  let mx = 0, my = 0, cx = 0, cy = 0;
  window.addEventListener('mousemove', e => {
    mx = (e.clientX / window.innerWidth - .5);
    my = (e.clientY / window.innerHeight - .5);
  });

  function animateLoop() {
    cx += (mx - cx) * .06; cy += (my - cy) * .06;
    cards.forEach(c => {
      const d = parseFloat(c.dataset.depth) || 30;
      c.style.transform = `translate(${cx * d}px, ${cy * d}px)`;
    });
    requestAnimationFrame(animateLoop);
  }
  animateLoop();

  /* -------------------------------------------------------------
   * 6b. GLOBAL CURSOR TRAIL (LEAVES & DROPLETS)
   * ------------------------------------------------------------- */
  if (globalTrailContainer) {
    const globalIcons = [
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="#4caf50"><path d="M17 8C8 10 9 21 9 21s-6-7-2-12c3.5-4.4 7-6 10-1z"/></svg>', // Green Leaf
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="#5bb8d4"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>',   // Water Droplet
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="#5fc86b"><path d="M21 3s-9 1-13 5c-4 4-5 9-5 9s7 1 11-3c4-4 7-11 7-11z"/></svg>', // Leaf 2
      '<svg viewBox="0 0 24 24" width="14" height="14" fill="#5bb8d4"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>'    // Small Droplet
    ];
    
    let lastGlobalX = 0, lastGlobalY = 0, gIndex = 0;
    
    window.addEventListener('mousemove', e => {
      const x = e.clientX, y = e.clientY;
      
      // Throttle global trail spawn by distance
      if (Math.hypot(x - lastGlobalX, y - lastGlobalY) < 35) return;
      
      lastGlobalX = x; lastGlobalY = y;
      
      const particle = document.createElement('div');
      particle.className = 'global-trail-particle';
      particle.innerHTML = globalIcons[gIndex % globalIcons.length];
      gIndex++;
      
      particle.style.left = x + 'px';
      particle.style.top = y + 'px';
      
      const svg = particle.querySelector('svg');
      const randomScale = 0.6 + Math.random() * 0.7;
      const randomRotate = Math.floor(Math.random() * 360);
      svg.style.transform = `scale(${randomScale}) rotate(${randomRotate}deg)`;
      
      globalTrailContainer.appendChild(particle);
      
      requestAnimationFrame(() => {
        particle.style.opacity = '0.9';
        particle.style.transform = `translate(-50%,-50%) scale(1)`;
      });
      
      setTimeout(() => {
        particle.style.opacity = '0';
        particle.style.transform = 'translate(-50%,-50%) scale(.4) translateY(20px)';
      }, 450);
      
      setTimeout(() => particle.remove(), 1300);
    });
  }

  /* -------------------------------------------------------------
   * 7. CURSOR IMAGE-TRAIL EFFECT (LOCAL VEGETABLE IMAGE CARDS)
   * ------------------------------------------------------------- */
  if (trail) {
    const trailImages = [
      'butterhead.png', 'romaine.png', 'oakleaf.png', 'basil.png', 'pea_shoots.png', 'salad_mix.png'
    ];
    let trailLastX = 0, trailLastY = 0, tIndex = 0;

    trail.addEventListener('mousemove', e => {
      const r = trail.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      
      // Throttle trail spawn by mouse movement distance
      if (Math.hypot(x - trailLastX, y - trailLastY) < 34) return;
      
      trailLastX = x; trailLastY = y;
      
      const img = document.createElement('img');
      img.className = 'trail-img';
      img.src = `/images/${trailImages[tIndex % trailImages.length]}`;
      tIndex++;
      
      img.style.left = x + 'px'; img.style.top = y + 'px';
      trail.appendChild(img);
      
      requestAnimationFrame(() => {
        img.style.opacity = '1';
        img.style.transform = `translate(-50%,-50%) scale(1)`;
      });
      
      setTimeout(() => { 
        img.style.opacity = '0'; 
        img.style.transform = 'translate(-50%,-50%) scale(.4)'; 
      }, 500);
      
      setTimeout(() => img.remove(), 1300);
    });
  }

  /* -------------------------------------------------------------
   * 8. SCROLL REVEALS (INTERSECTION OBSERVER)
   * ------------------------------------------------------------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => { 
      if (en.isIntersecting) { 
        en.target.classList.add('in'); 
        io.unobserve(en.target); 
      } 
    });
  }, { threshold: .15 });

  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  /* -------------------------------------------------------------
   * 9. HEADER SHRINK & FOOTER WORDMARK MORPH
   * ------------------------------------------------------------- */
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    
    // Header background opacity update
    if (headerNav) {
      headerNav.style.background = y > 40 ? 'rgba(255,255,255,.8)' : 'rgba(255,255,255,.55)';
    }
    
    // Morph footer wordmark based on how far it is into view
    if (fWord) {
      const rect = fWord.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.top < vh) {
        const prog = Math.min(1, Math.max(0, (vh - rect.top) / (vh * .8)));
        fWord.style.letterSpacing = (-2 + prog * 10) + 'px';
        fWord.style.transform = `translateY(${(1 - prog) * 30}px)`;
        fWord.style.opacity = .3 + prog * .6;
      }
    }
  }, { passive: true });

  /* -------------------------------------------------------------
   * 10. PRODUCT DETAILED MODAL CONTROLS
   * ------------------------------------------------------------- */
  if (grid) {
    grid.addEventListener('click', (e) => {
      const card = e.target.closest('.card');
      if (!card) return;
      
      const itemId = card.getAttribute('data-id');
      const list = produce[currentLang];
      const item = list.find(p => p.id === itemId);
      
      if (item) {
        // Populate modal data
        document.getElementById('modalImg').src = `/images/${item.img}`;
        document.getElementById('modalImg').alt = item.name;
        
        let categoryName = item.cat;
        if (item.cat === 'lettuce') categoryName = currentLang === 'en' ? 'Lettuce' : 'ผักสลัด';
        else if (item.cat === 'herbs') categoryName = currentLang === 'en' ? 'Herbs' : 'สมุนไพร';
        else if (item.cat === 'microgreens') categoryName = currentLang === 'en' ? 'Microgreens' : 'ไมโครกรีน';
        else if (item.cat === 'salad-mix') categoryName = currentLang === 'en' ? 'Salad Mix' : 'ผักสลัดมิกซ์';
        
        document.getElementById('modalCat').textContent = categoryName;
        document.getElementById('modalName').textContent = item.name;
        document.getElementById('modalDesc').textContent = item.desc;
        document.getElementById('modalCycle').textContent = item.cycle;
        document.getElementById('modalPh').textContent = item.ph;
        document.getElementById('modalEc').textContent = item.ec;
        document.getElementById('modalTemp').textContent = item.temp;
        document.getElementById('modalPair').textContent = item.pair;
        
        // Open modal overlay
        const modal = document.getElementById('produceModal');
        if (modal) {
          modal.classList.add('open');
          document.body.style.overflow = 'hidden';
        }
      }
    });
  }

  // Modal close handlers
  const modal = document.getElementById('produceModal');
  const modalClose = document.querySelector('.modal-close');
  if (modal && modalClose) {
    const closeModal = () => {
      modal.classList.remove('open');
      document.body.style.overflow = 'auto';
    };

    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
    });

    const modalOrderBtn = document.getElementById('modalOrderBtn');
    if (modalOrderBtn) {
      modalOrderBtn.addEventListener('click', closeModal);
    }
  }
});
