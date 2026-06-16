import { StateData, QuizQuestion } from '../types';

export const INDIA_OVERVIEW = {
  constitutionalName: "Republic of India (Bharat Ganarajya)",
  capital: "New Delhi",
  independenceDay: "15th August 1947",
  republicDay: "26th January 1950",
  nationalAnthem: "Jana Gana Mana",
  nationalSong: "Vande Mataram",
  nationalAnimal: "Royal Bengal Tiger",
  nationalBird: "Indian Peacock",
  nationalFlower: "Lotus",
  nationalTree: "Banyan Tree",
  nationalFruit: "Mango",
  nationalRiver: "Ganga",
  motto: "Satyameva Jayate (Truth Alone Triumphs)",
  populationEstimate: "1.4 Billion+",
  areaTotal: "3,287,263 sq km (7th largest globally)",
  languagesSpoken: "Hindi & English (Official), with 22 Scheduled Languages",
  flagColors: {
    saffron: "Stands for strength and courage of the country",
    white: "Indicates peace and truth with Dharma Chakra",
    green: "Shows the fertility, growth and auspiciousness of the land",
    ashokChakra: "Wheel of the law with 24 spokes in navy blue, symbolizing dynamic constant movement"
  },
  generalDescription: "India is a land of vibrant diversity, where ancient heritage meets rapid modern progress. Stretching from the snow-capped Himalayan peaks in the north to the tropical coasts of the south, and from the golden sands of the Thar Desert to the lush tea estates of the northeast, India's geographical variety is mirrored in its rich tapestry of cultures, languages, religions, and traditions."
};

export const STATES_AND_UTS_DATA: StateData[] = [
  // --- STATES ---
  {
    id: "andhra-pradesh",
    name: "Andhra Pradesh",
    capital: "Amaravati",
    type: "State",
    zone: "Southern",
    population: "49.5 Million",
    languages: ["Telugu"],
    area: "162,975 sq km",
    established: "1953 (First linguistic state)",
    description: "Known as the 'Rice Bowl of India', Andhra Pradesh is rich in classical heritage, dynamic coastal cities, and is globally famous for the Tirupati temple and Kuchipudi classical dance.",
    highlights: ["Largest producer of chili, tobacco, and turmeric in India", "Home to the sacred Sri Venkateswara Temple on Tirumala hills", "Steeeped in history from Satavahana and Vijayanagara empires"],
    spots: ["Tirupati Temple", "Araku Valley", "Borra Caves", "Amaravati Stupa", "Vishakhapatnam Beaches"],
    dishes: ["Hyderabadi Biryani (shared origin)", "Pesarattu", "Gongura Pachadi", "Pootharekulu"],
    festivals: ["Ugadi (Telugu New Year)", "Sankranti", "Tirumala Brahmotsavam"]
  },
  {
    id: "arunachal-pradesh",
    name: "Arunachal Pradesh",
    capital: "Itanagar",
    type: "State",
    zone: "North-Eastern",
    population: "1.38 Million",
    languages: ["English", "Nyishi", "Adi", "Apatani", "Monpa"],
    area: "83,743 sq km",
    established: "1987",
    description: "The 'Land of the Dawn-Lit Mountains', Arunachal Pradesh is India's easternmost frontier, boasting untouched Himalayan beauty, diverse indigenous tribes, and pristine monasteries.",
    highlights: ["India's largest monastery inside Tawang", "Incredibly rich biodiversity with over 500 species of orchids", "Home to indigenous festivals of many different local tribal clans"],
    spots: ["Tawang Monastery", "Ziro Valley", "Namdapha National Park", "Sela Pass", "Roing"],
    dishes: ["Thukpa", "Momos", "Apong (Rice Beer)", "Pika Pila"],
    festivals: ["Losar", "Solung", "Nyokum", "Ziro Music Festival"]
  },
  {
    id: "assam",
    name: "Assam",
    capital: "Dispur",
    type: "State",
    zone: "North-Eastern",
    population: "31.2 Million",
    languages: ["Assamese", "Bodo", "Bengali"],
    area: "78,438 sq km",
    established: "1950",
    description: "Famous for its premium brand of Assam tea and fine golden Muga silk, Assam lies nestled in the valley of the majestic Brahmaputra River.",
    highlights: ["The last refuge of the endangered one-horned Indian Rhinoceros", "Producer of world-famous rich, malty Assam Tea", "Brahmaputra River - one of the widest rivers in Asia"],
    spots: ["Kaziranga National Park", "Kamakhya Temple", "Majuli Island (World's largest river island)", "Sivasagar", "Manas National Park"],
    dishes: ["Masor Tenga (Sour fish curry)", "Khar", "Pitha", "Duck Meat Curry"],
    festivals: ["Bihu (Rongali, Bhogali, Kongali)", "Ambubachi Mela", "Baishagu"]
  },
  {
    id: "bihar",
    name: "Bihar",
    capital: "Patna",
    type: "State",
    zone: "Eastern",
    population: "104 Million",
    languages: ["Hindi", "Maithili", "Bhojpuri", "Magahi"],
    area: "94,163 sq km",
    established: "1912 (became State in 1950)",
    description: "The cradle of ancient civilizations, Bihar is the sacred land where Lord Buddha attained Enlightenment and where the world's oldest residential university, Nalanda, flourished.",
    highlights: ["Birthplace of Buddhism and Jainism", "Origin of beautiful Madhubani (Mithila) paintings", "Historic home of Emperor Ashoka and the Maurya Empire"],
    spots: ["Mahabodhi Temple (Bodhgaya)", "Nalanda University Ruins", "Sher Shah Suri Tomb", "Rajgir", "Vaishali"],
    dishes: ["Litti Chokha", "Sattu Paratha", "Thekua", "Kadhi Badi"],
    festivals: ["Chhath Puja (worship of the Sun God)", "Sama Chakeva", "Shravani Mela"]
  },
  {
    id: "chhattisgarh",
    name: "Chhattisgarh",
    capital: "Raipur",
    type: "State",
    zone: "Central",
    population: "25.5 Million",
    languages: ["Chhattisgarhi", "Hindi"],
    area: "135,192 sq km",
    established: "2000 (Carved from MP)",
    description: "Chhattisgarh is an enchanting state dominated by dense forests, sparkling waterfalls, classical tribal heritage, and ancient temples.",
    highlights: ["Home to Chitrakote Falls, known as the 'Niagara of India'", "Crucial mineral heartland of India producing iron ore, coal, and steel", "Distinctive Bastar tribal art, terracotta, and bell metal crafts"],
    spots: ["Chitrakote Waterfalls", "Bastar Palace", "Kanger Valley National Park", "Sirpur Temples", "Mainpat"],
    dishes: ["Chila", "Muthia", "Fara", "Bore Baasi"],
    festivals: ["Bastar Dussehra (75-day long festival)", "Hareli", "Bhoramdeo Mahotsav"]
  },
  {
    id: "goa",
    name: "Goa",
    capital: "Panaji",
    type: "State",
    zone: "Western",
    population: "1.45 Million",
    languages: ["Konkani"],
    area: "3,702 sq km",
    established: "1987 (Annexed in 1961)",
    description: "India's pocket-sized paradise, Goa is famous for its sun-kissed beaches, active nightlife, World Heritage architecture, and delightful Portuguese-infused culture.",
    highlights: ["India's smallest state by area but highest GDP per capita", "Distinct blend of Portuguese and Konkani traditions", "Historic Latin Quarter of Fontainhas and majestic Baroque churches"],
    spots: ["Calangute Beach", "Basilica of Bom Jesus", "Dudhsagar Falls", "Fort Aguada", "Anjuna Flea Market"],
    dishes: ["Goan Fish Curry", "Pork Vindaloo", "Bebinca (multi-layered dessert)", "Feni"],
    festivals: ["Goa Carnival", "Shigmo", "Feast of St. Francis Xavier"]
  },
  {
    id: "gujarat",
    name: "Gujarat",
    capital: "Gandhinagar",
    type: "State",
    zone: "Western",
    population: "60.4 Million",
    languages: ["Gujarati"],
    area: "196,024 sq km",
    established: "1960",
    description: "The homeland of Mahatma Gandhi, Gujarat represents mercantile success, vibrant Garba dances, stunning salt deserts of Rann of Kutch, and centuries of maritime history.",
    highlights: ["The only natural wild home of the Asiatic Lion (Gir National Park)", "The iconic white salt desert: the Great Rann of Kutch", "Home to the world's tallest statue - Statue of Unity (182m)"],
    spots: ["Statue of Unity", "Gir National Park", "Sabarmati Ashram", "Rann of Kutch", "Sun Temple (Modhera)"],
    dishes: ["Dhokla", "Thepla", "Khandvi", "Undhiyu", "Gujarati Thali"],
    festivals: ["Navratri (Garba)", "Uttarayan (International Kite Festival)", "Rann Utsav"]
  },
  {
    id: "haryana",
    name: "Haryana",
    capital: "Chandigarh",
    type: "State",
    zone: "Northern",
    population: "25.3 Million",
    languages: ["Haryanvi", "Hindi"],
    area: "44,212 sq km",
    established: "1966",
    description: "A fast-developing industrial and agricultural powerhouse, Haryana is steeped in legends, housing the ancient battlefield of Kurukshetra mentioned in the Mahabharata.",
    highlights: ["One of the primary grain baskets of India", "Surrounding the national capital on three sides, with high-tech Gurgaon (Gurugram)", "Birthplace of stellar Indian Olympic wrestlers and sports champions"],
    spots: ["Kurukshetra", "Sultanpur Bird Sanctuary", "Surajkund Lake", "Pinjore Gardens", "Badkhal Lake"],
    dishes: ["Kachri ki Sabzi", "Bajra Khichri", "Bathua Raita", "Singri ki Sabzi"],
    festivals: ["Teej", "Guga Navami", "Surajkund International Crafts Mela"]
  },
  {
    id: "himachal-pradesh",
    name: "Himachal Pradesh",
    capital: "Shimla",
    type: "State",
    zone: "Northern",
    population: "6.86 Million",
    languages: ["Pahari", "Hindi"],
    area: "55,673 sq km",
    established: "1971",
    description: "The 'Abode of Snow', Himachal Pradesh is a paradise for adventure seekers and nature lovers, boasting alpine rivers, pine forests, and high-energy ski corridors.",
    highlights: ["Home to the Tibetan spiritual leader Dalai Lama (in Dharamshala)", "Stunning apple orchards and scenic toy trains", "Spectacular mountain passes like Rohtang & Spiti"],
    spots: ["Manali", "Shimla Mall Road", "Dharamshala & Mcleodganj", "Spiti Valley", "Chamba & Dalhousie"],
    dishes: ["Dham", "Siddu", "Madra", "Trout Fish Curry"],
    festivals: ["Kullu Dussehra", "Minjar Fair", "Lavi Fair"]
  },
  {
    id: "jharkhand",
    name: "Jharkhand",
    capital: "Ranchi",
    type: "State",
    zone: "Eastern",
    population: "32.9 Million",
    languages: ["Hindi", "Santhali", "Khortha", "Kurukh"],
    area: "79,716 sq km",
    established: "2000 (Carved from Bihar)",
    description: "The 'Land of Forests', Jharkhand is famous for its mineral richness, spiritual shrines of Deoghar, and the deep traditional culture of its major tribal communities.",
    highlights: ["Holds over 40% of India's mineral reserves (coal, iron, copper)", "Home to the sacred Baidyanath Dham Jyotirlinga", "Lush waterfalls surrounding the capital city Ranchi"],
    spots: ["Baidyanath Temple (Deoghar)", "Hundru Falls", "Dassam Falls", "Betla National Park", "Netarhat"],
    dishes: ["Dhuska", "Litti", "Arsa Roti", "Chilka Roti"],
    festivals: ["Sarhul", "Karam Puja", "Tusu Festival"]
  },
  {
    id: "karnataka",
    name: "Karnataka",
    capital: "Bengaluru",
    type: "State",
    zone: "Southern",
    population: "61.1 Million",
    languages: ["Kannada"],
    area: "191,791 sq km",
    established: "1956",
    description: "Karnataka beautifully bridges history and the future, pairing the ancient ruins of the Vijayanagara Empire at Hampi with Bengaluru, the high-tech 'Silicon Valley of India'.",
    highlights: ["The Silicon Valley of India (Bengaluru) leading the tech economy", "Unbelievable UNESCO-listed stone ruins of Hampi", "Stunning coffee plantations in the misty hills of Coorg"],
    spots: ["Hampi Ruins", "Mysore Palace", "Coorg Hills", "Gokarna Beaches", "Gol Gumbaz (Vijayapura)"],
    dishes: ["Bisi Bele Bath", "Mysore Masala Dosa", "Ragi Mudde", "Mysore Pak (sweet)"],
    festivals: ["Mysore Dasara", "Ugadi", "Kambala (Buffalo Race)"]
  },
  {
    id: "kerala",
    name: "Kerala",
    capital: "Thiruvananthapuram",
    type: "State",
    zone: "Southern",
    population: "33.4 Million",
    languages: ["Malayalam"],
    area: "38,863 sq km",
    established: "1956",
    description: "Coined as 'God's Own Country', Kerala is a tropical paradise globally admired for its tranquil coconut-lined backwaters, Ayurvedic wellness retreats, and high human development indices.",
    highlights: ["Highest literacy rate and highest life expectancy in India", "Traditional Kettuvallam (Houseboat) cruises in Alleppey backwaters", "Centuries of maritime spice trade with ancient empires"],
    spots: ["Munnar Tea Hills", "Alleppey Backwaters", "Varkala Beach", "Thekkady (Periyar Forest)", "Kochi Fort"],
    dishes: ["Kerala Sadya (served on banana leaf)", "Appam with Stew", "Karimeen Pollichathu", "Banana Chips"],
    festivals: ["Onam (marked by Snake Boat Races)", "Vishu", "Thrissur Pooram"]
  },
  {
    id: "madhya-pradesh",
    name: "Madhya Pradesh",
    capital: "Bhopal",
    type: "State",
    zone: "Central",
    population: "72.6 Million",
    languages: ["Hindi"],
    area: "308,252 sq km",
    established: "1956",
    description: "The 'Heart of India' is famous for its vibrant national tiger reserves, the majestic marble cliffs of Jabalpur, and the exquisite medieval erotic temples of Khajuraho.",
    highlights: ["Largest forest cover in India, teeming with tigers", "Stunning erotic and spiritual temple carvings of Khajuraho", "Ancient Buddhist Sanchi Stupa dating to Ashoka"],
    spots: ["Khajuraho Temples", "Sanchi Stupa", "Kanha & Bandhavgarh Tiger Reserves", "Bhimbetka Caves (prehistoric rock art)", "Ujjain (Mahakaleshwar)"],
    dishes: ["Poha Jalebi", "Bhutte Ka Kees", "Dal Bafla", "Mawa Bati"],
    festivals: ["Khajuraho Dance Festival", "Lokrang", "Bhagoria Festival"]
  },
  {
    id: "maharashtra",
    name: "Maharashtra",
    capital: "Mumbai",
    type: "State",
    zone: "Western",
    population: "112.4 Million",
    languages: ["Marathi"],
    area: "307,713 sq km",
    established: "1960",
    description: "India's commercial and entertainment core, Maharashtra features coastal Mumbai, stunning ancient cave carvings at Ajanta & Ellora, and the formidable hill forts of Chhatrapati Shivaji Maharaj.",
    highlights: ["Mumbai - the economic capital of India and home of Bollywood", "The breathtaking UNESCO rock-cut caves of Ajanta and Ellora", "Majestic hill forts built during Shiva's Deccan reign"],
    spots: ["Gateway of India & Marine Drive (Mumbai)", "Ajanta & Ellora Caves", "Lonavala & Khandala Hills", "Mahabaleshwar", "Shirdi Saibaba Temple"],
    dishes: ["Vada Pav (Mumbai street burger)", "Pav Bhaji", "Puran Poli", "Misal Pav", "Shrikhand"],
    festivals: ["Ganesh Chaturthi (magnificent state celebrations)", "Gudi Padwa", "Shivaji Jayanti"]
  },
  {
    id: "manipur",
    name: "Manipur",
    capital: "Imphal",
    type: "State",
    zone: "North-Eastern",
    population: "2.85 Million",
    languages: ["Manipuri (Meitei)"],
    area: "22,327 sq km",
    established: "1972",
    description: "The 'Jewelled Land', Manipur is known for the Loktak Lake, its captivating classical dance, and as the historic place where polo was introduced to the modern world.",
    highlights: ["Host to Loktak Lake, featuring floating islands (Phumdis)", "Keibul Lamjao - the only floating national park in the world", "Original historical cradle of modern polo"],
    spots: ["Loktak Lake", "Keibul Lamjao National Park", "Kangla Fort", "Imphal War Cemetery", "Ukhrul Hills"],
    dishes: ["Kangshoi (vegetable stew)", "Eromba", "Singju (salad)", "Chahao Kheer (black rice pudding)"],
    festivals: ["Yaoshang (Holi of Manipur)", "Sangai Festival", "Lai Haraoba"]
  },
  {
    id: "meghalaya",
    name: "Meghalaya",
    capital: "Shillong",
    type: "State",
    zone: "North-Eastern",
    population: "2.96 Million",
    languages: ["Khasi", "Garo", "English"],
    area: "22,429 sq km",
    established: "1972",
    description: "The 'Abode of Clouds', Meghalaya boasts some of the wettest spots on earth, lush pine plateaus, and unique biological wonders like Living Root Bridges.",
    highlights: ["Mawsynram and Cherrapunji are the dampest inhabited spots on earth", "Incredible Living Root Bridges grown from Ficus trees by Khasi tribe", "Shillong - dubbed the 'Scotland of the East' for its pine hills"],
    spots: ["Double Decker Living Root Bridge (Cherrapunji)", "Nohkalikai Falls", "Umiam Lake", "Mawlynnong (Cleanest Village in Asia)", "Shillong Peak"],
    dishes: ["Jadoh (Red rice with meat)", "Doh-Khlieh", "Nakham Bitchi (Dry fish soup)"],
    festivals: ["Shad Suk Mynsiem", "Nongkrem Dance", "Wangala Festival"]
  },
  {
    id: "mizoram",
    name: "Mizoram",
    capital: "Aizawl",
    type: "State",
    zone: "North-Eastern",
    population: "1.09 Million",
    languages: ["Mizo", "English"],
    area: "21,081 sq km",
    established: "1987",
    description: "A serene state of steep hills, green bamboo forests, and mist-bound towns, Mizoram is highly literate and celebrates rich tribal bamboo dances.",
    highlights: ["Stunningly high literacy rate of over 91%", "The iconic Cheraw Dance, performed using rhythmic bamboo poles", "Hilly capital Aizawl, perched on razor-edge ridges"],
    spots: ["Aizawl Peak", "Vantawng Falls", "Phawngpui Blue Mountain", "Reiek Heritage Village", "Tam Dil Lake"],
    dishes: ["Bai (seasonal vegetable stew)", "Vawksa Rep (smoked pork)", "Sawhchiar"],
    festivals: ["Chapchar Kut (bamboo harvesting festival)", "Mim Kut", "Pawl Kut"]
  },
  {
    id: "nagaland",
    name: "Nagaland",
    capital: "Kohima",
    type: "State",
    zone: "North-Eastern",
    population: "1.97 Million",
    languages: ["English", "Nagamiz", "Angami", "Sema", "Ao"],
    area: "16,579 sq km",
    established: "1963",
    description: "Nagaland is a fascinating land of brave warrior tribes, intricate handwoven shawls, pristine hills, and the world-famous cultural melting pot: the Hornbill Festival.",
    highlights: ["Home to 16 major distinct tribes, each with a unique culture", "The Hornbill Festival, bringing all tribal dances together every December", "Historic battleground of WWII in Kohima"],
    spots: ["Kohima War Cemetery", "Khonoma Green Village", "Dzukou Valley", "Dimapur Ruins", "Mokokchung"],
    dishes: ["Smoked Pork with Bamboo Shoots", "Galho", "Zutho (Rice Beer)"],
    festivals: ["Hornbill Festival (Festival of Festivals)", "Sekrenyi", "Moatsu"]
  },
  {
    id: "odisha",
    name: "Odisha",
    capital: "Bhubaneswar",
    type: "State",
    zone: "Eastern",
    population: "41.9 Million",
    languages: ["Odia"],
    area: "155,707 sq km",
    established: "1936 (State in 1950)",
    description: "Steeped in ancient history, Odisha is the land of Kalinga, magnificent Sun Temples, tranquil freshwater lakes, and the classical Odissi dance form.",
    highlights: ["The incredible Konark Sun Temple, designed as a giant stone chariot", "Puri Jagannath Temple, famous for the annual grand Rath Yatra", "Chilika Lake - Asia's largest brackish water lagoon"],
    spots: ["Konark Sun Temple", "Jagannath Temple (Puri)", "Chilika Lake", "Udayagiri & Khandagiri Caves", "Lingaraj Temple"],
    dishes: ["Dalma", "Chhena Poda (baked cheese dessert)", "Rasagola (Odisha claims origin)", "Pakhala Bhata"],
    festivals: ["Rath Yatra (Chariot Festival)", "Konark Dance Festival", "Raja Parba"]
  },
  {
    id: "punjab",
    name: "Punjab",
    capital: "Chandigarh",
    type: "State",
    zone: "Northern",
    population: "27.7 Million",
    languages: ["Punjabi"],
    area: "50,362 sq km",
    established: "1966 (current boundaries)",
    description: "The 'Land of Five Rivers' is the prosperous agricultural heart of India and the spiritual home of Sikhism, famous for high-energy Bhangra and legendary hospitality.",
    highlights: ["The spectacular Golden Temple (Harmandir Sahib) in Amritsar", "Pioneer of the Green Revolution, making India grain-sufficient", "Lively and rhythmic Bhangra and Gidha folk dances"],
    spots: ["Golden Temple (Amritsar)", "Wagah Border (Amritsar-Lahore crossing)", "Jallianwala Bagh", "Sheesh Mahal (Patiala)", "Rock Garden (in Chandigarh)"],
    dishes: ["Sarson ka Saag & Makki ki Roti", "Butter Chicken", "Dal Makhani", "Tandoori Naan", "Amritsari Kulcha"],
    festivals: ["Baisakhi", "Lohri", "Gurpurab", "Hola Mohalla"]
  },
  {
    id: "rajasthan",
    name: "Rajasthan",
    capital: "Jaipur",
    type: "State",
    zone: "Western",
    population: "68.5 Million",
    languages: ["Hindi", "Rajasthani", "Marwari"],
    area: "342,239 sq km",
    established: "1949",
    description: "The 'Land of Kings' is India's largest state, renowned for its magnificent desert forts, glittering palaces, colorful camel fairs, and majestic Rajput history.",
    highlights: ["India's largest state by area comprising the vast Thar Desert", "Majestic hill forts of Mewar and Marwar (UNESCO sites)", "Vibrant color-coded cities: Pink City (Jaipur), Blue City (Jodhpur), Golden City (Jaisalmer)"],
    spots: ["Amber Fort (Jaipur)", "Mehrangarh Fort (Jodhpur)", "Lake Palace & Lake Pichola (Udaipur)", "Jaisalmer Sand Dunes", "Pushkar Camel Fair"],
    dishes: ["Dal Baati Churma", "Laal Maas (Spicy lamb curry)", "Gatte ki Sabzi", "Mawa Kachori", "Ghevar"],
    festivals: ["Pushkar Fair", "Desert Festival (Jaisalmer)", "Teej", "Gangaur"]
  },
  {
    id: "sikkim",
    name: "Sikkim",
    capital: "Gangtok",
    type: "State",
    zone: "North-Eastern",
    population: "0.61 Million",
    languages: ["Nepali", "Sikkimese", "Lepcha", "Limbu", "English"],
    area: "7,096 sq km",
    established: "1975",
    description: "A jewel in the Eastern Himalayas, Sikkim is India's cleanest and first 100% organic state, overlooked by the peak of Mt. Kanchenjunga.",
    highlights: ["First state in the world to become 100% organic-farming-certified", "Features Mt. Kanchenjunga, the 3rd highest peak on earth", "Serene Buddhist monasteries amidst high mountain lakes"],
    spots: ["Nathu La Pass", "Gurudongmar Lake", "Rumtek Monastery", "Tsomgo Lake", "Gangtok Ropeway"],
    dishes: ["Momo", "Thukpa", "Gundruk", "Simi ka Achar"],
    festivals: ["Saga Dawa", "Lhabab Duchen", "Losoong (Sikkimese New Year)"]
  },
  {
    id: "tamil-nadu",
    name: "Tamil Nadu",
    capital: "Chennai",
    type: "State",
    zone: "Southern",
    population: "72.1 Million",
    languages: ["Tamil"],
    area: "130,058 sq km",
    established: "1956",
    description: "Tamil Nadu boasts a continuous ancient Dravidian civilization, giant Dravidian stone temples, a massive automobile industry, and Bharatanatyam classical dance.",
    highlights: ["Home to the Tamil language, one of the oldest classical languages", "Stunning stone temples with towering gateways (Gopurams)", "Marina Beach in Chennai - one of the longest natural urban beaches"],
    spots: ["Meenakshi Temple (Madurai)", "Mahabalipuram Shore Temples", "Brihadisvara Temple (Thanjavur)", "Ooty & Kodaikanal Hill Stations", "Rameswaram Temple"],
    dishes: ["Idli & Sambar", "Masala Dosa", "Filter Coffee", "Chettinad Chicken Chicken Curry", "Pongal"],
    festivals: ["Pongal (temple harvest celebration)", "Puthandu (Tamil New Year)", "Karthigai Deepam"]
  },
  {
    id: "telangana",
    name: "Telangana",
    capital: "Hyderabad",
    type: "State",
    zone: "Southern",
    population: "35.1 Million",
    languages: ["Telugu", "Urdu"],
    area: "112,077 sq km",
    established: "2014 (India's youngest state)",
    description: "Telangana mixes the historical grandeur of the Nizams of Hyderabad with modern pharmaceutical and software IT industries.",
    highlights: ["Home to the Charminar, a monument built in 1591 in Hyderabad", "Globally famous Hyderabad pearls and authentic Hyderabadi Biryani", "World Heritage Kakatiya-era Ramappa Temple"],
    spots: ["Charminar (Hyderabad)", "Golconda Fort", "Ramappa Temple", "Warangal Fort", "Bhadrachalam Temple"],
    dishes: ["Hyderabadi Haleem", "Hyderabadi Dum Biryani", "Sakinalu", "Qubani ka Meetha"],
    festivals: ["Bathukamma (Floral festival)", "Bonalu", "Sammakka Saralamma Jatara"]
  },
  {
    id: "tripura",
    name: "Tripura",
    capital: "Agartala",
    type: "State",
    zone: "North-Eastern",
    population: "3.67 Million",
    languages: ["Bengali", "Kokborok", "English"],
    area: "10,491 sq km",
    established: "1972",
    description: "A tranquil state bordered on three sides by Bangladesh, Tripura features ancient royal palaces and mysterious rock carvings at Unakoti.",
    highlights: ["The spectacular Neermahal, a water palace built inside Melaghar lake", "Unakoti - giant 8th-century bas-relief rock carvings of Shiva", "Centuries of independent rule under the Manikya Dynasty"],
    spots: ["Ujjayanta Palace", "Neermahal Palace", "Unakoti Hills", "Sepahijala Wildlife Sanctuary", "Tripura Sundari Temple"],
    dishes: ["Mui Borok", "Chakhwi", "Mosdeng Serma"],
    festivals: ["Kharchi Puja (worship of 14 deities)", "Garia Puja", "Ker Puja"]
  },
  {
    id: "uttar-pradesh",
    name: "Uttar Pradesh",
    capital: "Lucknow",
    type: "State",
    zone: "Central",
    population: "200 Million",
    languages: ["Hindi", "Urdu"],
    area: "240,928 sq km",
    established: "1950",
    description: "India's most populous state, Uttar Pradesh contains the monumental Taj Mahal, the spiritual heart of Hinduism (Varanasi), and the confluence of the sacred rivers at Prayagraj.",
    highlights: ["Taj Mahal - one of the Seven Wonders of the World in Agra", "Varanasi - one of the oldest continuously inhabited cities on earth", "Kumbh Mela in Prayagraj, the largest human gathering in history"],
    spots: ["Taj Mahal & Agra Fort", "Ganga Ghats (Varanasi)", "Sarnath (where Buddha preached first)", "Lucknow Bara Imambara", "Ayodhya Temples"],
    dishes: ["Tunday Kababi Roll", "Petha (Agra sweet)", "Kachori Sabzi (Lucknow style)", "Awadhi Biryani", "Kulfi Falooda"],
    festivals: ["Dev Deepawali (Varanasi)", "Taj Mahotsav", "Lathmar Holi", "Krishna Janmashtami"]
  },
  {
    id: "uttarakhand",
    name: "Uttarakhand",
    capital: "Dehradun",
    type: "State",
    zone: "Central",
    population: "10.1 Million",
    languages: ["Garhwali", "Kumaoni", "Hindi", "Sanskrit"],
    area: "53,483 sq km",
    established: "2000 (Carved from UP)",
    description: "The 'Land of the Gods' (Devbhumi) is nestled in the towering Himalayas, housing the holy Char Dham yatra shrines and the ancient birthplace of Yoga (Rishikesh).",
    highlights: ["Rishikesh - globally famous as the 'Yoga Capital of the World'", "Valley of Flowers National Park, high-altitude alpine bloom", "Corbett National Park - India's oldest national park"],
    spots: ["Rishikesh & Haridwar Ganga Aarti", "Valley of Flowers", "Nainital Lake", "Jim Corbett National Park", "Mussoorie & Kedarnath Temple"],
    dishes: ["Kafuli", "Aloo ke Gutke", "Chainsoo", "Singori (dessert)"],
    festivals: ["Ganga Dussehra", "Kumbh Mela (Haridwar)", "Harela"]
  },
  {
    id: "west-bengal",
    name: "West Bengal",
    capital: "Kolkata",
    type: "State",
    zone: "Eastern",
    population: "91.3 Million",
    languages: ["Bengali", "English", "Nepali"],
    area: "88,752 sq km",
    established: "1947 (became State in 1950)",
    description: "Renowned as India's cultural capital, West Bengal mixes colonial charm with deep intellectual traditions, premium Darjeeling tea valleys, and the mangrove tigers of Sundarbans.",
    highlights: ["Sundarbans - the largest mangrove forest housing the Royal Bengal Tiger", "Kolkata - historic capital of British Raj with iconic yellow cab lines", "Darjeeling Toy Train, a UNESCO World Heritage railway"],
    spots: ["Victoria Memorial (Kolkata)", "Darjeeling Tea Hills", "Sundarbans National Park", "Howrah Bridge", "Santiniketan (Tagore's University campus)"],
    dishes: ["Kosha Mangsho (Mutton curry)", "Machher Jhol (Fish stew)", "Roshogolla", "Sondesh", "Jhal Muri"],
    festivals: ["Durga Puja (UNESCO Intangible Cultural Heritage)", "Poila Boishakh (Bengali New Year)", "Poush Mela"]
  },

  // --- UNION TERRITORIES ---
  {
    id: "andaman-nicobar",
    name: "Andaman and Nicobar Islands",
    capital: "Port Blair",
    type: "Union Territory",
    zone: "Southern",
    population: "0.38 Million",
    languages: ["Hindi", "English", "Tamil", "Bengali"],
    area: "8,249 sq km",
    established: "1956",
    description: "A stunning archipelago of pristine islands in the Bay of Bengal, known for cellular history and turquoise coral reefs.",
    highlights: ["Radhanagar Beach - rated one of the best beaches in Asia", "Historic Cellular Jail (Kala Pani) used during Indian Independence movement", "Unique protected Sentinelese indigenous tribes"],
    spots: ["Cellular Jail", "Radhanagar Beach (Havelock Island)", "Baratang Limestone Caves", "Ross Island Ruins", "Chidiya Tapu"],
    dishes: ["Seafood Platter", "Coconut Prawn Curry", "Tandoori Fish"],
    festivals: ["Island Tourism Festival", "Subhash Mela"]
  },
  {
    id: "chandigarh",
    name: "Chandigarh",
    capital: "Chandigarh",
    type: "Union Territory",
    zone: "Northern",
    population: "1.05 Million",
    languages: ["Punjabi", "Hindi", "English"],
    area: "114 sq km",
    established: "1966",
    description: "The dream city of modernist architect Le Corbusier, Chandigarh is a perfectly planned urban wonder serving as the joint capital of both Punjab and Haryana.",
    highlights: ["India's premier master-planned grid city layout", "The Rock Garden - built entirely from recycled household waste", "High quality of life index"],
    spots: ["Rock Garden", "Sukhna Lake", "Rose Garden", "Capitol Complex (UNESCO)", "Sector 17 Market"],
    dishes: ["Butter Chicken", "Chole Bhature", "Lassi", "Paneer Tikka"],
    festivals: ["Mango Festival", "Rose Festival", "Baisakhi"]
  },
  {
    id: "dadra-nagar-haveli-daman-diu",
    name: "Dadra & Nagar Haveli and Daman & Diu",
    capital: "Silvassa",
    type: "Union Territory",
    zone: "Western",
    population: "0.58 Million",
    languages: ["Gujarati", "Hindi", "Marathi", "English"],
    area: "603 sq km",
    established: "2020 (Merged)",
    description: "A unique coastal amalgam of old Portuguese architecture, quiet beaches, and tribal forests in western India.",
    highlights: ["Stunning sunset beaches along Daman & Diu", "Silvassa's tribal heritage and lush green forests", "Merged under a single administration in 2020"],
    spots: ["Devka Beach", "St. Jerome Fort", "Silvassa Vasona Lion Safari", "Nagoa Beach", "Bom Jesus Church"],
    dishes: ["Ubadiyu", "Crab Samosa", "Dhal Ni Pori", "Fresh Fish Fry"],
    festivals: ["Nariyal Poornima", "Tarpa Festival", "Christmas"]
  },
  {
    id: "delhi",
    name: "NCT of Delhi",
    capital: "New Delhi",
    type: "Union Territory",
    zone: "Northern",
    population: "16.8 Million",
    languages: ["Hindi", "English", "Punjabi", "Urdu"],
    area: "1,484 sq km",
    established: "1956 (NCT status in 1992)",
    description: "The historical heart of India, Delhi features monumental remnants of several historic dynasties layered alongside bustling modern international diplomatic avenues.",
    highlights: ["Houses the Red Fort, Qutub Minar, and Humayun's Tomb", "The political center of India housing the Parliament and India Gate", "Bustling traditional bazaars of Chandni Chowk alongside modern Metro lines"],
    spots: ["Red Fort", "Qutub Minar", "India Gate", "Lotus Temple", "Humayun's Tomb", "Akshardham Temple"],
    dishes: ["Butter Chicken", "Chole Bhature", "Gol Gappe & Chaat", "Kachori Sabzi", "Daulat Ki Chaat"],
    festivals: ["Lal Qila Independence Day", "Qutub Festival", "Phool Walon Ki Sair"]
  },
  {
    id: "jammu-kashmir",
    name: "Jammu and Kashmir",
    capital: "Srinagar (Summer), Jammu (Winter)",
    type: "Union Territory",
    zone: "Northern",
    population: "12.3 Million",
    languages: ["Dogri", "Kashmiri", "Urdu", "Hindi", "English"],
    area: "42,241 sq km",
    established: "2019 (Re-organized from State)",
    description: "Dubbed 'Heaven on Earth', Jammu and Kashmir delights visitors with snow-covered valleys, calm Shikara houseboat rides, and premium Saffron production.",
    highlights: ["Shikara cruises on the tranquil, mirror-like Dal Lake", "Producers of the highly prized Kashmiri Saffron & Pashmina Shawls", "Holy Vaishno Devi Temple attracting millions of pilgrims"],
    spots: ["Dal Lake (Srinagar)", "Gulmarg Ski Slopes", "Pahalgam Valley", "Shalimar Bagh (Mughal Gardens)", "Vaishno Devi Temple"],
    dishes: ["Rogan Josh", "Gustaba", "Kashmiri Kahwa (Green tea with saffron & almonds)", "Yakhni"],
    festivals: ["Tulip Festival", "Shikara Festival", "Urs", "Lohri"]
  },
  {
    id: "ladakh",
    name: "Ladakh",
    capital: "Leh (Summer), Kargil (Winter)",
    type: "Union Territory",
    zone: "Northern",
    population: "0.27 Million",
    languages: ["Ladakhi", "Tibetan", "English", "Hindi"],
    area: "59,146 sq km",
    established: "2019 (Separated from J&K)",
    description: "The 'Land of High Passes' is a cold desert featuring staggering landscapes of bare brown mountains and stunning deep blue alpine lakes.",
    highlights: ["Hosts Pangong Tso lake, which extends into Tibet", "Incredible Magnetic Hill where cars defy gravity and roll uphill", "Iconic Buddhist monasteries clinging to rugged rocky cliffs"],
    spots: ["Pangong Tso Lake", "Leh Palace", "Nubra Valley (Double Humped Camels)", "Thiksey Monastery", "Khardung La Pass (Highest motorable road)"],
    dishes: ["Thukpa", "Skyu", "Butter Tea (Gur Gur Chai)", "Khambir"],
    festivals: ["Hemis Festival", "Ladakh Festival", "Losar"]
  },
  {
    id: "lakshadweep",
    name: "Lakshadweep",
    capital: "Kavaratti",
    type: "Union Territory",
    zone: "Southern",
    population: "64,400",
    languages: ["Malayalam", "Mahl"],
    area: "32 sq km",
    established: "1956",
    description: "An archipelago of 36 beautiful coral islands in the Arabian Sea, featuring untouched white beaches and vibrant reefs.",
    highlights: ["India's smallest Union Territory", "Vibrant diving reefs housing rich tropical marine fauna", "Traditional coconut and coir industries"],
    spots: ["Kavaratti Island", "Agatti Island", "Bangaram Island", "Minicoy Island (Lighthouse)"],
    dishes: ["Coconut Fish Curry", "Kilanji", "Rayereha (octopus curry)"],
    festivals: ["Eid al-Fitr", "Milad-un-Nabi"]
  },
  {
    id: "puducherry",
    name: "Puducherry",
    capital: "Puducherry",
    type: "Union Territory",
    zone: "Southern",
    population: "1.24 Million",
    languages: ["Tamil", "French", "English"],
    area: "479 sq km",
    established: "1962 (Annexed in 1954)",
    description: "The 'French Riviera of the East', Puducherry is famous for its clean French Quarter, colonial villas, and Auroville - the global experimental city.",
    highlights: ["Beautiful well-preserved French Quarter with cobblestone streets", "Auroville - international self-sustaining spiritual community on the city margins", "Charming coastal beaches along the Bay of Bengal"],
    spots: ["Aurobindo Ashram", "Auroville Matrimandir", "Promenade Beach", "French Quarter (White Town)", "Paradise Beach"],
    dishes: ["Poulet Sans Souci", "Pondicherry Fish Curry", "Creole cuisine cooked with local masalas"],
    festivals: ["Bastille Day", "International Yoga Festival", "Pongal"]
  }
];

export const INDIA_QUIZ: QuizQuestion[] = [
  {
    id: 1,
    question: "Which Indian state is famously known as the 'Land of Kings'?",
    options: ["Punjab", "Maharashtra", "Tamil Nadu", "Rajasthan"],
    answer: "Rajasthan",
    fact: "Rajasthan is India's largest state by area and holds a rich military history of Mewar and Marwar Rajputs, centered in Udaipur, Jaipur, and Jodhpur."
  },
  {
    id: 2,
    question: "Where is the world's largest river island, Majuli, located?",
    options: ["Kerala", "Assam", "West Bengal", "Arunachal Pradesh"],
    answer: "Assam",
    fact: "Majuli is nestled in the Brahmaputra River in Assam and is the cultural center of Assamese Vaishnavism."
  },
  {
    id: 3,
    question: "Which dynamic state became India's first 100% organic farming-certified state?",
    options: ["Kerala", "Sikkim", "Himachal Pradesh", "Goa"],
    answer: "Sikkim",
    fact: "Sikkim banned the use of chemical fertilizers and pesticides completely, turning fully organic to protect its precious Himalayan ecology."
  },
  {
    id: 4,
    question: "What is the capital of Andhra Pradesh, named after the ancient Buddhist kingdom and capital?",
    options: ["Hyderabad", "Amaravati", "Vishakhapatnam", "Tirupati"],
    answer: "Amaravati",
    fact: "Amaravati is rich in history as a classical Buddhist learning site and serves as the newly designated capital of Andhra Pradesh."
  },
  {
    id: 5,
    question: "What represents the 24 spokes in the navy blue Ashok Chakra on the Indian flag?",
    options: ["The 24 states of British India", "The 24 hours of the day, symbolizing dynamic progress", "The 24 languages spoken", "The 24 mountain ranges"],
    answer: "The 24 hours of the day, symbolizing dynamic progress",
    fact: "The Ashok Chakra is the Wheel of Dharma from Emperor Ashoka's lion capital, symbolizing that there is life in movement and death in stagnation."
  },
  {
    id: 6,
    question: "Which Indian state boasts the longest mainland coastline along the Arabian Sea?",
    options: ["Maharashtra", "Gujarat", "Tamil Nadu", "Kerala"],
    answer: "Gujarat",
    fact: "Gujarat features a vast coastline of approximately 1,600 kilometers, dotted with historic ports like Lothal, Mandvi, and India's busiest modern cargo port, Mundra."
  },
  {
    id: 7,
    question: "What is the highest direct military decoration awarded in India for supreme battlefield gallantry?",
    options: ["Ashoka Chakra", "Param Vir Chakra", "Kirti Chakra", "Maha Vir Chakra"],
    answer: "Param Vir Chakra",
    fact: "The Param Vir Chakra (PVC) is equivalent to the Medal of Honor, awarded for most conspicuous bravery. Somnath Sharma was its first recipient."
  },
  {
    id: 8,
    question: "Which Indian space mission successfully made India the first nation to reach Martian orbit on its maiden attempt?",
    options: ["Chandrayaan-1", "Aditya-L1", "Mangalyaan (MOM)", "Gaganyaan"],
    answer: "Mangalyaan (MOM)",
    fact: "The Mars Orbiter Mission (MOM) launched in 2013 made ISRO the fourth space agency globally to reach Mars, and did so on a extraordinarily cost-effective budget."
  },
  {
    id: 9,
    question: "What is the name of India's ancient, classical martial art form originating from Kerala?",
    options: ["Gatka", "Silambam", "Thang-Ta", "Kalaripayattu"],
    answer: "Kalaripayattu",
    fact: "Kalaripayattu is considered one of the oldest surviving martial arts in the world, combining defensive strikes, flexibility, and medicinal oil therapies."
  },
  {
    id: 10,
    question: "India's premier active research station in Antarctica, commissioned in 2012, is named after which word?",
    options: ["Dakshin Gangotri", "Maitri", "Bharati", "Himadri"],
    answer: "Bharati",
    fact: "Bharati is India's third Antarctic research facility, built out of 134 shipping containers to research ice sheet dynamics and oceanology."
  },
  {
    id: 11,
    question: "Which majestic UNESCO temple in Odisha is constructed in the shape of a colossal chariot dedicated to the Sun God?",
    options: ["Jagannath Temple", "Lingaraj Temple", "Konark Sun Temple", "Mukteshwar Temple"],
    answer: "Konark Sun Temple",
    fact: "Built in the 13th century by King Narasimhadeva I, Konark represents a monumental stone chariot with 24 intricately carved wheels drawn by 7 horses."
  },
  {
    id: 12,
    question: "Which river flows through the marble rocks of Bhedaghat near Jabalpur and forms the majestic Dhuandhar Falls?",
    options: ["Ganga", "Narmada", "Godavari", "Tapi"],
    answer: "Narmada",
    fact: "The west-flowing Narmada River carves deep gorges through pure white marble cliffs in Madhya Pradesh, creating a roaring cascade at Bhedaghat."
  },
  {
    id: 13,
    question: "What was the official historic codename of India's first successful peaceful nuclear test at Pokhran in 1974?",
    options: ["Smiling Buddha", "Operation Kalyan", "Operation Shakti", "Desert Storm"],
    answer: "Smiling Buddha",
    fact: "Conducted under the leadership of PM Indira Gandhi on Katraj/Buddha Purnima in 1974, 'Smiling Buddha' established India's atomic scientific prowess."
  },
  {
    id: 14,
    question: "Which Indian state is famously known as the 'Abode of Clouds', boasting the wettest inhabited places on earth?",
    options: ["Mizoram", "Arunachal Pradesh", "Meghalaya", "Assam"],
    answer: "Meghalaya",
    fact: "Meghalaya holds Mawsynram and Cherrapunji, receiving over 11,000 mm of annual rainfall owing to the unique funneling of moisture-laden monsoon winds."
  },
  {
    id: 15,
    question: "In which ancient seats of education did the great Indian scholar Chanakya serve as a teacher of political science?",
    options: ["Nalanda", "Takshashila", "Vikramashila", "Vallabhi"],
    answer: "Takshashila",
    fact: "Takshashila (Taxila) was an ancient world-renowned center of learning where Chanakya composed the Arthashastra, guiding the young Chandragupta Maurya."
  },
  {
    id: 16,
    question: "What is the official Sanskrit motto carved on the emblem of the Supreme Court of India?",
    options: ["Satyameve Jayate", "Yato Dharmastato Jayah", "Dharmo Rakshati Rakshitah", "Ahinsa Parmo Dharma"],
    answer: "Yato Dharmastato Jayah",
    fact: "Translates to 'Where there is Dharma (righteous duty), there is Victory (Jaya).' It is sourced from the ancient Mahabharata epic."
  },
  {
    id: 17,
    question: "Which strategic high-altitude pass connects Sikkim with Tibet, historical gateway of the Silk Road?",
    options: ["Rohtang Pass", "Baniha Pass", "Nathu La", "Zoji La"],
    answer: "Nathu La",
    fact: "Nathu La is situated at 14,140 feet. Closed after the 1962 conflict, it was reopened in 2006 to foster bilateral trade and Kailash Mansarovar pilgrimage access."
  },
  {
    id: 18,
    question: "India's formidable indigenously engineered supersonic BrahMos missile is named after which two rivers?",
    options: ["Brahmaputra and Moskva", "Brahmani and Mississippi", "Beas and Missouri", "Brahmaputra and Mekong"],
    answer: "Brahmaputra and Moskva",
    fact: "The joint-venture project between India's DRDO and Russia's NPO derives its name from India's Brahmaputra River and Russia's Moskva River."
  },
  {
    id: 19,
    question: "Which classical Indian dance form was traditionally performed by temple dancers known as Devadasis in Tamil Nadu?",
    options: ["Kathak", "Bharatanatyam", "Kathakali", "Mohiniyattam"],
    answer: "Bharatanatyam",
    fact: "Bharatanatyam is noted for its fixed upper torso, bent legs (Araimandi), spectacular footwork, and gesture-rich storytelling sign language called Mudras."
  },
  {
    id: 20,
    question: "In which state is India's legendary high-altitude 'Siachen Glacier' (the world's highest battlefield) located?",
    options: ["Himachal Pradesh", "Uttarakhand", "Union Territory of Ladakh", "Arunachal Pradesh"],
    answer: "Union Territory of Ladakh",
    fact: "Secured under Operation Meghdoot in 1984, the 76-km glacier lies in the eastern Karakoram range and is managed under extreme mountain commands."
  }
];

export interface DefenceBranchData {
  id: string;
  name: string;
  sanskritName: string;
  motto: string;
  mottoEnglish: string;
  chiefTitle: string;
  foundationDate: string;
  colorTheme: string;
  textColor: string;
  badgeBg: string;
  bgGradient: string;
  description: string;
  roleAndStrength: string;
  keyAssets: { name: string; type: string; info: string }[];
  strategicWins: { battle: string; year: string; significance: string }[];
}

export const INDIA_DEFENCE_DATA: DefenceBranchData[] = [
  {
    id: "army",
    name: "Indian Army (Bharatiya Sena)",
    sanskritName: "थल सेना",
    motto: "सेवा परमो धर्मः",
    mottoEnglish: "Service Before Self",
    chiefTitle: "Chief of the Army Staff (COAS)",
    foundationDate: "15 January (Army Day)",
    colorTheme: "bg-[#138808]",
    textColor: "text-[#138808]",
    badgeBg: "bg-emerald-50 text-emerald-800 border-emerald-100",
    bgGradient: "from-emerald-900/10 to-emerald-950/20",
    description: "The land-based branch and the largest component of the Indian Armed Forces. Founded from historical roots, it stands as one of the most battle-hardened, high-altitude mountain warfare experts globally, safeguarding crucial border terrains from cold desert peaks to dense forests.",
    roleAndStrength: "Active personnel exceeds 1.2 Million with 900,000+ reserves. Renowned for mountain warfare, disaster relief expertise, and one of the largest UN peacekeeping troop contributors worldwide.",
    keyAssets: [
      { name: "Arjun MK-1A", type: "Main Battle Tank", info: "Indigenously developed 3rd-generation tank with superior firepower, thermostatic sights, and Kanchan composite armor." },
      { name: "T-90S Bhishma", type: "Main Battle Tank", info: "Advanced Russian-origin tank manufactured in India, armed with a 125mm smoothbore gun and Kontakt-5 explosive reactive armor." },
      { name: "Pinaka", type: "Multi-Barrel Rocket Launcher", info: "Indigenously designed system firing a salvo of 12 rockets in 44 seconds up to a range of 40-75 km." },
      { name: "HAL Rudra", type: "Armed Helicopter", info: "An armed version of HAL Dhruv utility helicopter, equipped with anti-tank guided missiles, rockets, and a 20mm turret gun." }
    ],
    strategicWins: [
      { battle: "Battle of Rezang La", year: "1962", significance: "Legendary last stand where 120 soldiers of 13 Kumaon fought against overwhelming Chinese forces, inflicting heavy losses." },
      { battle: "Battle of Longewala", year: "1971", significance: "Decisive defense of an outpost with just 120 Indian infantrymen against a massive Pakistani tank column of 45-50 tanks." },
      { battle: "Operation Vijay (Kargil)", year: "1999", significance: "Intense high-altitude mountain campaign to successfully reclaim fortified peaks from infiltrators in treacherous mountain conditions." }
    ]
  },
  {
    id: "navy",
    name: "Indian Navy (Bharatiya Nausena)",
    sanskritName: "नौसेना",
    motto: "शं नो वरुणः",
    mottoEnglish: "May the Lord of Water be auspicious unto us",
    chiefTitle: "Chief of the Naval Staff (CNS)",
    foundationDate: "4 December (Navy Day)",
    colorTheme: "bg-[#000080]",
    textColor: "text-[#000080]",
    badgeBg: "bg-blue-50 text-blue-800 border-blue-100",
    bgGradient: "from-blue-900/10 to-blue-950/20",
    description: "The marine branch of the Indian Armed Forces, operating as a formidable blue-water navy. It secures deep maritime trade routes, exercises dominance across the Indian Ocean Region, and stands as a key net-security provider in the Indo-Pacific.",
    roleAndStrength: "Operating 150+ ships and submarines, with 300+ aircraft. Features native naval design bureaus capability, launching native nuclear ballistic submarines and elite aircraft carriers.",
    keyAssets: [
      { name: "INS Vikrant", type: "Aircraft Carrier", info: "India's first indigenously constructed aircraft carrier, spanning 262 meters with a STOBAR flight deck to launch MiG-29K jet fighters." },
      { name: "INS Vikramaditya", type: "Aircraft Carrier", info: "A 45,000-ton flagship air carrier capable of carrying 30+ aircraft, including MiG-29K fighters and multirole helicopters." },
      { name: "INS Kalvari", type: "Scorpène-class Submarine", info: "Modern diesel-electric attack submarine equipped with Exocet anti-ship missiles and advanced acoustic silencing technology." },
      { name: "INS Arihant", type: "Nuclear Ballistic Submarine", info: "India's first domestically built nuclear-powered ballistic missile submarine, completing the sacred Nuclear Triad." }
    ],
    strategicWins: [
      { battle: "Operation Trident", year: "1971", significance: "First use of anti-ship missiles in the region, conducting a devastating surprise strike on Karachi harbor without any Indian casualties." },
      { battle: "Operation Cactus", year: "1988", significance: "Swift intervention to successfully prevent a coup attempt in the Maldives, restoring peaceful democratic order within hours." },
      { battle: "Operation Sankalp", year: "2019-Present", significance: "Continuous active anti-piracy, escort, and security patrols safeguarding international merchant shipping in the Gulf of Aden and Arabian Sea." }
    ]
  },
  {
    id: "airforce",
    name: "Indian Air Force (Bharatiya Vayu Sena)",
    sanskritName: "वायु सेना",
    motto: "नभः-स्पृशं दीप्तम्",
    mottoEnglish: "Touch the sky with glory",
    chiefTitle: "Chief of the Air Staff (CAS)",
    foundationDate: "8 October (Air Force Day)",
    colorTheme: "bg-[#FF9933]",
    textColor: "text-[#FF9933]",
    badgeBg: "bg-orange-50 text-orange-800 border-orange-100",
    bgGradient: "from-orange-950/10 to-orange-950/20",
    description: "The aerial arm of the Indian Armed Forces, globally ranked as one of the strongest air services. Its primary mission is to secure Indian airspace and conduct independent, precise strategic air operations during conflict ranges.",
    roleAndStrength: "Operating 1,700+ aircraft with over 140,000 active personnel. Expert in precision air support, deep strike capability, and leading humanitarian airlift missions during global natural disasters.",
    keyAssets: [
      { name: "Dassault Rafale", type: "4.5-Gen Fighter Jet", info: "Omnirole twin-engine fighter carrying state-of-the-art METEOR beyond-visual-range missiles and SCALP cruise missiles." },
      { name: "HAL Tejas", type: "Light Combat Aircraft", info: "Indigenously designed single-engine, delta-wing multirole fighter, featuring quadruplex digital fly-by-wire and modern radar suites." },
      { name: "Su-30MKI Flanker-H", type: "Air Superiority Fighter", info: "Heavy twin-engine tactical fighter customized for India with thrust-vectoring engines and modified to launch BrahMos missiles." },
      { name: "C-17 Globemaster III", type: "Strategic Airlifter", info: "Heavy military transport aircraft capable of lifting 77 tons of tanks, troop vehicles, and disaster relief gear anywhere globally." }
    ],
    strategicWins: [
      { battle: "Battle of Tangail", year: "1971", significance: "Historic massive paradrop operations behind enemy lines during the Liberation War, bypassing defenses and hastening capitulation." },
      { battle: "Operation Meghdoot", year: "1984", significance: "Unprecedented airborne assault and continuous military containment to secure total control over the 76-km long Siachen Glacier." },
      { battle: "Operation Safed Sagar", year: "1999", significance: "First-ever surgical use of air power at altitudes of 18,000 feet to flush out enemy bunkers during the Kargil mountain campaign." }
    ]
  },
  {
    id: "drdo",
    name: "DRDO & Strategic Weapons",
    sanskritName: "रक्षा अनुसंधान एवं विकास संगठन",
    motto: "बलस्य मूलं विज्ञानम्",
    mottoEnglish: "Strength's Origin is in Science",
    chiefTitle: "Chairman, DRDO",
    foundationDate: "1958",
    colorTheme: "bg-slate-700",
    textColor: "text-slate-700",
    badgeBg: "bg-slate-100 text-slate-800 border-slate-200",
    bgGradient: "from-slate-900/15 to-slate-950/20",
    description: "The Defence Research and Development Organisation (DRDO) leads the research, engineering, design, and integration of cutting-edge military hardware, missiles, electronics, and defensive weapon suites for Bharat.",
    roleAndStrength: "A massive network of 52 defense labs, driving indigenous self-reliance (Atmanirbhar Bharat) in missiles, radars, heavy armors, sonar arrays, and high-energy physics systems.",
    keyAssets: [
      { name: "BrahMos", type: "Supersonic Cruise Missile", info: "The world's fastest cruise missile, flying at Mach 3 to strike land or sea targets with pinpoint terminal accuracy. Jointly developed with Russia." },
      { name: "Agni-V", type: "Intercontinental Ballistic Missile", info: "Solid-fueled road-mobile three-stage ICBM possessing a strike range in excess of 5,000-8,000 km, fitted with MIRV payloads." },
      { name: "Akash", type: "Surface-to-Air Missile", info: "Medium-range mobile guided missile defense system, capable of targeting aircraft, drones, and cruise missiles up to 25 km away." },
      { name: "Mission Shakti (ASAT)", type: "Anti-Satellite Weapon", info: "A kinetic interceptor missile test which neutralized a live satellite in low-Earth orbit, inducting India into the elite tier of space defenses." }
    ],
    strategicWins: [
      { battle: "Integrated Missile Development", year: "1983", significance: "Launched by APJ Abdul Kalam, establishing sovereign development of Agni, Prithvi, Akash, Trishul, and Nag weapon designs." },
      { battle: "K-4 SLBM Project", year: "2020", significance: "Successful launch tests of intermediate-range submarine-launched ballistic missiles, cementing sea-based deterrence." },
      { battle: "Uttam AESA Radar", year: "2022", significance: "Indigenous Active Electronically Scanned Array radar designed to target multiple threats simultaneously for Tejas fighters." }
    ]
  }
];

