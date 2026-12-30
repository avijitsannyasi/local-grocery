/* Starting data for the demo shop: catalogue, areas, trucks, customers.
   store.js copies this into the browser on first run; after that the shop's own edits win.
   Prices below are in rupees; the store keeps whole paise. */
window.SEED = (function () {
  'use strict';

  const categories = [
    { id: 'veg',       name: 'Vegetables',        bn: 'সবজি',             img: 'tomato' },
    { id: 'fruit',     name: 'Fruits',            bn: 'ফল',               img: 'banana' },
    { id: 'staples',   name: 'Rice, Atta & Dal',  bn: 'চাল, আটা ও ডাল',    img: 'masoor' },
    { id: 'oil',       name: 'Oil & Ghee',        bn: 'তেল ও ঘি',          img: 'mustardoil' },
    { id: 'spice',     name: 'Salt & Masala',     bn: 'লবণ ও মশলা',        img: 'turmeric' },
    { id: 'dairy',     name: 'Milk, Eggs & Bread', bn: 'দুধ, ডিম ও পাউরুটি', img: 'eggs' },
    { id: 'snacks',    name: 'Snacks & Tea',      bn: 'জলখাবার ও চা',      img: 'tea' },
    { id: 'household', name: 'Household',         bn: 'ঘরের জিনিস',        img: 'soap' },
  ];

  // id, photo, name, বাংলা, pack, price, MRP, category, on hand, low-stock alert, search words, description
  const rows = [
    [501, 'potato', 'Potato', 'আলু', '1 kg', 30, 30, 'veg', 124, 20, 'alu aloo jyoti', 'Jyoti potatoes for curry, bhaja and mash. Keep in a cool, dark place, away from onions.'],
    [502, 'onion', 'Onion', 'পেঁয়াজ', '1 kg', 40, 45, 'veg', 96, 20, 'peyaj pyaz piyaj', 'Medium red onions with dry skins. Store in an open basket so air can pass.'],
    [503, 'tomato', 'Tomato', 'টমেটো', '500 g', 22, 25, 'veg', 48, 10, 'tamatar', 'Ripe red tomatoes for chutney and curry. Use within 4 to 5 days.'],
    [504, 'brinjal', 'Brinjal', 'বেগুন', '500 g', 28, 30, 'veg', 34, 8, 'begun baingan eggplant', 'Glossy purple brinjal, good for begun bhaja and bharta.'],
    [505, 'cauliflower', 'Cauliflower', 'ফুলকপি', '1 piece', 35, 40, 'veg', 40, 8, 'fulkopi phool gobi', 'Tight white winter cauliflower, about 600 to 800 g each.'],
    [506, 'cabbage', 'Cabbage', 'বাঁধাকপি', '1 piece', 30, 35, 'veg', 36, 8, 'bandhakopi patta gobi', 'Firm green cabbage, about 1 kg each.'],
    [507, 'okra', "Lady's finger", 'ঢেঁড়শ', '250 g', 18, 20, 'veg', 30, 8, 'dherosh bhindi okra', 'Small, tender pods. Wash and dry fully before cutting.'],
    [508, 'chilli', 'Green chilli', 'কাঁচা লঙ্কা', '100 g', 12, 12, 'veg', 42, 10, 'lonka mirchi', 'Hot green chillies. Remove the stalks and refrigerate to keep them longer.'],
    [509, 'ginger', 'Ginger', 'আদা', '100 g', 16, 18, 'veg', 38, 8, 'ada adrak', 'Fresh ginger root for tea and masala.'],
    [510, 'garlic', 'Garlic', 'রসুন', '100 g', 24, 28, 'veg', 44, 8, 'roshun lahsun', 'Whole bulbs with dry skin and full cloves.'],
    [511, 'bittergourd', 'Bitter gourd', 'করলা', '250 g', 20, 22, 'veg', 22, 6, 'korola uchche karela', 'Crisp green bitter gourd for shukto and bhaja.'],
    [512, 'pumpkin', 'Pumpkin', 'কুমড়ো', '1 kg', 28, 30, 'veg', 26, 6, 'kumro kaddu', 'Sweet orange pumpkin, cut to weight.'],
    [513, 'spinach', 'Spinach', 'পালং শাক', '1 bunch', 15, 18, 'veg', 24, 8, 'palong palak saag', 'Morning-cut leaves, about 250 g a bunch. Best used the same day.'],
    [514, 'carrot', 'Carrot', 'গাজর', '500 g', 28, 32, 'veg', 32, 8, 'gajor gajar', 'Sweet winter carrots for salad, pulao and halwa.'],
    [515, 'cucumber', 'Cucumber', 'শসা', '500 g', 22, 25, 'veg', 30, 8, 'shosha kheera', 'Cool, crunchy cucumbers for salad and muri.'],
    [516, 'coriander', 'Coriander leaves', 'ধনেপাতা', '100 g', 10, 12, 'veg', 28, 8, 'dhonepata dhania', 'Fragrant leaves with stems. Wrap in paper to keep fresh.'],
    [517, 'lemon', 'Lemon', 'পাতিলেবু', '4 pcs', 16, 20, 'veg', 50, 10, 'lebu nimbu lime', 'Thin-skinned, juicy lemons.'],

    [801, 'banana', 'Banana', 'কলা', '6 pcs', 36, 40, 'fruit', 45, 10, 'kola kela', 'Ripe singapuri bananas, ready to eat.'],
    [802, 'apple', 'Apple', 'আপেল', '500 g', 95, 110, 'fruit', 28, 6, 'apel seb', 'Crisp red apples, 3 to 4 in a pack.'],
    [803, 'orange', 'Orange', 'কমলালেবু', '6 pcs', 60, 70, 'fruit', 32, 6, 'komola santra', 'Sweet winter oranges with loose, easy-peel skin.'],
    [804, 'papaya', 'Ripe papaya', 'পাকা পেঁপে', '1 kg', 48, 55, 'fruit', 18, 5, 'pepe papita', 'Orange-fleshed papaya, one fruit of about 1 kg.'],
    [805, 'guava', 'Guava', 'পেয়ারা', '500 g', 40, 45, 'fruit', 26, 6, 'peyara amrud baruipur', 'Baruipur guava, crunchy and sweet.'],
    [806, 'coconut', 'Coconut', 'নারকেল', '1 piece', 38, 42, 'fruit', 30, 6, 'narkel nariyal', 'Mature brown coconut for grating, naru and curry.'],
    [807, 'pomegranate', 'Pomegranate', 'বেদানা', '2 pcs', 85, 95, 'fruit', 16, 5, 'bedana anar', 'Deep red seeds, about 400 g for two.'],

    [101, 'atta', 'Wheat atta', 'আটা', '5 kg', 265, 280, 'staples', 88, 10, 'flour gehu gom', 'Whole-wheat flour for soft rutis. Keep the bag closed and dry.'],
    [104, 'maida', 'Maida', 'ময়দা', '1 kg', 48, 52, 'staples', 40, 8, 'moida white flour luchi', 'Fine white flour for luchi, paratha and nimki.'],
    [102, 'miniket', 'Miniket rice', 'মিনিকেট চাল', '5 kg', 320, 340, 'staples', 52, 8, 'chal chawal', 'Everyday fine-grain rice, cleaned and stone-free.'],
    [105, 'gobindobhog', 'Gobindobhog rice', 'গোবিন্দভোগ চাল', '1 kg', 125, 140, 'staples', 24, 5, 'gobindo bhog payesh khichuri', 'Short, fragrant grains for payesh and bhog khichuri.'],
    [106, 'basmati', 'Basmati rice', 'বাসমতী চাল', '1 kg', 135, 155, 'staples', 28, 5, 'basmoti biryani pulao', 'Long-grain rice for pulao and biryani.'],
    [103, 'masoor', 'Masoor dal', 'মসুর ডাল', '1 kg', 110, 120, 'staples', 46, 8, 'musur red lentil', 'Split red lentils that cook in about 15 minutes.'],
    [107, 'moong', 'Moong dal', 'মুগ ডাল', '500 g', 68, 75, 'staples', 34, 8, 'mug yellow lentil', 'Yellow split moong. Dry-roast first for bhaja muger dal.'],
    [108, 'chana', 'Chana dal', 'ছোলার ডাল', '500 g', 52, 58, 'staples', 30, 6, 'cholar dal', 'Split Bengal gram for cholar dal with coconut.'],
    [109, 'chickpeas', 'Kabuli chana', 'কাবলি ছোলা', '500 g', 72, 80, 'staples', 22, 5, 'chole ghugni chickpea', 'Large white chickpeas. Soak overnight before cooking.'],
    [311, 'sugar', 'Sugar', 'চিনি', '1 kg', 46, 48, 'staples', 70, 12, 'chini', 'Clean white sugar for tea and sweets.'],
    [110, 'jaggery', 'Jaggery', 'গুড়', '500 g', 58, 65, 'staples', 26, 6, 'gur nolen akher', 'Solid cane jaggery for pithe, payesh and tea.'],
    [111, 'poha', 'Flattened rice', 'চিঁড়ে', '500 g', 36, 40, 'staples', 32, 6, 'chire poha', 'Medium-thick chire for polao or with curd and banana.'],
    [112, 'muri', 'Puffed rice', 'মুড়ি', '500 g', 42, 45, 'staples', 38, 8, 'muri murmura', 'Crisp, light muri. Close the packet tightly after opening.'],
    [113, 'suji', 'Suji', 'সুজি', '500 g', 32, 35, 'staples', 28, 6, 'sooji semolina rava', 'Fine semolina for halwa and upma.'],

    [214, 'mustardoil', 'Mustard oil', 'সরিষার তেল', '1 L', 185, 195, 'oil', 3, 8, 'sorsher tel sarson', 'Kachi ghani mustard oil with a strong, sharp aroma.'],
    [215, 'sunfloweroil', 'Sunflower oil', 'সূর্যমুখী তেল', '1 L', 155, 165, 'oil', 30, 8, 'refined tel', 'Light refined oil for everyday frying.'],
    [216, 'ghee', 'Cow ghee', 'গাওয়া ঘি', '200 ml', 160, 175, 'oil', 18, 5, 'ghee gawa', 'Grainy, golden ghee for rice, khichuri and sweets.'],

    [310, 'salt', 'Iodised salt', 'লবণ', '1 kg', 28, 28, 'spice', 60, 12, 'nun lobon namak', 'Free-flowing iodised table salt.'],
    [312, 'turmeric', 'Turmeric powder', 'হলুদ গুঁড়ো', '100 g', 32, 35, 'spice', 44, 8, 'holud haldi', 'Bright yellow ground turmeric.'],
    [313, 'chillipowder', 'Red chilli powder', 'লঙ্কা গুঁড়ো', '100 g', 42, 46, 'spice', 40, 8, 'lonka guro mirch', 'Ground dried red chilli. Medium hot, deep colour.'],
    [314, 'cumin', 'Cumin seeds', 'গোটা জিরে', '100 g', 48, 54, 'spice', 36, 8, 'jire jeera', 'Whole cumin for tempering and fresh grinding.'],
    [315, 'panchphoron', 'Panch phoron', 'পাঁচফোড়ন', '100 g', 30, 34, 'spice', 34, 6, 'five spice', 'The Bengali five-seed mix for dal, shukto and chutney.'],
    [316, 'garammasala', 'Whole garam masala', 'গোটা গরম মশলা', '50 g', 55, 62, 'spice', 24, 5, 'cinnamon clove', 'Cinnamon, cardamom and clove, whole.'],
    [317, 'bayleaf', 'Bay leaves', 'তেজপাতা', '25 g', 12, 15, 'spice', 40, 6, 'tejpata tej patta', 'Dried leaves for dal, pulao and payesh.'],
    [318, 'mustardseed', 'Mustard seeds', 'সরিষা', '100 g', 18, 20, 'spice', 32, 6, 'sorshe rai', 'Mustard seeds for shorshe bata and tempering.'],
    [319, 'pepper', 'Black pepper', 'গোলমরিচ', '50 g', 58, 65, 'spice', 22, 5, 'golmorich kali mirch', 'Whole black peppercorns.'],

    [701, 'milk', 'Milk', 'দুধ', '500 ml', 28, 28, 'dairy', 36, 10, 'dudh doodh', 'Pasteurised milk. Keep chilled and use by the date on the pack.', 4],
    [702, 'eggs', 'Eggs', 'ডিম', '6 pcs', 42, 45, 'dairy', 9, 10, 'dim anda', 'Farm eggs packed in a tray so they travel safely.'],
    [703, 'curd', 'Curd', 'টক দই', '400 g', 45, 48, 'dairy', 20, 5, 'doi dahi yogurt', 'Plain set curd. Keep chilled.'],
    [704, 'paneer', 'Paneer', 'পনির', '200 g', 85, 92, 'dairy', 16, 5, 'ponir cottage cheese', 'Soft, fresh paneer for curry. Keep chilled.'],
    [705, 'butter', 'Butter', 'মাখন', '100 g', 58, 60, 'dairy', 18, 5, 'makhon makkhan', 'Salted table butter.'],
    [706, 'bread', 'Bread', 'পাউরুটি', '400 g', 38, 40, 'dairy', 22, 6, 'pauruti loaf', 'Sliced loaf, delivered fresh. Best within 3 days.'],

    [412, 'biscuits', 'Glucose biscuits', 'গ্লুকোজ বিস্কুট', '1 packet', 10, 10, 'snacks', 143, 20, 'biskut', 'The everyday tea-time biscuit.'],
    [413, 'tea', 'Tea leaves', 'চা পাতা', '250 g', 120, 130, 'snacks', 7, 8, 'cha chai patti', 'Strong CTC tea for milk tea.'],
    [414, 'coffee', 'Instant coffee', 'কফি', '50 g', 165, 180, 'snacks', 16, 4, 'kofi', 'Instant coffee powder in a small jar.'],
    [415, 'chanachur', 'Chanachur', 'চানাচুর', '200 g', 45, 50, 'snacks', 48, 8, 'namkeen bhujia mix', 'Spicy, crunchy mix. Good with muri.'],
    [416, 'noodles', 'Instant noodles', 'নুডলস', '4 pack', 56, 60, 'snacks', 40, 8, 'chowmein', 'Four quick-cook noodle cakes with masala sachets.'],
    [417, 'chips', 'Potato chips', 'আলুর চিপস', '80 g', 30, 30, 'snacks', 52, 10, 'alu chips', 'Thin, salted potato chips.'],
    [418, 'peanuts', 'Roasted peanuts', 'বাদাম ভাজা', '200 g', 42, 48, 'snacks', 34, 6, 'badam moongphali', 'Dry-roasted peanuts, lightly salted.'],
    [419, 'cashew', 'Cashew nuts', 'কাজু বাদাম', '100 g', 110, 125, 'snacks', 18, 4, 'kaju', 'Whole cashews for payesh and pulao.'],
    [420, 'raisins', 'Raisins', 'কিশমিশ', '100 g', 48, 55, 'snacks', 24, 5, 'kishmish', 'Soft, seedless raisins.'],
    [421, 'honey', 'Honey', 'মধু', '250 g', 140, 160, 'snacks', 14, 4, 'modhu shahad', 'Pure honey in a glass jar.'],

    [601, 'soap', 'Bathing soap', 'সাবান', '100 g', 38, 40, 'household', 54, 10, 'saban', 'Mild soap bar for daily use.'],
    [602, 'detergent', 'Washing powder', 'কাপড় কাচা পাউডার', '1 kg', 95, 105, 'household', 28, 6, 'surf detergent', 'Low-foam powder for bucket or machine wash.'],
    [603, 'dishwash', 'Dishwash liquid', 'বাসন ধোয়ার লিকুইড', '250 ml', 52, 58, 'household', 26, 6, 'bason dish', 'Cuts grease. A few drops are enough.'],
    [604, 'toothpaste', 'Toothpaste', 'টুথপেস্ট', '100 g', 55, 60, 'household', 32, 6, 'dant majon', 'Fluoride toothpaste for the family.'],
    [605, 'incense', 'Incense sticks', 'ধূপকাঠি', '1 packet', 25, 28, 'household', 46, 8, 'dhup agarbatti puja', 'Sandal-scented sticks for puja.'],
    [606, 'matches', 'Matchbox', 'দেশলাই', '10 boxes', 20, 20, 'household', 40, 8, 'deshlai machis', 'A bundle of ten boxes.'],
    [607, 'broom', 'Broom', 'ঝাঁটা', '1 piece', 75, 85, 'household', 14, 4, 'jhata jhadu', 'Soft grass broom for floors.'],
    [608, 'candle', 'Candles', 'মোমবাতি', '6 pcs', 30, 35, 'household', 30, 6, 'mombati', 'White candles for load-shedding evenings.'],
  ];

  const products = rows.map((r) => ({
    id: r[0], img: r[1], name: r[2], bn: r[3], unit: r[4], price: r[5] * 100, mrp: r[6] * 100, cat: r[7],
    on: r[8], low: r[9], kw: r[10], desc: r[11], max: r[12] || null, active: true, archived: false,
  }));

  const areas = [
    { id: 4, name: 'Deganga',    bn: 'দেগঙ্গা',     pin: '743423', fee: null, eta: 20, active: true },
    { id: 5, name: 'Chakla',     bn: 'চাকলা',      pin: '743424', fee: 3000, eta: 35, active: true },
    { id: 6, name: 'Berachampa', bn: 'বেড়াচাঁপা',   pin: '743424', fee: null, eta: 25, active: true },
    { id: 7, name: 'Hadipur',    bn: 'হাদিপুর',     pin: '743423', fee: null, eta: 25, active: true },
    { id: 8, name: 'Kalsur',     bn: 'কলসুর',      pin: '743427', fee: 3000, eta: 40, active: true },
    { id: 9, name: 'Barasat',    bn: 'বারাসাত',     pin: '700124', fee: null, eta: 60, active: false },
  ];

  const trucks = [
    { id: 1, no: 'WB 26 AB 1234', driver: 'Sukumar',  phone: '9830000000', note: 'Tata Ace, about 40 orders',        archived: false },
    { id: 2, no: 'WB 26 C 5678',  driver: 'Habib',    phone: '9830022222', note: 'Mahindra pickup, about 30 orders', archived: false },
    { id: 3, no: 'WB 26 E 9012',  driver: 'Biswajit', phone: '9830033333', note: 'Toto, about 12 orders',            archived: false },
  ];

  // name, phone, area id, house and landmark
  const customers = [
    ['Rina Das', '9876543210', 4, 'Blue gate, behind Shiv mandir'],
    ['Abdul Karim', '9800011223', 5, 'Chakla dham road, near the pond'],
    ['Mithu Sarkar', '9733045678', 4, 'Station para, yellow house'],
    ['Nur Islam', '9007098765', 5, 'House no. 12, Chakla dham road'],
    ['Sima Mondal', '9433012121', 7, 'Beside primary school'],
    ['Tapas Pal', '9874100000', 8, 'Kalsur more, beside the tube well'],
    ['Rehana Bibi', '9800044556', 4, 'Next to ration shop, Deganga bazar'],
    ['Gopal Ghosh', '9830077881', 6, 'Opposite Berachampa high school'],
    ['Sabina Khatun', '9732155667', 7, 'Behind the masjid'],
    ['Bapi Das', '9002233445', 4, 'Red house, school para'],
  ];

  const settings = {
    accepting: true, name: 'Rural Grocery', place: 'Deganga', phone: '9830011111', owner: 'Arnab Bose',
    open: '06:00', close: '23:00', closedDays: [], threshold: 10000, fee: 2000, maxQty: 10,
    alertPhones: '9830011111', alertEmails: 'owner@example.com', sound: true,
  };

  return { categories, products, areas, trucks, customers, settings };
})();
