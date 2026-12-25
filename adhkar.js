// Reference-linked reading selections. A null count means the cited report
// does not specify a repetition count. Day/night reports are identified below.
const SalatiAdhkar = [
  {
    key:"ikhlas", title:["سورة الإخلاص","Al-Ikhlâs","Surah Al-Ikhlas"], count:3,
    source:"القرآن الكريم · الإخلاص 112", url:"https://quran.com/112",
    countSource:"https://sunnah.com/abudawud:5082",
    verses:["قُلْ هُوَ اللَّهُ أَحَدٌ","اللَّهُ الصَّمَدُ","لَمْ يَلِدْ وَلَمْ يُولَدْ","وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ"]
  },
  {
    key:"falaq", title:["سورة الفلق","Al-Falaq","Surah Al-Falaq"], count:3,
    source:"القرآن الكريم · الفلق 113", url:"https://quran.com/113",
    countSource:"https://sunnah.com/abudawud:5082",
    verses:["قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ","مِن شَرِّ مَا خَلَقَ","وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ","وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ","وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ"]
  },
  {
    key:"nas", title:["سورة الناس","An-Nâs","Surah An-Nas"], count:3,
    source:"القرآن الكريم · الناس 114", url:"https://quran.com/114",
    countSource:"https://sunnah.com/abudawud:5082",
    verses:["قُلْ أَعُوذُ بِرَبِّ النَّاسِ","مَلِكِ النَّاسِ","إِلَٰهِ النَّاسِ","مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ","الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ","مِنَ الْجِنَّةِ وَالنَّاسِ"]
  },
  {
    key:"periodDua", title:["دعاء الصباح والمساء","Invocation du matin et du soir","Morning and evening supplication"], count:null,
    sourceMorning:"سنن أبي داود · 5068", sourceEvening:"سنن ابن ماجه · 3868",
    urlMorning:"https://sunnah.com/abudawud:5068", urlEvening:"https://sunnah.com/ibnmajah:3868",
    morning:"اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ",
    evening:"اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ"
  },
  {
    key:"bismillah", title:["بسم الله الذي لا يضر","Bismillah alladhî lâ yadurr","Bismillah alladhi la yadurr"], count:3,
    source:"سنن أبي داود · 5088", url:"https://sunnah.com/abudawud:5088",
    text:"بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ، وَهُوَ السَّمِيعُ الْعَلِيمُ"
  },
  {
    key:"tasbih", title:["سبحان الله وبحمده","Subhân Allâh wa bihamdih","Subhan Allah wa bihamdih"], count:100,
    source:"صحيح مسلم · 2692", url:"https://sunnah.com/muslim:2692",
    text:"سُبْحَانَ اللَّهِ وَبِحَمْدِهِ"
  },
  {
    key:"sayyid", title:["سيد الاستغفار","La meilleure demande de pardon","Sayyid al-Istighfar"], count:null,
    source:"صحيح البخاري · 6306", url:"https://sunnah.com/bukhari:6306",
    text:"اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ وَأَبُوءُ لَكَ بِذَنْبِي، فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ"
  },
  {
    key:"refuge", title:["الاستعاذة من شر النفس والشيطان","Protection contre le mal","Seeking refuge"], count:null,
    source:"سنن أبي داود · 5067", url:"https://sunnah.com/abudawud:5067",
    text:"اللَّهُمَّ فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، عَالِمَ الْغَيْبِ وَالشَّهَادَةِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي وَشَرِّ الشَّيْطَانِ وَشِرْكِهِ"
  },
  {
    key:"afiya", title:["دعاء العفو والعافية","Demande de pardon et de protection","Pardon and well-being"], count:null,
    source:"سنن أبي داود · 5074", url:"https://sunnah.com/abudawud:5074",
    text:"اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ وَمِنْ خَلْفِي وَعَنْ يَمِينِي وَعَنْ شِمَالِي وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي"
  },
  {
    key:"tahlil", title:["التهليل","Tahlîl","Tahlil"], count:null,
    source:"سنن أبي داود · 5077", url:"https://sunnah.com/abudawud:5077",
    text:"لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ"
  },
  {
    key:"health", title:["دعاء العافية في البدن والسمع والبصر","Santé, ouïe et vue","Well-being of body, hearing and sight"], count:3,
    source:"سنن أبي داود · 5090", url:"https://sunnah.com/abudawud:5090",
    text:"اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ"
  },
  {
    key:"poverty", title:["الاستعاذة من الكفر والفقر وعذاب القبر","Protection contre la pauvreté et le châtiment","Protection from disbelief, poverty and grave punishment"], count:3,
    source:"سنن أبي داود · 5090 (رواية عباس)", url:"https://sunnah.com/abudawud:5090",
    text:"اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ وَالْفَقْرِ، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لَا إِلَهَ إِلَّا أَنْتَ"
  },
  {
    key:"great", title:["سبحان الله العظيم وبحمده","Gloire à Allah le Très Grand","Subhan Allah al-Azim"], count:100,
    source:"سنن أبي داود · 5091", url:"https://sunnah.com/abudawud:5091",
    text:"سُبْحَانَ اللَّهِ الْعَظِيمِ وَبِحَمْدِهِ"
  },
  {
    key:"night", title:["دعاء المساء وطلب الخير","Invocation du soir","Evening supplication for good"], count:null, only:"evening",
    source:"صحيح مسلم · 2723 أ", url:"https://sunnah.com/muslim:2723a",
    text:"أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، اللَّهُمَّ أَسْأَلُكَ خَيْرَ هَذِهِ اللَّيْلَةِ وَأَعُوذُ بِكَ مِنْ شَرِّ هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ"
  },
  {
    key:"day", title:["دعاء الصباح وطلب الخير","Invocation du matin","Morning supplication for good"], count:null, only:"morning",
    source:"صحيح مسلم · 2723 ب", url:"https://sunnah.com/muslim:2723b",
    text:"أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابِ الْقَبْرِ"
  }
];
