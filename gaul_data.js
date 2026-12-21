const nativeGaulData = [
  {
    id: "particles",
    title: "1. Native Sentence Particles (The #1 Fluency Secret)",
    subtitle: "Add these short words at the end of sentences to sound warm, natural, and genuinely Indonesian instead of robotic.",
    items: [
      { casual: "Ayo dong!", formal: "Mari kita lakukan sekarang.", hi: "आयो दोंग", en: "Come on, please!", hiMeaning: "चलो ना / प्लीज़ आओ", tip: "'dong' softens a command into friendly persuasion.", example: "Cerita dong, gimana kemarin? (चलो बताओ ना, कल कैसा था?)" },
      { casual: "Kenapa sih?", formal: "Mengapa hal itu terjadi?", hi: "कनापा सिह", en: "Why though?", hiMeaning: "आख़िर क्यों?", tip: "'sih' adds curiosity, emphasis, or slight impatience.", example: "Dia kok diam aja sih? (वो चुप क्यों है आख़िर?)" },
      { casual: "Kok bisa?", formal: "Mengapa hal itu dapat terjadi?", hi: "कोक बिसा", en: "How come?!", hiMeaning: "अरे, ऐसा कैसे हो सकता है?!", tip: "'kok' expresses surprise or 'how come?'.", example: "Kok kamu udah sampai? (अरे तुम इतनी जल्दी कैसे पहुँच गए?)" },
      { casual: "Iya deh.", formal: "Baiklah, saya setuju.", hi: "इया देह", en: "Okay then / Fine.", hiMeaning: "अच्छा ठीक है / चलो मान लिया", tip: "'deh' signals gentle agreement or 'let's just do it'.", example: "Aku ikut deh. (चलो ठीक है, मैं भी चलता हूँ।)" },
      { casual: "Enak kan?", formal: "Apakah ini terasa lezat?", hi: "एनाक कान", en: "It's delicious, right?", hiMeaning: "स्वादिष्ट है ना?", tip: "'kan' (short for 'bukan') seeks confirmation like 'right?'.", example: "Kan udah aku bilang! (देखा, मैंने पहले ही कहा था ना!)" },
      { casual: "Aku pergi dulu ya.", formal: "Saya permisi pergi terlebih dahulu.", hi: "आकू पर्गी दूलू या", en: "I'm heading out first, okay?", hiMeaning: "मैं पहले निकलता हूँ, ठीक है?", tip: "'ya' softens statements and makes them polite & friendly.", example: "Tunggu sebentar ya. (ज़रा एक सेकंड रुकना, ठीक है?)" },
      { casual: "Ini nih!", formal: "Ini adalah barangnya.", hi: "इनी निह", en: "This one right here!", hiMeaning: "यही वाला!", tip: "'nih' points to something close; 'tuh' points to something further.", example: "Tuh kan, macet lagi! (वो देखो, फिर जाम लग गया!)" },
      { casual: "Santai lah!", formal: "Harap bersikap tenang.", hi: "संताई लाह", en: "Just relax!", hiMeaning: "अरे चिल करो / शांत रहो!", tip: "'lah' adds warmth, emphasis, or encouragement.", example: "Boleh lah, coba dulu. (बिल्कुल, पहले ट्राई तो करो!)" }
    ]
  },
  {
    id: "contractions",
    title: "2. Everyday Casual Contractions",
    subtitle: "Natives almost never pronounce the full textbook word in daily conversation. Swap these immediately.",
    items: [
      { casual: "Nggak / Gak", formal: "Tidak", hi: "न्ग्गाक / गाक", en: "No / Not", hiMeaning: "नहीं", tip: "Used constantly instead of 'tidak' in spoken Indonesian.", example: "Aku nggak tau. (मुझे नहीं पता।)" },
      { casual: "Udah", formal: "Sudah", hi: "उदाह", en: "Already", hiMeaning: "पहले ही / हो चुका", tip: "Drop the 's' in 'sudah' -> 'udah'.", example: "Kamu udah makan? (तुमने खाना खा लिया?)" },
      { casual: "Gimana?", formal: "Bagaimana?", hi: "गिमाना", en: "How? / How is it?", hiMeaning: "कैसे / कैसा है?", tip: "Always 'gimana' in conversation, never 'bagaimana'.", example: "Gimana kabarnya? (क्या हाल है?)" },
      { casual: "Banget", formal: "Sangat / Sekali", hi: "बांगेत", en: "Very / Really", hiMeaning: "बहुत ज़्यादा", tip: "Placed AFTER the adjective (unlike 'sangat').", example: "Enak banget! (बहुत ही स्वादिष्ट!)" },
      { casual: "Aja", formal: "Saja", hi: "आजा", en: "Just / Only", hiMeaning: "बस / सिर्फ़", tip: "Drop the 's' in 'saja' -> 'aja'.", example: "Biasa aja. (बस सामान्य / ठीक-ठाक।)" },
      { casual: "Kalo", formal: "Kalau", hi: "कालो", en: "If / When", hiMeaning: "अगर / यदि", tip: "Pronounced with a clean 'o' instead of 'au'.", example: "Kalo kamu mau, ayo. (अगर तुम चाहो तो चलो।)" },
      { casual: "Bentar / Entar", formal: "Sebentar / Nanti", hi: "बेंतार / एंतार", en: "A moment / Later", hiMeaning: "थोड़ी देर / बाद में", tip: "'Bentar' = a second; 'entar' = later today.", example: "Tunggu bentar ya, entar aku telpon lagi. (एक सेकंड रुको, बाद में कॉल करता हूँ।)" },
      { casual: "Bikin", formal: "Membuat", hi: "बिकिन", en: "To make / To cause", hiMeaning: "बनाना / कर देना", tip: "Natives use 'bikin' for food, plans, or feelings.", example: "Jangan bikin ribet! (मामला उलझाओ मत!)" }
    ]
  },
  {
    id: "prefixes",
    title: "3. Pronouns & Prefix Drops (Sounding Street-Natural)",
    subtitle: "In casual Indonesian, formal me-/ber- prefixes are dropped or replaced with 'ng-' / 'ny-'.",
    items: [
      { casual: "Aku / Gue — Kamu / Lu", formal: "Saya — Anda", hi: "आकू / गुए — कामू / लू", en: "I — You", hiMeaning: "मैं — तुम", tip: "'Aku/Kamu' is friendly & universal; 'Gue/Lu' is Jakarta casual.", example: "Gue lagi di jalan nih. (मैं अभी रास्ते में हूँ।)" },
      { casual: "Ngomong", formal: "Berbicara", hi: "न्गोमोंग", en: "To talk / speak", hiMeaning: "बोलना / बात करना", tip: "Used 10x more than 'berbicara' in daily speech.", example: "Lagi ngomong sama siapa? (किससे बात कर रहे हो?)" },
      { casual: "Liat", formal: "Melihat", hi: "लियात", en: "To look / see", hiMeaning: "देखना", tip: "Drop 'me-' and silent 'h'.", example: "Coba liat dulu! (ज़रा पहले देखने दो!)" },
      { casual: "Denger", formal: "Mendengar", hi: "देंगर", en: "To hear / listen", hiMeaning: "सुनना", tip: "Drop 'men-' and shift 'a' -> 'e'.", example: "Aku nggak denger jelas. (मुझे साफ़ सुनाई नहीं दिया।)" },
      { casual: "Ngerti", formal: "Mengerti", hi: "न्गर्ती", en: "To understand", hiMeaning: "समझना", tip: "Drop 'me-' -> 'ngerti'.", example: "Ngerti nggak? (समझे कि नहीं?)" },
      { casual: "Nyari", formal: "Mencari", hi: "न्यारी", en: "To look for / search", hiMeaning: "ढूँढना", tip: "'menc-' becomes 'ny-' in casual speech.", example: "Lagi nyari apa? (क्या ढूँढ रहे हो?)" },
      { casual: "Nanya", formal: "Bertanya", hi: "नन्या", en: "To ask", hiMeaning: "पूछना", tip: "Replaces 'bertanya' completely in casual talk.", example: "Boleh nanya nggak? (क्या मैं एक सवाल पूछ सकता हूँ?)" },
      { casual: "Tau", formal: "Mengetahui / Tahu", hi: "ताऊ", en: "To know", hiMeaning: "जानना / पता होना", tip: "Pronounced 'tau' (silent 'h').", example: "Mana aku tau! (मुझे क्या पता!)" }
    ]
  },
  {
    id: "connectors",
    title: "4. Native Connectors & Conversational Glue",
    subtitle: "Use these 8 connector phrases to link thoughts smoothly at natural speaking speed.",
    items: [
      { casual: "Soalnya...", formal: "Karena...", hi: "सोआल्न्या", en: "Because / The thing is...", hiMeaning: "क्योंकि / बात ये है कि...", tip: "More conversational than 'karena' when explaining a reason.", example: "Aku nggak bisa ikut, soalnya lagi sibuk. (मैं नहीं आ सकता, क्योंकि अभी बिज़ी हूँ।)" },
      { casual: "Makanya...", formal: "Oleh karena itu...", hi: "माकान्या", en: "That's why...", hiMeaning: "इसीलिए तो...", tip: "Instant native connector for cause-and-effect.", example: "Makanya, jangan telat lagi! (इसीलिए, अब लेट मत होना!)" },
      { casual: "Pantesan!", formal: "Wajar saja", hi: "पांतेसान", en: "No wonder!", hiMeaning: "तभी तो! / कोई शक नहीं!", tip: "Great reaction phrase when something suddenly makes sense.", example: "Pantesan sepi, hari ini libur! (तभी तो सन्नाटा है, आज छुट्टी है!)" },
      { casual: "Padahal...", formal: "Meskipun demikian...", hi: "पादाहाल", en: "Even though / Actually...", hiMeaning: "जबकि / हालांकि...", tip: "Shows contrast between expectation and reality.", example: "Dia bilang sibuk, padahal lagi nonton. (उसने कहा बिज़ी है, जबकि टीवी देख रहा है।)" },
      { casual: "Beneran?", formal: "Apakah itu benar?", hi: "बेनेरान", en: "For real? / Seriously?", hiMeaning: "सच में? / वाकई?", tip: "Everyday equivalent of 'Seriously?!'.", example: "Beneran nih? Nggak bohong kan? (सच में? झूठ तो नहीं बोल रहे ना?)" },
      { casual: "Masa sih?!", formal: "Benarkah demikian?", hi: "मासा सिह", en: "No way! / Really?!", hiMeaning: "क्या बात कर रहे हो?!", tip: "Expresses disbelief or playful surprise.", example: "Masa sih dia lupa? (क्या सच में वो भूल गया?!)" },
      { casual: "Kayaknya...", formal: "Sepertinya...", hi: "कायाक्न्या", en: "It seems like / I think...", hiMeaning: "लगता है...", tip: "Super common filler before giving an opinion or guess.", example: "Kayaknya bentar lagi hujan deh. (लगता है थोड़ी देर में बारिश होगी।)" },
      { casual: "Terserah kamu deh", formal: "Silakan Anda putuskan", hi: "तर्सेराह कामू देह", en: "Up to you", hiMeaning: "जैसी तुम्हारी मर्ज़ी", tip: "Classic everyday response when deciding where to eat or go.", example: "Mau makan apa? Terserah kamu deh! (क्या खाना है? तुम्हारी मर्ज़ी!)" }
    ]
  }
];

const gaulDayMeta = [
  { day: 1, phase: "Week 1: Street Survival & Particles", title: "Casual Greetings & Vibes", focus: "Replace stiff 'Selamat pagi/Apa kabar' with warm everyday openers." },
  { day: 2, phase: "Week 1: Street Survival & Particles", title: "Mastering 'Nggak' & 'Udah'", focus: "Stop saying 'tidak' and 'sudah' in casual speech." },
  { day: 3, phase: "Week 1: Street Survival & Particles", title: "Particle Power: 'Dong' & 'Sih'", focus: "Soften requests with 'dong' and add curiosity with 'sih'." },
  { day: 4, phase: "Week 1: Street Survival & Particles", title: "Particle Power: 'Kok' & 'Deh'", focus: "Express surprise ('kok') and gentle agreement ('deh')." },
  { day: 5, phase: "Week 1: Street Survival & Particles", title: "Pronouns: Aku/Kamu vs Gue/Lu", focus: "Choose the right casual pronouns without sounding stiff." },
  { day: 6, phase: "Week 1: Street Survival & Particles", title: "Ordering Food & Coffee Like a Local", focus: "Natural warung, cafe, and street food ordering." },
  { day: 7, phase: "Week 1: Street Survival & Particles", title: "Gojek, Grab & Directions", focus: "Talking naturally with Indonesian drivers." },
  { day: 8, phase: "Week 2: Prefix Drops & Daily Verbs", title: "Ngomong, Liat & Denger", focus: "Master the top 3 casual verb replacements." },
  { day: 9, phase: "Week 2: Prefix Drops & Daily Verbs", title: "Ngerti, Tau & Lupa", focus: "Express understanding, knowledge, and forgetting naturally." },
  { day: 10, phase: "Week 2: Prefix Drops & Daily Verbs", title: "Nyari, Nanya & Bikin", focus: "Use 'ny-' and 'bikin' like a native." },
  { day: 11, phase: "Week 2: Prefix Drops & Daily Verbs", title: "Time: Bentar, Entar & Tadi", focus: "Talk about timing naturally without textbook words." },
  { day: 12, phase: "Week 2: Prefix Drops & Daily Verbs", title: "Feelings, Moods & Vibes", focus: "Express how you feel naturally in conversation." },
  { day: 13, phase: "Week 2: Prefix Drops & Daily Verbs", title: "Shopping & Bargaining", focus: "Friendly Indonesian market & shop talk." },
  { day: 14, phase: "Week 2: Prefix Drops & Daily Verbs", title: "Phone & WhatsApp Chat", focus: "Text and voice-note like a real Indonesian." },
  { day: 15, phase: "Week 2: Prefix Drops & Daily Verbs", title: "Reasons & Excuses: Soalnya & Makanya", focus: "Link causes and reasons smoothly." },
  { day: 16, phase: "Week 3: Natural Flow & Connectors", title: "Contrast: Padahal & Ternyata", focus: "Tell stories with natural twists." },
  { day: 17, phase: "Week 3: Natural Flow & Connectors", title: "Guessing: Kayaknya & Pantesan", focus: "Sound intuitive when reacting or guessing." },
  { day: 18, phase: "Week 3: Natural Flow & Connectors", title: "Reactions: Beneran?! & Masa Sih?!", focus: "React naturally so conversations feel alive." },
  { day: 19, phase: "Week 3: Natural Flow & Connectors", title: "Agreeing & Disagreeing Smoothly", focus: "Agree or push back without sounding harsh." },
  { day: 20, phase: "Week 3: Natural Flow & Connectors", title: "Work, Study & Daily Grind", focus: "Casual Indonesian for coworkers and classmates." },
  { day: 21, phase: "Week 3: Natural Flow & Connectors", title: "Hanging Out with Friends", focus: "Invite friends and make weekend plans naturally." },
  { day: 22, phase: "Week 3: Natural Flow & Connectors", title: "Compliments & Hype", focus: "Give warm, natural compliments." },
  { day: 23, phase: "Week 3: Natural Flow & Connectors", title: "Storytelling: 'Kemarin Tuh...'", focus: "Narrate events casually using 'tuh' and 'terus'." },
  { day: 24, phase: "Week 4: Native Speed & Fluency", title: "Giving Opinions: 'Menurutku...'", focus: "Share thoughts smoothly without sounding academic." },
  { day: 25, phase: "Week 4: Native Speed & Fluency", title: "Polite Refusals & Softening 'No'", focus: "Say 'no' like an Indonesian—warm, indirect, and polite." },
  { day: 26, phase: "Week 4: Native Speed & Fluency", title: "Playful Teasing & Humor", focus: "Understand everyday Indonesian banter." },
  { day: 27, phase: "Week 4: Native Speed & Fluency", title: "Fixing Problems & Tech Issues", focus: "Handle hiccups calmly in casual Indonesian." },
  { day: 28, phase: "Week 4: Native Speed & Fluency", title: "Deep Conversations & Empathy", focus: "Connect genuinely with Indonesian friends." },
  { day: 29, phase: "Week 4: Native Speed & Fluency", title: "Rapid-Fire Particle Combos", focus: "Combine 2–3 particles like a lifelong Jakarta speaker." },
  { day: 30, phase: "Week 4: Native Speed & Fluency", title: "Day 30: Native Fluency Boss Challenge", focus: "Put everything together in effortless, natural Indonesian." }
];

const gaulCoreBank = [
  { casual: "Gimana kabarnya?", formal: "Bagaimana kabar Anda?", hi: "गिमाना काबार्न्या", en: "How are things?", hiMeaning: "क्या हाल है?", example: "Hei, gimana kabarnya hari ini?" },
  { casual: "Lagi ngapain nih?", formal: "Sedang melakukan apa?", hi: "लागी न्गापाइन निह", en: "What are you up to?", hiMeaning: "अभी क्या कर रहे हो?", example: "Bro, lagi ngapain nih?" },
  { casual: "Baik-baik aja kok.", formal: "Kabar saya baik.", hi: "बाइक-बाइक आजा कोक", en: "Doing just fine!", hiMeaning: "सब बढ़िया है!", example: "Aku baik-baik aja kok, santai." },
  { casual: "Udah lama nggak ketemu!", formal: "Sudah lama tidak berjumpa.", hi: "उदाह लामा न्ग्गाक कतेमू", en: "Long time no see!", hiMeaning: "बहुत दिन बाद मिले!", example: "Wah, udah lama nggak ketemu nih!" },
  { casual: "Duluan ya!", formal: "Saya permisi pergi dulu.", hi: "दुलुआन या", en: "Heading out first!", hiMeaning: "मैं निकलता हूँ, बाय!", example: "Aku duluan ya, hati-hati di jalan!" },
  { casual: "Nggak tau deh.", formal: "Saya tidak tahu.", hi: "न्ग्गाक ताऊ देह", en: "I have no idea.", hiMeaning: "मुझे नहीं पता यार।", example: "Nggak tau deh, tanya dia aja." },
  { casual: "Udah makan belum?", formal: "Apakah Anda sudah makan?", hi: "उदाह माकान बेलुम", en: "Have you eaten yet?", hiMeaning: "खाना खा लिया क्या?", example: "Kamu udah makan belum?" },
  { casual: "Nggak apa-apa kok.", formal: "Tidak mengapa.", hi: "न्ग्गाक आपा-आपा कोक", en: "No problem at all.", hiMeaning: "कोई बात नहीं।", example: "Santai aja, nggak apa-apa kok." },
  { casual: "Udah beres semua.", formal: "Semuanya sudah selesai.", hi: "उदाह बेरेस सेमुआ", en: "Everything is done.", hiMeaning: "सब कुछ हो गया है।", example: "Kerjaanku udah beres semua." },
  { casual: "Nggak jadi deh.", formal: "Saya membatalkannya.", hi: "न्ग्गाक जादी देह", en: "Never mind / Cancelled.", hiMeaning: "रहने दो / कैंसिल।", example: "Nggak jadi deh, hujan deras." },
  { casual: "Bantu aku dong!", formal: "Tolong bantu saya.", hi: "बांतू आकू दोंग", en: "Help me out, please!", hiMeaning: "मेरी मदद करो ना!", example: "Ayo bantu aku dong bentar!" },
  { casual: "Kenapa sih?", formal: "Mengapa demikian?", hi: "कनापा सिह", en: "Why though?", hiMeaning: "आख़िर क्यों?", example: "Kamu kenapa sih kok cemberut?" },
  { casual: "Iya dong!", formal: "Tentu saja.", hi: "इया दोंग", en: "Of course!", hiMeaning: "हाँ बिल्कुल!", example: "Enak? Iya dong!" },
  { casual: "Siapa sih dia?", formal: "Siapakah orang itu?", hi: "सियापा सिह दिया", en: "Who is that anyway?", hiMeaning: "वो है कौन आख़िर?", example: "Siapa sih dia? Kok kayaknya kenal." },
  { casual: "Jangan gitu dong.", formal: "Jangan bersikap seperti itu.", hi: "जांगान गितू दोंग", en: "Come on, don't be like that.", hiMeaning: "ऐसा मत करो ना।", example: "Jangan gitu dong, bercanda aja." },
  { casual: "Kok bisa gitu?", formal: "Mengapa bisa demikian?", hi: "कोक बिसा गितू", en: "How come it's like that?", hiMeaning: "ऐसा कैसे हो गया?", example: "Kok bisa gitu sih?" },
  { casual: "Oke deh, siap!", formal: "Baiklah, saya siap.", hi: "ओके देह सियाप", en: "Alright then, ready!", hiMeaning: "ठीक है, तैयार हूँ!", example: "Oke deh, aku otw sekarang." },
  { casual: "Kok sepi banget?", formal: "Mengapa sangat sepi?", hi: "कोक सेपी बांगेत", en: "How come it's so quiet?", hiMeaning: "इतना सन्नाटा क्यों है?", example: "Kok sepi banget hari ini?" },
  { casual: "Terserah kamu deh.", formal: "Silakan Anda putuskan.", hi: "तर्सेराह कामू देह", en: "Up to you then.", hiMeaning: "जैसी तुम्हारी मर्ज़ी।", example: "Mau makan di mana? Terserah kamu deh." },
  { casual: "Kok belum dateng?", formal: "Mengapa belum tiba?", hi: "कोक बेलुम दातेंग", en: "How come not here yet?", hiMeaning: "अभी तक क्यों नहीं आए?", example: "Kok dia belum dateng ya?" },
  { casual: "Aku lagi di luar.", formal: "Saya sedang di luar.", hi: "आकू लागी दी लुआर", en: "I'm outside right now.", hiMeaning: "मैं अभी बाहर हूँ।", example: "Aku lagi di luar, bentar lagi pulang." },
  { casual: "Kamu mau ke mana?", formal: "Anda hendak pergi ke mana?", hi: "कामू माऊ के माना", en: "Where are you going?", hiMeaning: "तुम कहाँ जा रहे हो?", example: "Eh, kamu mau ke mana?" },
  { casual: "Gue nggak nyangka!", formal: "Saya tidak menyangka.", hi: "गुए न्ग्गाक न्यांगका", en: "I didn't expect that!", hiMeaning: "मैंने सोचा भी नहीं था!", example: "Serius?! Gue nggak nyangka banget!" },
  { casual: "Lu udah tau belum?", formal: "Apakah Anda sudah tahu?", hi: "लू उदाह ताऊ बेलुम", en: "Did you know yet?", hiMeaning: "तुम्हें पता चला क्या?", example: "Eh lu udah tau belum beritanya?" },
  { casual: "Kita makan bareng yuk!", formal: "Mari makan bersama.", hi: "किता माकान बारेंग युक", en: "Let's eat together!", hiMeaning: "चलो साथ खाते हैं!", example: "Nanti siang kita makan bareng yuk!" },
  { casual: "Mas, pesen satu ya!", formal: "Saya ingin memesan satu.", hi: "मास पेसेन सातू या", en: "Bro, one order please!", hiMeaning: "भैया, एक ऑर्डर देना!", example: "Mas, pesen es kopi susu satu ya!" },
  { casual: "Jangan pedes-pedes ya.", formal: "Tolong jangan terlalu pedas.", hi: "जांगान पेदेस-पेदेस या", en: "Not too spicy, okay?", hiMeaning: "ज़्यादा तीखा मत बनाना।", example: "Nasi gorengnya jangan pedes-pedes ya." },
  { casual: "Bungkus aja, Mbak.", formal: "Saya bawa pulang saja.", hi: "बुंगकुस आजा म्बाक", en: "Takeaway/to-go, Miss.", hiMeaning: "पैक कर दो, दीदी।", example: "Makan sini atau bungkus? Bungkus aja, Mbak." },
  { casual: "Enak banget gila!", formal: "Makanan ini sangat lezat.", hi: "एनाक बांगेत गिला", en: "Crazy delicious!", hiMeaning: "गज़ब स्वादिष्ट है!", example: "Satenya enak banget gila!" },
  { casual: "Totalnya jadi berapa?", formal: "Berapa jumlah seluruhnya?", hi: "तोताल्न्या जादी बरापा", en: "What's the total?", hiMeaning: "कुल कितने पैसे हुए?", example: "Semuanya totalnya jadi berapa, Mas?" },
  { casual: "Sesuai titik ya, Pak.", formal: "Ikuti lokasi pada peta.", hi: "सेसुआई तितिक या पाक", en: "Follow the map pin, Sir.", hiMeaning: "मैप पिन पर आ जाइए।", example: "Halo Pak, jemputnya sesuai titik ya." },
  { casual: "Lurus terus aja.", formal: "Silakan berjalan lurus.", hi: "लुरुस तरुस आजा", en: "Just keep going straight.", hiMeaning: "बस सीधे चलते जाइए।", example: "Dari sini lurus terus aja, Pak." },
  { casual: "Belok kiri depan situ.", formal: "Belok kiri di depan.", hi: "बेलोक किरी देपान सितू", en: "Turn left up ahead.", hiMeaning: "आगे से बाएँ मुड़िए।", example: "Nanti belok kiri depan situ ya." },
  { casual: "Stop di sini aja, Pak.", formal: "Berhenti di tempat ini.", hi: "स्तोप दी सिनी आजा पाक", en: "Just stop right here.", hiMeaning: "बस यहीं रोक दीजिए।", example: "Di depan gerbang stop di sini aja, Pak." },
  { casual: "Makasih banyak ya, Pak!", formal: "Terima kasih banyak.", hi: "माकासिह बान्याक या पाक", en: "Thanks a lot, Sir!", hiMeaning: "बहुत-बहुत धन्यवाद!", example: "Makasih banyak ya, Pak! Hati-hati." },
  { casual: "Ngomongnya pelan-pelan aja.", formal: "Berbicaralah dengan perlahan.", hi: "न्गोमोंगन्या पेलान-पेलान आजा", en: "Just speak slowly.", hiMeaning: "धीरे-धीरे बोलिए ना।", example: "Boleh ngomongnya pelan-pelan aja?" },
  { casual: "Coba liat dulu!", formal: "Coba saya lihat dahulu.", hi: "चोबा लियात दूलू", en: "Let me look first!", hiMeaning: "पहले मुझे देखने दो!", example: "Mana? Coba liat dulu!" },
  { casual: "Aku nggak denger tadi.", formal: "Saya tidak mendengar tadi.", hi: "आकू न्ग्गाक देंगर तादी", en: "I didn't hear that.", hiMeaning: "मैंने सुना नहीं।", example: "Maaf, berisik, aku nggak denger tadi." },
  { casual: "Dia lagi ngomong sama siapa?", formal: "Dia berbicara dengan siapa?", hi: "दिया लागी न्गोमोंग सामा सियापा", en: "Who's he talking to?", hiMeaning: "वो किससे बात कर रहा है?", example: "Eh, dia lagi ngomong sama siapa tuh?" },
  { casual: "Pernah liat ini nggak?", formal: "Pernahkah melihat ini?", hi: "पर्नाह लियात इनी न्ग्गाक", en: "Ever seen this?", hiMeaning: "क्या यह पहले देखा है?", example: "Kamu pernah liat film ini nggak?" },
  { casual: "Aku nggak ngerti maksudnya.", formal: "Saya tidak mengerti.", hi: "आकू न्ग्गाक न्गर्ती माकसुद्न्या", en: "I don't get what it means.", hiMeaning: "मुझे इसका मतलब समझ नहीं आया।", example: "Jujur aku nggak ngerti maksudnya." },
  { casual: "Mana aku tau!", formal: "Bagaimana saya bisa tahu?", hi: "माना आकू ताऊ", en: "How should I know!", hiMeaning: "मुझे क्या पता!", example: "Kok tanya aku? Mana aku tau!" },
  { casual: "Aduh, lupa banget!", formal: "Maaf, saya lupa.", hi: "आदुह लूपा बांगेत", en: "Oh no, I totally forgot!", hiMeaning: "अरे, मैं बिल्कुल भूल गया!", example: "Aduh, lupa banget bawa dompet!" },
  { casual: "Oh, baru tau aku!", formal: "Saya baru mengetahuinya.", hi: "ओह बारू ताऊ आकू", en: "Oh, I just found out!", hiMeaning: "अच्छा, मुझे अभी पता चला!", example: "Oh gitu ya? Baru tau aku!" },
  { casual: "Udah ngerti sekarang?", formal: "Apakah sudah mengerti?", hi: "उदाह न्गर्ती सकारांग", en: "Got it now?", hiMeaning: "अब समझ आ गया?", example: "Gimana, udah ngerti sekarang?" },
  { casual: "Lagi nyari apa sih?", formal: "Sedang mencari apa?", hi: "लागी न्यारी आपा सिह", en: "What are you looking for?", hiMeaning: "क्या ढूँढ रहे हो?", example: "Kok bingung, lagi nyari apa sih?" },
  { casual: "Boleh nanya nggak?", formal: "Bolehkah saya bertanya?", hi: "बोलेह नन्या न्ग्गाक", en: "Can I ask something?", hiMeaning: "क्या मैं एक बात पूछूँ?", example: "Mas, boleh nanya nggak?" },
  { casual: "Jangan bikin ribet deh.", formal: "Jangan membuat rumit.", hi: "जांगान बिकिन रिबेत देह", en: "Don't make it complicated.", hiMeaning: "बात को उलझाओ मत।", example: "Simpel aja, jangan bikin ribet deh." },
  { casual: "Lagi bikin kopi nih.", formal: "Saya sedang membuat kopi.", hi: "लागी बिकिन कोपी निह", en: "Making coffee right now.", hiMeaning: "अभी कॉफ़ी बना रहा हूँ।", example: "Mau nggak? Lagi bikin kopi nih." },
  { casual: "Bikin ngakak aja!", formal: "Sangat lucu sekali.", hi: "बिकिन न्गाकाक आजा", en: "Too funny!", hiMeaning: "हँसा-हँसा के लोटपोट कर दिया!", example: "Ceritamu bikin ngakak aja!" },
  { casual: "Tunggu bentar ya!", formal: "Mohon tunggu sebentar.", hi: "तुंग्गू बेंतार या", en: "Wait a sec, okay!", hiMeaning: "एक सेकंड रुकना!", example: "Tunggu bentar ya, lagi pakai sepatu." },
  { casual: "Entar sore ketemuan yuk.", formal: "Nanti sore mari bertemu.", hi: "एंतार सोरे कतेमुआन युक", en: "Let's meet later today.", hiMeaning: "शाम को मिलते हैं ना।", example: "Entar sore ketemuan di kafe yuk." },
  { casual: "Tadi dia ke sini.", formal: "Baru saja dia ke sini.", hi: "तादी दिया के सिनी", en: "He came by earlier.", hiMeaning: "वह अभी थोड़ी देर पहले आया था।", example: "Tadi dia ke sini, tapi kamu keluar." },
  { casual: "Buruan dikit dong!", formal: "Harap sedikit lebih cepat.", hi: "बुरुआन दिकित दोंग", en: "Hurry up a bit!", hiMeaning: "थोड़ा जल्दी करो ना!", example: "Udah telat nih, buruan dikit dong!" },
  { casual: "Besok aja gimana?", formal: "Bagaimana jika besok?", hi: "बेसोक आजा गिमाना", en: "How about tomorrow?", hiMeaning: "कल रखें तो कैसा रहेगा?", example: "Hari ini penuh, besok aja gimana?" },
  { casual: "Capek banget hari ini.", formal: "Saya sangat lelah hari ini.", hi: "चापेक बांगेत हरी इनी", en: "So tired today.", hiMeaning: "आज बहुत थक गया हूँ।", example: "Kerjaan numpuk, capek banget hari ini." },
  { casual: "Bosen parah di rumah.", formal: "Saya sangat bosan di rumah.", hi: "बोसेन पाराह दी रूमाह", en: "Crazy bored at home.", hiMeaning: "घर पर बोर हो गया हूँ।", example: "Keluar yuk, bosen parah di rumah." },
  { casual: "Seneng banget dengernya!", formal: "Saya senang mendengarnya.", hi: "सेनेंग बांगेत देंगर्न्या", en: "So happy to hear that!", hiMeaning: "यह सुनकर बहुत खुशी हुई!", example: "Selamat ya! Seneng banget dengernya!" },
  { casual: "Lagi mager nih.", formal: "Saya sedang malas bergerak.", hi: "लागी मागर निह", en: "Feeling lazy to move.", hiMeaning: "आज बिल्कुल आलस आ रहा है।", example: "Hujan gini enaknya tidur, lagi mager nih." },
  { casual: "Deg-degan banget!", formal: "Saya merasa sangat gugup.", hi: "देग-देगान बांगेत", en: "Super nervous!", hiMeaning: "दिल धक-धक कर रहा है!", example: "Mau interview, deg-degan banget!" },
  { casual: "Ini berapaan, Bu?", formal: "Berapa harga barang ini?", hi: "इनी बरापान बू", en: "How much is this?", hiMeaning: "ये कितने का है, आंटी?", example: "Bu, mangganya ini berapaan?" },
  { casual: "Boleh kurang nggak?", formal: "Apakah bisa ditawar?", hi: "बोलेह कुरांग न्ग्गाक", en: "Can you lower the price?", hiMeaning: "थोड़ा कम होगा क्या?", example: "Mahal banget, boleh kurang nggak?" },
  { casual: "Kurangin dikit dong.", formal: "Kurangi sedikit harganya.", hi: "कुरांगिन दिकित दोंग", en: "Give a little discount.", hiMeaning: "थोड़ा कम कर दीजिए ना।", example: "Beli dua deh, kurangin dikit dong." },
  { casual: "Lagi OTW nih!", formal: "Saya dalam perjalanan.", hi: "लागी ओ-ते-वे निह", en: "On the way right now!", hiMeaning: "बस रास्ते में हूँ!", example: "Tunggu ya, aku lagi OTW nih!" },
  { casual: "Bales WA dong!", formal: "Balas pesan WhatsApp saya.", hi: "बालेस वे-आ दोंग", en: "Reply to my WhatsApp!", hiMeaning: "व्हाट्सऐप का जवाब दो ना!", example: "Udah aku chat dari tadi, bales WA dong!" },
  { casual: "Nanti aku kabarin lagi.", formal: "Nanti saya memberi kabar.", hi: "नांती आकू काबारिन लागी", en: "I'll update you later.", hiMeaning: "बाद में बताता हूँ।", example: "Belum pasti nih, nanti aku kabarin lagi." },
  { casual: "Soalnya macet parah!", formal: "Karena sangat macet.", hi: "सोआल्न्या माचेत पाराह", en: "Traffic was awful!", hiMeaning: "क्योंकि भयंकर जाम था!", example: "Maaf telat, soalnya macet parah!" },
  { casual: "Makanya, dengerin dulu.", formal: "Oleh karena itu, dengarkan.", hi: "माकान्या देंगरिन दूलू", en: "That's why, listen first.", hiMeaning: "इसीलिए कहता हूँ, पहले सुनो।", example: "Makanya, jangan buru-buru!" },
  { casual: "Padahal udah siap.", formal: "Meskipun sudah siap.", hi: "पादाहाल उदाह सियाप", en: "Even though already ready.", hiMeaning: "जबकि मैं तैयार था।", example: "Acara batal, padahal udah siap!" },
  { casual: "Ternyata deket banget!", formal: "Ternyata jaraknya dekat.", hi: "तर्न्याता देकेत बांगेत", en: "Turns out it's super close!", hiMeaning: "अरे ये तो बहुत पास निकला!", example: "Kirain jauh, ternyata deket banget!" },
  { casual: "Kayaknya bakal hujan.", formal: "Sepertinya akan hujan.", hi: "कायाक्न्या बाकाल हुजान", en: "Looks like it'll rain.", hiMeaning: "लगता है बारिश होगी।", example: "Mendung nih, kayaknya bakal hujan." },
  { casual: "Pantesan lama banget!", formal: "Wajar saja lama.", hi: "पांतेसान लामा बांगेत", en: "No wonder it took long!", hiMeaning: "तभी तो इतनी देर लगी!", example: "Oh jalannya ditutup! Pantesan lama banget!" },
  { casual: "Beneran nih?!", formal: "Apakah itu benar?", hi: "बेनेरान निह", en: "For real?!", hiMeaning: "सच में क्या?!", example: "Kamu menang? Beneran nih?!" },
  { casual: "Masa sih?! Nggak percaya.", formal: "Benarkah demikian?", hi: "मासा सिह न्ग्गाक पर्चाया", en: "No way?! I don't buy it.", hiMeaning: "क्या बात कर रहे हो?! यकीन नहीं होता।", example: "Masa sih dia bilang gitu?" },
  { casual: "Setuju banget sih!", formal: "Saya sangat setuju.", hi: "सेतुजू बांगेत सिह", en: "Totally agree!", hiMeaning: "पूरी तरह सहमत हूँ!", example: "Iya, setuju banget sih sama ide itu." },
  { casual: "Nggak juga sih.", formal: "Tidak selalu demikian.", hi: "न्ग्गाक जुगा सिह", en: "Not really, though.", hiMeaning: "ऐसा भी नहीं है।", example: "Mahal? Nggak juga sih, masih oke." },
  { casual: "Nongkrong yuk!", formal: "Mari berkumpul bersama.", hi: "नोंगक्रोंग युक", en: "Let's hang out!", hiMeaning: "चलो कहीं बैठते हैं!", example: "Malam minggu nongkrong yuk!" },
  { casual: "Gokil sih ini!", formal: "Ini luar biasa.", hi: "गोकिल सिह इनी", en: "This is insane / awesome!", hiMeaning: "कमाल है यार!", example: "Gokil sih ini, kamu belajar di mana?" },
  { casual: "Menurutku sih oke aja.", formal: "Menurut pendapat saya baik.", hi: "मनुरुत्कू सिह ओके आजा", en: "In my opinion, it's fine.", hiMeaning: "मेरे हिसाब से तो ठीक है।", example: "Menurutku sih oke-oke aja kok." },
  { casual: "Maaf banget nih, nggak bisa.", formal: "Mohon maaf, tidak dapat.", hi: "माआफ बांगेत निह न्ग्गाक बिसा", en: "So sorry, I can't make it.", hiMeaning: "माफ़ करना, अभी नहीं हो पाएगा।", example: "Maaf banget nih, hari ini nggak bisa." },
  { casual: "Ciee, seneng banget tuh!", formal: "Wah, tampak gembira.", hi: "चिए सेनेंग बांगेत तुह", en: "Oooooh, someone's happy!", hiMeaning: "वाह, बड़े खुश दिख रहे हो!", example: "Ciee, dapet chat dari dia ya!" },
  { casual: "Kok error mulu sih?", formal: "Mengapa selalu error?", hi: "कोक एरर मुलु सिह", en: "Why does it keep erroring?", hiMeaning: "बार-बार एरर क्यों आ रहा है?", example: "Aplikasinya kok error mulu sih?" },
  { casual: "Yang sabar ya!", formal: "Harap bersabar.", hi: "यांग साबार या", en: "Stay patient / Hang in there!", hiMeaning: "धैर्य रखो, सब ठीक होगा!", example: "Yang sabar ya, pasti ada jalannya." },
  { casual: "Ya udah deh, gapapa.", formal: "Baiklah, tidak masalah.", hi: "या उदाह देह गापापा", en: "Alright then, no worries.", hiMeaning: "चलो ठीक है, कोई बात नहीं।", example: "Nggak jadi dateng? Ya udah deh, gapapa." },
  { casual: "Aman banget, santai aja!", formal: "Semuanya aman, tenang.", hi: "आमान बांगेत संताई आजा", en: "All good, totally chill!", hiMeaning: "सब एकदम बढ़िया है, चिल करो!", example: "Udah beres semua? Aman banget, santai aja!" }
];

const gaulWaveTitles = [
  "Wave 1: Core Daily Casual Drills (1–20)",
  "Wave 2: Sentence Particle Combos (21–40)",
  "Wave 3: Contractions & Prefix Drops (41–60)",
  "Wave 4: Street Connectors & Reactions (61–80)",
  "Wave 5: Native Speed Dialogue Turns (81–100)"
];

function buildGaul30Days() {
  const totalBank = gaulCoreBank.length;
  return gaulDayMeta.map((meta, dayIdx) => {
    const sectors = gaulWaveTitles.map((wTitle, waveIdx) => {
      const items = [];
      for (let i = 0; i < 20; i++) {
        const idx = (dayIdx * 5 + waveIdx * 20 + i) % totalBank;
        items.push(gaulCoreBank[idx]);
      }
      return { title: wTitle, items };
    });
    return {
      day: meta.day,
      phase: meta.phase,
      title: meta.title,
      focus: meta.focus,
      sectors,
      phrases: sectors[0].items
    };
  });
}

const nativeGaul30Days = buildGaul30Days();
nativeGaulData.days30 = nativeGaul30Days;

if (typeof module !== "undefined" && module.exports) {
  module.exports = nativeGaulData;
}
