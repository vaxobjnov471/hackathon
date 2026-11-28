export const DIFFICULTY_OPTIONS = [
  {
    id: 'Oson',
    label: 'Oson',
    description: 'Asosiy tushunchalar va ta’riflar',
  },
  {
    id: 'O‘rta',
    label: 'O‘rta',
    description: 'Amaliy qo‘llash va mantiqiy tahlil',
  },
  {
    id: 'Qiyin',
    label: 'Qiyin',
    description: 'Chuqur tushunish va murakkab holatlar',
  },
];

export const QUESTION_COUNT_OPTIONS = [3, 5, 10];

export const SAMPLE_TOPICS = [
  {
    id: 'python',
    title: 'Python asoslari',
    badge: 'Dasturlash',
    keywords: ['python', 'dasturlash', 'list', 'dict', 'funksiya', 'def', 'sikl', 'for', 'while', 'tuple', 'o‘zgaruvchi'],
    sampleNotes:
      'Python — o‘qilishi oson va yuqori darajali dasturlash tili. Unda o‘zgaruvchilar turini oldindan e’lon qilish shart emas. Asosiy ma’lumot turlari: int (butun son), float (o‘nli son), str (matn), bool (mantiqiy qiymat), list (o‘zgaruvchan ro‘yxat), tuple (o‘zgarmas kortej) va dict (kalit-qiymat lug‘ati). Funksiyalar "def" kalit so‘zi bilan e’lon qilinadi. Takrorlanuvchi amallar uchun "for" va "while" sikllari ishlatiladi.',
    questions: [
      {
        id: 'py-1',
        topicTag: 'Sintaksis va funksiyalar',
        difficulty: 'Oson',
        question: 'Python dasturlash tilida yangi funksiya e’lon qilish uchun qaysi kalit so‘z ishlatiladi?',
        options: ['function', 'def', 'func', 'define'],
        correctIndex: 1,
        hint: 'Bu so‘z inglizcha "define" so‘zining qisqartmasi bo‘lib, atigi 3 ta harfdan iborat.',
        explanation:
          'Pythonda funksiyalar "def" kalit so‘zi yordamida yaratiladi (masalan: def salom_ber():). "function" yoki "func" boshqa tillarda (JavaScript, Go) ishlatiladi.',
      },
      {
        id: 'py-2',
        topicTag: 'Ma’lumot turlari',
        difficulty: 'Oson',
        question: 'Quyidagi ma’lumot turlaridan qaysi biri Pythonda o‘zgarmas (immutable) hisoblanadi?',
        options: ['list (ro‘yxat)', 'dict (lug‘at)', 'tuple (kortej)', 'set (to‘plam)'],
        correctIndex: 2,
        hint: 'Ushbu tur yumaloq qavslar "( )" ichida yoziladi va yaratilgandan keyin elementlarini almashtirib bo‘lmaydi.',
        explanation:
          'Tuple (kortej) o‘zgarmas ma’lumot turidir — unga yangi element qo‘shib yoki mavjudini o‘zgartirib bo‘lmaydi. List, dict va set esa o‘zgaruvchan (mutable) turlardir.',
      },
      {
        id: 'py-3',
        topicTag: 'Ro‘yxatlar (List)',
        difficulty: 'Oson',
        question: 'Ro‘yxatning (list) oxiriga bitta yangi element qo‘shish uchun qaysi metod ishlatiladi?',
        options: ['add()', 'push()', 'append()', 'insert_end()'],
        correctIndex: 2,
        hint: 'Bu metod nomi inglizchada "oxiriga ilova qilish" ma’nosini anglatadi.',
        explanation:
          'Pythonda ro‘yxat oxiriga element qo‘shish uchun .append(qiymat) metodi ishlatiladi. .add() to‘plamlar (set) uchun, .push() esa JavaScript massivlari uchun xos.',
      },
      {
        id: 'py-4',
        topicTag: 'Sikl va diapazon',
        difficulty: 'O‘rta',
        question: 'for i in range(1, 5): sikli necha marta bajariladi va oxirgi i qiymati nechaga teng bo‘ladi?',
        options: [
          '5 marta, oxirgi i = 5',
          '4 marta, oxirgi i = 4',
          '4 marta, oxirgi i = 5',
          '3 marta, oxirgi i = 3',
        ],
        correctIndex: 1,
        hint: 'range(start, stop) funksiyasida "stop" qiymati hech qachon natijaga kiritilmaydi.',
        explanation:
          'range(1, 5) ketma-ketligi 1, 2, 3, 4 sonlarini hosil qiladi (5 kirmaydi). Shu sababli sikl 4 marta aylanadi va oxirgi qiymat 4 bo‘ladi.',
      },
      {
        id: 'py-5',
        topicTag: 'Lug‘atlar (Dict)',
        difficulty: 'O‘rta',
        question: 'Lug‘atdan (dict) kalit mavjud bo‘lmaganda xatolik (KeyError) bermasdan qiymat olishning xavfsiz usuli qaysi?',
        options: ['talaba["yosh"]', 'talaba.get("yosh")', 'talaba.find("yosh")', 'talaba.read("yosh")'],
        correctIndex: 1,
        hint: 'Agar kalit topilmasa, bu metod sukut bo‘yicha None yoki siz ko‘rsatgan standart qiymatni qaytaradi.',
        explanation:
          'dict.get(kalit, standart_qiymat) metodi kalit topilmasa KeyError xatosini chiqarmaydi, balki None (yoki ikkinchi argumentni) qaytaradi.',
      },
      {
        id: 'py-6',
        topicTag: 'Indekslash',
        difficulty: 'O‘rta',
        question: 'matn = "Salom" bo‘lsa, matn[-1] ifodasi nimani qaytaradi?',
        options: ['"S"', '"a"', '"m"', 'Xatolik (IndexError)'],
        correctIndex: 2,
        hint: 'Pythonda manfiy indekslar satr yoki ro‘yxatning oxiridan boshlab sanaladi.',
        explanation:
          'Pythonda -1 indeksi har doim oxirgi elementni bildiradi. "Salom" satrining oxirgi harfi "m" bo‘lgani uchun natija "m" chiqadi.',
      },
      {
        id: 'py-7',
        topicTag: 'Mantiqiy operatorlar',
        difficulty: 'Oson',
        question: 'Ikkita qiymatning bir-biriga teng ekanligini tekshirish uchun qaysi operator qo‘llaniladi?',
        options: ['=', '==', '===', '!='],
        correctIndex: 1,
        hint: 'Bitta tenglik belgisi qiymat berish (assignment) uchun ishlatiladi, taqqoslash uchun esa ikkita belgi kerak.',
        explanation:
          '"=" o‘zgaruvchiga qiymat biriktiradi, "==" esa ikki qiymat tengligini solishtiradi. "===" operatori Pythonda mavjud emas.',
      },
      {
        id: 'py-8',
        topicTag: 'List Comprehension',
        difficulty: 'Qiyin',
        question: '[x * 2 for x in range(4) if x % 2 == 1] ifodasining natijasi qanday bo‘ladi?',
        options: ['[0, 2, 4, 6]', '[2, 6]', '[1, 3]', '[2, 4, 6]'],
        correctIndex: 1,
        hint: 'Avval range(4) ichidan toq sonlarni (x % 2 == 1) ajratib oling, so‘ng har birini 2 ga ko‘paytiring.',
        explanation:
          'range(4) -> 0, 1, 2, 3. Shartga ko‘ra faqat toq sonlar olinadi: 1 va 3. Har biri 2 ga ko‘paytirilganda [2, 6] ro‘yxati hosil bo‘ladi.',
      },
      {
        id: 'py-9',
        topicTag: 'Xotira va havolalar',
        difficulty: 'Qiyin',
        question: 'a = [1, 2]; b = a; b.append(3) bajarilgandan keyin print(a) ekranga nimani chiqaradi?',
        options: ['[1, 2]', '[1, 2, 3]', '[3]', 'Xatolik beradi'],
        correctIndex: 1,
        hint: 'b = a yozilganda ro‘yxatning nusxasi olinadimi yoki ikkala o‘zgaruvchi bitta obyektga ishora qiladimi?',
        explanation:
          'Pythonda b = a ro‘yxatni nusxalamaydi, balki xuddi shu ro‘yxatga yangi havola (reference) yaratadi. Shuning uchun b o‘zgarsa, a ham [1, 2, 3] ko‘rinishiga o‘tadi. Nusxa olish uchun a.copy() kerak.',
      },
      {
        id: 'py-10',
        topicTag: 'Funksiyalar va *args',
        difficulty: 'Qiyin',
        question: 'Funksiya parametrida *args yozilishi nimani anglatadi?',
        options: [
          'Faqat bitta majburiy argument qabul qilishni',
          'Ixtiyoriy sondagi pozitsion argumentlarni tuple ko‘rinishida qabul qilishni',
          'Faqat lug‘at (dict) turidagi argument qabul qilishni',
          'Funksiyani asinxron qilishni',
        ],
        correctIndex: 1,
        hint: 'Yulduzcha (*) bir nechta nomsiz qiymatlarni bitta to‘plamga yig‘ish imkonini beradi.',
        explanation:
          '*args funksiyaga oldindan noma’lum miqdordagi pozitsion argumentlarni uzatishga imkon beradi va ular funksiya ichida tuple sifatida saqlanadi. Kalit-qiymat argumentlari uchun esa **kwargs ishlatiladi.',
      },
    ],
  },
  {
    id: 'history',
    title: 'O‘zbekiston tarixi',
    badge: 'Tarix',
    keywords: ['tarix', 'o‘zbekiston', 'temur', 'ulug‘bek', 'samarqand', 'buxoro', 'jadid', 'ipak yo‘li', 'mustaqillik'],
    sampleNotes:
      'O‘zbekiston tarixi qadimiy sivilizatsiyalar va Buyuk Ipak yo‘li markazlari — Samarqand, Buxoro va Xiva bilan chambarchas bog‘liq. XIV–XV asrlarda Amir Temur markazlashgan qudratli davlat barpo etgan va Temuriylar Renessansi boshlangan. Mirzo Ulug‘bek Samarqandda rasadxona qurdirib, "Ziji jadidi Ko‘ragoniy" astronomik jadvalini yaratgan. XIX asr oxiri – XX asr boshlarida Mahmudxo‘ja Behbudiy, Abdulla Avloniy kabi jadidlar ma’rifat va zamonaviy ta’lim uchun kurashgan.',
    questions: [
      {
        id: 'his-1',
        topicTag: 'Temuriylar davri',
        difficulty: 'Oson',
        question: 'Amir Temur asos solgan davlatning poytaxti qaysi shahar bo‘lgan?',
        options: ['Buxoro', 'Samarqand', 'Shahrisabz', 'Toshkent'],
        correctIndex: 1,
        hint: 'Ushbu shahar Registon maydoni va Go‘ri Amir maqbarasi bilan mashhur.',
        explanation:
          'Amir Temur 1370-yilda hokimiyatga kelgach, Samarqandni o‘z saltanatining poytaxti etib belgilagan va uni dunyoning eng go‘zal shaharlaridan biriga aylantirgan.',
      },
      {
        id: 'his-2',
        topicTag: 'Ilm-fan va madaniyat',
        difficulty: 'Oson',
        question: 'Samarqandda mashhur rasadxona qurdirib, 1018 ta yulduz jadvalini tuzgan buyuk olim kim?',
        options: ['Abu Rayhon Beruniy', 'Mirzo Ulug‘bek', 'Ahmad al-Farg‘oniy', 'Alisher Navoiy'],
        correctIndex: 1,
        hint: 'U Amir Temurning nabirasi bo‘lib, ham hukmdor, ham buyuk astronom edi.',
        explanation:
          'Mirzo Ulug‘bek (1394–1449) Samarqandda madrasa va rasadxona qurdirgan hamda mashhur "Ziji jadidi Ko‘ragoniy" asarida 1018 ta yulduzning aniq koordinatalarini keltirgan.',
      },
      {
        id: 'his-3',
        topicTag: 'Mustaqillik tarixi',
        difficulty: 'Oson',
        question: 'O‘zbekiston Respublikasining Davlat mustaqilligi qachon e’lon qilingan?',
        options: ['1990-yil 20-iyun', '1991-yil 31-avgust', '1991-yil 8-dekabr', '1992-yil 2-iyul'],
        correctIndex: 1,
        hint: 'Mustaqillik bayrami 1-sentabrda nishonlanadi, e’lon qilinishi esa undan bir kun oldin bo‘lgan.',
        explanation:
          '1991-yil 31-avgust kuni O‘zbekiston Oliy Kengashining navbatdan tashqari sessiyasida Davlat mustaqilligi e’lon qilindi va 1-sentabr Mustaqillik kuni deb belgilandi.',
      },
      {
        id: 'his-4',
        topicTag: 'Jadidchilik harakati',
        difficulty: 'O‘rta',
        question: 'Turkiston jadidchilik harakatining yetakchisi va "Padarkush" dramasining muallifi kim?',
        options: ['Munavvarqori Abdurashidxonov', 'Mahmudxo‘ja Behbudiy', 'Abdulla Qodiriy', 'Fitrat'],
        correctIndex: 1,
        hint: 'U samarqandlik ma’rifatparvar bo‘lib, o‘zbek dramaturgiyasining ilk namunasini yaratgan.',
        explanation:
          'Mahmudxo‘ja Behbudiy Turkiston jadidchilik harakatining asoschisi sifatida tanilgan. Uning 1911-yilda yozilgan "Padarkush" pyesasi o‘zbek milliy teatri boshlanishiga turtki bo‘lgan.',
      },
      {
        id: 'his-5',
        topicTag: 'Qadimgi tamaddun',
        difficulty: 'O‘rta',
        question: 'Sharq va G‘arbni bog‘lagan qadimgi savdo-madaniy yo‘l tarixda qanday nomlanadi?',
        options: ['Katta Xuroson yo‘li', 'Buyuk Ipak yo‘li', 'Ziravorlar yo‘li', 'Movarounnahr karvoni'],
        correctIndex: 1,
        hint: 'Bu yo‘lning nomi Xitoydan olib chiqilgan eng qimmatbaho mato nomidan kelib chiqqan.',
        explanation:
          'Buyuk Ipak yo‘li miloddan avvalgi II asrdan XVI asrgacha Xitoyni O‘rta Osiyo orqali O‘rta yer dengizi va Yevropa bilan bog‘lagan eng muhim savdo tarmog‘i bo‘lgan.',
      },
      {
        id: 'his-6',
        topicTag: 'Davlatchilik tarixi',
        difficulty: 'O‘rta',
        question: 'IX–X asrlarda Movarounnahr va Xurosonda hukmronlik qilgan, poytaxti Buxoro bo‘lgan sulola qaysi?',
        options: ['Qoraxoniylar', 'Somoniylar', 'Xorazmshohlar', 'Shayboniylar'],
        correctIndex: 1,
        hint: 'Ismoil Somoniy bu sulolaning eng mashhur hukmdoridir.',
        explanation:
          'Somoniylar davlati (875–999) markazi Buxoro bo‘lib, bu davrda ilm-fan, adabiyot va shaharsozlik jadal rivojlangan (Ibn Sino, Rudakiy kabi allomalar yetishib chiqqan).',
      },
      {
        id: 'his-7',
        topicTag: 'Konstitutsiya va ramzlar',
        difficulty: 'Oson',
        question: 'O‘zbekiston Respublikasi Konstitutsiyasi qaysi sanada qabul qilingan?',
        options: ['1991-yil 18-noyabr', '1992-yil 8-dekabr', '1992-yil 2-iyul', '1991-yil 1-sentabr'],
        correctIndex: 1,
        hint: 'Har yili dekabr oyining 8-sanasida ushbu kun bayram sifatida nishonlanadi.',
        explanation:
          'O‘zbekiston Respublikasining Konstitutsiyasi 1992-yil 8-dekabrda Oliy Kengashning XI sessiyasida qabul qilingan. (1991-yil 18-noyabrda esa Davlat bayrog‘i qabul qilingan).',
      },
      {
        id: 'his-8',
        topicTag: 'Birinchi Renessans',
        difficulty: 'Qiyin',
        question: 'Bag‘doddagi "Bayt ul-hikma" (Donishmandlar uyi)da faoliyat yuritgan va "Al-jabr val-muqobala" asarini yozgan alloma kim?',
        options: ['Abu Nasr Forobiy', 'Muhammad ibn Muso al-Xorazmiy', 'Abu Ali ibn Sino', 'Imom al-Buxoriy'],
        correctIndex: 1,
        hint: '"Algebra" va "algoritm" atamalari aynan shu olimning asari va ismiga borib taqaladi.',
        explanation:
          'Muhammad ibn Muso al-Xorazmiy algebra fanining asoschisi hisoblanadi. Uning "Al-jabr" asaridan "algebra", lotinlashtirilgan ismidan esa "algoritm" atamasi kelib chiqqan.',
      },
      {
        id: 'his-9',
        topicTag: 'Xonliklar davri',
        difficulty: 'Qiyin',
        question: 'XVIII asr boshlarida Farg‘ona vodiysida tashkil topgan xonlikning markazi qaysi shahar bo‘lgan?',
        options: ['Namangan', 'Qo‘qon', 'Andijon', 'Marg‘ilon'],
        correctIndex: 1,
        hint: 'Xonlikning nomi ham aynan shu shahar nomi bilan atalgan.',
        explanation:
          '1709-yilda Shohruxbiy asos solgan Qo‘qon xonligining poytaxti Qo‘qon shahri bo‘lgan va u XIX asrning birinchi yarmida Farg‘ona hamda Toshkent hududlarini birlashtirgan.',
      },
      {
        id: 'his-10',
        topicTag: 'Madaniy meros',
        difficulty: 'Qiyin',
        question: '1990-yilda YUNESKOning Jahon merosi ro‘yxatiga O‘zbekistondan birinchi bo‘lib kiritilgan tarixiy majmua qaysi?',
        options: ['Samarqand — Registon', 'Xiva — Ichan qal’a', 'Buxoro tarixiy markazi', 'Shahrisabz markazi'],
        correctIndex: 1,
        hint: 'Bu majmua Xorazm viloyatida joylashgan bo‘lib, ochiq osmon ostidagi muzey-shahar sanaladi.',
        explanation:
          'Xivadagi Ichan qal’a majmuasi 1990-yilda Markaziy Osiyoda birinchilardan bo‘lib YUNESKOning Butunjahon merosi ro‘yxatiga kiritilgan.',
      },
    ],
  },
  {
    id: 'biology',
    title: 'Biologiya: Hujayra',
    badge: 'Biologiya',
    keywords: ['biologiya', 'hujayra', 'mitoxondriya', 'yadro', 'dnk', 'ribosoma', 'xloroplast', 'atf', 'membrana'],
    sampleNotes:
      'Hujayra — barcha tirik organizmlarning eng kichik tuzilish va funksional birligi. Eukariot hujayrada genetik ma’lumot (DNK) yadroda saqlanadi. Mitoxondriya hujayraning energiya stansiyasi bo‘lib, ATF sintezlaydi. Ribosomalar oqsil sintezida ishtirok etadi. O‘simlik hujayralarida fotosintez jarayonini amalga oshiruvchi xloroplastlar hamda qattiq sellyuloza devori mavjud.',
    questions: [
      {
        id: 'bio-1',
        topicTag: 'Organoidlar',
        difficulty: 'Oson',
        question: 'Qaysi organoid hujayraning "energiya stansiyasi" deb ataladi va ATF ishlab chiqaradi?',
        options: ['Ribosoma', 'Mitoxondriya', 'Golji apparati', 'Lizosoma'],
        correctIndex: 1,
        hint: 'U ikki qavatli membranaga ega bo‘lib, ichki qavatida kristalar joylashgan.',
        explanation:
          'Mitoxondriya kislorodli nafas olish orqali ozuqa moddalarini parchalab, hujayra uchun asosiy energiya manbai — ATF (adenozintrifosfat) molekulalarini sintezlaydi.',
      },
      {
        id: 'bio-2',
        topicTag: 'Genetik ma’lumot',
        difficulty: 'Oson',
        question: 'Eukariot hujayrada asosiy genetik ma’lumot (DNK) qayerda saqlanadi?',
        options: ['Sitoplazmada', 'Yadroda', 'Vakuolada', 'Hujayra devorida'],
        correctIndex: 1,
        hint: 'Bu tuzilma hujayraning boshqaruv markazi hisoblanadi.',
        explanation:
          'Eukariot (yadroga ega) hujayralarda DNK asosan yadro ichida xromosomalar shaklida joylashadi va irsiy belgilarning saqlanishi hamda uzatilishini ta’minlaydi.',
      },
      {
        id: 'bio-3',
        topicTag: 'Oqsil sintezi',
        difficulty: 'Oson',
        question: 'Hujayrada oqsil (protein) sintezi bevosita qaysi organoidda amalga oshadi?',
        options: ['Ribosoma', 'Xloroplast', 'Sentriola', 'Peroksisoma'],
        correctIndex: 0,
        hint: 'Ular juda mayda membranasiz tuzilmalar bo‘lib, i-RNK ma’lumotini o‘qiydi.',
        explanation:
          'Ribosomalar aminokislotalarni o‘zaro bog‘lab, i-RNK dagi genetik kod asosida oqsil molekulalarini sintezlaydi.',
      },
      {
        id: 'bio-4',
        topicTag: 'O‘simlik va hayvon hujayrasi',
        difficulty: 'O‘rta',
        question: 'Quyidagilardan qaysi biri faqat o‘simlik hujayrasiga xos bo‘lib, hayvon hujayrasida uchramaydi?',
        options: ['Mitoxondriya', 'Xloroplast', 'Plazmatik membrana', 'Endoplazmatik to‘r'],
        correctIndex: 1,
        hint: 'Bu organoid quyosh nuri yordamida fotosintez jarayonini bajaradi.',
        explanation:
          'Xloroplastlar yashil xlorofill pigmentini saqlaydi va o‘simliklarda fotosintez orqali organik modda hosil qiladi. Hayvon hujayralarida xloroplast ham, sellyuloza hujayra devori ham bo‘lmaydi.',
      },
      {
        id: 'bio-5',
        topicTag: 'Prokariotlar',
        difficulty: 'O‘rta',
        question: 'Prokariot hujayralarning (masalan, bakteriyalarning) eukariotlardan asosiy farqi nimada?',
        options: [
          'Ularda ribosomalar umuman bo‘lmaydi',
          'Ularda membrana bilan o‘ralgan shakllangan yadro bo‘lmaydi',
          'Ular DNK saqlamaydi',
          'Ularda plazmatik membrana mavjud emas',
        ],
        correctIndex: 1,
        hint: '"Pro" — oldin, "karion" — yadro degan ma’noni bildiradi.',
        explanation:
          'Prokariot hujayralarda DNK sitoplazmaning nukleoid sohasida erkin joylashadi, ya’ni haqiqiy yadro qobig‘i bo‘lmaydi. Shuningdek, ularda membranali organoidlar (mitoxondriya, Golji) ham yo‘q.',
      },
      {
        id: 'bio-6',
        topicTag: 'Hujayra membranasi',
        difficulty: 'O‘rta',
        question: 'Plazmatik membrananing asosiy strukturaviy negizini qaysi moddalar tashkil qiladi?',
        options: [
          'Faqat nuklein kislotalar',
          'Fosfolipid qo‘sh qavati va oqsillar',
          'Sellyuloza va kraxmal',
          'Faqat mineral tuzlar',
        ],
        correctIndex: 1,
        hint: 'Suyuq-mozaika modeli ikki qavatli yog‘simon qatlam va unga botgan oqsil kanallaridan iborat.',
        explanation:
          'Hujayra membranasi fosfolipidlarning qo‘sh qavatidan (bisloy) va uning ichiga joylashgan transport hamda retseptor oqsillardan tashkil topgan bo‘lib, tanlab o‘tkazuvchanlik xususiyatiga ega.',
      },
      {
        id: 'bio-7',
        topicTag: 'Hujayra hazmi',
        difficulty: 'Oson',
        question: 'Hujayra ichidagi eskirgan organoidlar va yot zarralarni parchalovchi fermentlarga boy organoid qaysi?',
        options: ['Lizosoma', 'Ribosoma', 'Yadrocha', 'Sitoplazma'],
        correctIndex: 0,
        hint: 'Yunoncha "lisis" so‘zi "erish, parchalanish" ma’nosini beradi.',
        explanation:
          'Lizosomalar tarkibida gidrolitik fermentlar bo‘lib, hujayra ichidagi ozuqa zarralarini hazm qilish va zararlangan qismlarni parchalash (avtoliz) vazifasini bajaradi.',
      },
      {
        id: 'bio-8',
        topicTag: 'Hujayra bo‘linishi',
        difficulty: 'Qiyin',
        question: 'Mitoz bo‘linish natijasida bitta diploid (2n) ona hujayradan nechta va qanday qiz hujayra hosil bo‘ladi?',
        options: [
          '4 ta gaploid (n) hujayra',
          '2 ta diploid (2n) bir xil hujayra',
          '2 ta gaploid (n) hujayra',
          '4 ta diploid (2n) hujayra',
        ],
        correctIndex: 1,
        hint: 'Mitoz somatik (tana) hujayralar ko‘payish usuli bo‘lib, xromosomalar sonini o‘zgartirmaydi.',
        explanation:
          'Mitozda bitta 2n hujayradan genetik jihatdan aynan o‘xshash 2 ta 2n qiz hujayra hosil bo‘ladi. 4 ta gaploid (n) hujayra esa jinsiy hujayralar hosil bo‘ladigan meyoz jarayonida yuzaga keladi.',
      },
      {
        id: 'bio-9',
        topicTag: 'Transport jarayonlari',
        difficulty: 'Qiyin',
        question: 'Moddalarning membrana orqali konsentratsiya gradientiga qarshi (energiya sarflab) tashilishi qanday ataladi?',
        options: ['Oddiy diffuziya', 'Osmos', 'Aktiv transport', 'Yengillashtirilgan diffuziya'],
        correctIndex: 2,
        hint: 'Bunda modda kam joydan ko‘p joyga o‘tadi va albatta ATF sarflanadi.',
        explanation:
          'Aktiv transport moddalarni konsentratsiyasi past muhitdan yuqori muhitga ATF energiyasi hisobiga o‘tkazadi (masalan, natriy-kaliy nasosi). Diffuziya va osmos esa energiyasiz — passiv kechadi.',
      },
      {
        id: 'bio-10',
        topicTag: 'Sitoplazmatik meros',
        difficulty: 'Qiyin',
        question: 'Hayvon hujayrasida yadrodan tashqari yana qaysi organoid o‘zining mustaqil halqasimon DNK siga ega?',
        options: ['Golji apparati', 'Mitoxondriya', 'Lizosoma', 'Sentriola'],
        correctIndex: 1,
        hint: 'Endosimbioz nazariyasiga ko‘ra, bu organoid qadimda mustaqil bakteriya bo‘lgan.',
        explanation:
          'Mitoxondriyalar o‘z DNK siga va 70S ribosomalariga ega bo‘lib, hujayra ichida mustaqil bo‘lina oladi. O‘simliklarda xloroplastlar ham shunday xususiyatga ega.',
      },
    ],
  },
];
