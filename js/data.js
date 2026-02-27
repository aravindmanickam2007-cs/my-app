const appData = {
  diseases: [
    { id: 'cold', icon: '❄️', herbs: ['tulsi', 'lemon', 'ginger'] },
    { id: 'fever', icon: '🌡️', herbs: ['nilavembu', 'notchi', 'tulsi'] },
    { id: 'cough', icon: '😷', herbs: ['adathodai', 'thuthuvalai', 'tulsi'] },
    { id: 'headache', icon: '🤕', herbs: ['thumbai', 'notchi', 'ginger'] },
    { id: 'stomach', icon: '🤢', herbs: ['pirandai', 'ajwain', 'ginger'] },
    { id: 'sorethroat', icon: '🗣️', herbs: ['tulsi', 'ginger'] },
    { id: 'bodypain', icon: '💪', herbs: ['ginger', 'tulsi'] },
    { id: 'indigestion', icon: '🫃', herbs: ['ajwain', 'ginger'] },
    { id: 'vomiting', icon: '🤮', herbs: ['ginger', 'tulsi'] },
    { id: 'diarrhea', icon: '💧', herbs: ['pirandai', 'ajwain'] },
    { id: 'skinitching', icon: '🩹', herbs: ['neem', 'tulsi'] },
    { id: 'toothache', icon: '🦷', herbs: ['clove', 'neem'] },
    { id: 'eyeirritation', icon: '👁️', herbs: ['tulsi', 'neem'] },
    { id: 'bloodpressure', icon: '💓', herbs: ['tulsi', 'ginger'] },
    { id: 'asthma', icon: '😮‍💨', herbs: ['adathodai', 'thuthuvalai', 'tulsi'] },
    { id: 'allergy', icon: '🤧', herbs: ['tulsi', 'neem', 'ginger'] },
    { id: 'dengue', icon: '🦟', herbs: ['nilavembu', 'tulsi', 'ginger'] },
    { id: 'malaria', icon: '🌴', herbs: ['nilavembu', 'tulsi'] },
    { id: 'chikungunya', icon: '😫', herbs: ['nilavembu', 'tulsi', 'ginger'] },
    { id: 'typhoid', icon: '🔴', herbs: ['nilavembu', 'tulsi'] },
    { id: 'jaundice', icon: '🟡', herbs: ['tulsi', 'ginger'] },
    { id: 'diabetes', icon: '🩸', herbs: ['tulsi', 'ginger', 'neem'] },
    { id: 'constipation', icon: '🪨', herbs: ['pirandai', 'ajwain'] },
    { id: 'acidity', icon: '🔥', herbs: ['ajwain', 'ginger'] },
    { id: 'gas', icon: '💨', herbs: ['ajwain', 'pirandai'] },
    { id: 'piles', icon: '😣', herbs: ['neem', 'pirandai'] },
    { id: 'worms', icon: '🪱', herbs: ['neem', 'ajwain'] },
    { id: 'urinary', icon: '🚽', herbs: ['neem', 'tulsi'] },
    { id: 'kidneystone', icon: '🪨', herbs: ['ajwain', 'ginger'] },
    { id: 'liver', icon: '🫘', herbs: ['tulsi', 'neem'] },
    { id: 'heartburn', icon: '❤️‍🔥', herbs: ['ajwain', 'ginger'] },
    { id: 'migraine', icon: '🌀', herbs: ['thumbai', 'ginger'] },
    { id: 'anemia', icon: '😴', herbs: ['tulsi', 'ginger'] },
    { id: 'fatigue', icon: '🥱', herbs: ['ginger', 'tulsi'] },
    { id: 'insomnia', icon: '🌙', herbs: ['tulsi', 'ginger'] },
    { id: 'anxiety', icon: '😰', herbs: ['tulsi', 'notchi'] },
    { id: 'depression', icon: '😔', herbs: ['tulsi', 'ginger'] },
    { id: 'backpain', icon: '🔙', herbs: ['ginger', 'pirandai'] },
    { id: 'arthritis', icon: '🦴', herbs: ['ginger', 'pirandai'] },
    { id: 'diabeticwounds', icon: '🩹', herbs: ['neem', 'turmeric'] },
    { id: 'skineczema', icon: '🟤', herbs: ['neem', 'tulsi'] },
    { id: 'skinrashes', icon: '🔴', herbs: ['neem', 'tulsi'] },
    { id: 'acne', icon: '�痤', herbs: ['neem', 'tulsi'] },
    { id: 'hairfall', icon: '💇', herbs: ['neem', 'tulsi'] },
    { id: 'dandruff', icon: '💨', herbs: ['neem'] },
    { id: 'earpain', icon: '👂', herbs: ['neem', 'ginger'] },
    { id: 'nosebleed', icon: '🩸', herbs: ['tulsi'] },
    { id: 'mouthulcer', icon: '👄', herbs: ['tulsi', 'neem'] },
    { id: 'badbreath', icon: '😶', herbs: ['neem', 'clove'] },
    { id: 'snoring', icon: '😴', herbs: ['tulsi', 'notchi'] },
    { id: 'motion', icon: '🚶', herbs: ['ginger', 'ajwain'] },
    { id: 'sneezing', icon: '🤧', herbs: ['tulsi', 'blackpepper'] },
    { id: 'nasalcongestion', icon: '👃', herbs: ['tulsi', 'ginger'] },
    { id: 'drycough', icon: '😤', herbs: ['licorice', 'ginger'] },
    { id: 'wetcough', icon: '😷', herbs: ['adathodai', 'tulsi'] },
    { id: 'nausea', icon: '🤢', herbs: ['ginger', 'lemon'] },
    { id: 'mildvomiting', icon: '🤮', herbs: ['cardamom', 'ginger'] },
    { id: 'gasproblem', icon: '💨', herbs: ['ajwain', 'hing'] },
    { id: 'bloating', icon: '🫃', herbs: ['fennel', 'ajwain'] },
    { id: 'lossappetite', icon: '🍽️', herbs: ['ginger', 'lemon'] },
    { id: 'excessthist', icon: '🥤', herbs: ['coriander'] },
    { id: 'heatrash', icon: '🥵', herbs: ['sandalwood', 'aloevera'] },
    { id: 'sunburn', icon: '☀️', herbs: ['aloevera'] },
    { id: 'dryskin', icon: '🧴', herbs: ['coconutoil'] },
    { id: 'oilyskin', icon: '💧', herbs: ['neem', 'aloevera'] },
    { id: 'minorcuts', icon: '🩸', herbs: ['turmeric'] },
    { id: 'minorburns', icon: '🔥', herbs: ['aloevera'] },
    { id: 'footcracks', icon: '🦶', herbs: ['castoroil'] },
    { id: 'legcramps', icon: '🦵', herbs: ['dashamoola', 'ginger'] },
    { id: 'musclestiffness', icon: '💪', herbs: ['ginger', 'dashamoola'] },
    { id: 'eyedryness', icon: '👁️', herbs: ['triphala'] },
    { id: 'wateryeyes', icon: '💧', herbs: ['rosewater'] },
    { id: 'mouthdryness', icon: '👄', herbs: ['licorice'] },
    { id: 'tongueulcer', icon: '👅', herbs: ['honey'] },
    { id: 'hiccups', icon: '😤', herbs: ['ginger'] },
    { id: 'excesssweating', icon: '💦', herbs: ['coriander'] },
    { id: 'bodyodor', icon: '😷', herbs: ['neem'] },
    { id: 'handtremor', icon: '🤚', herbs: ['brahmi'] },
    { id: 'milddizziness', icon: '😵', herbs: ['ginger'] },
    { id: 'mildfatigue', icon: '🥱', herbs: ['amla'] },
    { id: 'lowenergy', icon: '🔋', herbs: ['ashwagandha', 'amla'] },
    { id: 'crackedlips', icon: '👄', herbs: ['ghee'] },
    { id: 'drymouthulcer', icon: '👄', herbs: ['coconutoil'] },
    { id: 'nailweakness', icon: '💅', herbs: ['amla'] },
    { id: 'hairdryness', icon: '💇', herbs: ['coconutoil'] },
    { id: 'mildhairgreying', icon: '🧑‍🦳', herbs: ['bhringraj'] },
    { id: 'throatdryness', icon: '🗣️', herbs: ['licorice'] },
    { id: 'seasonalallergy', icon: '🤧', herbs: ['neem', 'tulsi'] },
    { id: 'coldhandsfeet', icon: '❄️', herbs: ['ginger'] },
    { id: 'mildchestcongestion', icon: '🫁', herbs: ['tulsi'] },
    { id: 'nosedryness', icon: '👃', herbs: ['ghee'] },
    { id: 'frequentyawning', icon: '🥱', herbs: ['ashwagandha'] },
    { id: 'mildpalpitations', icon: '💓', herbs: ['arjuna'] },
    { id: 'mildconstipationkids', icon: '🧒', herbs: ['castoroil'] },
    { id: 'teethingdiscomfort', icon: '👶', herbs: ['licorice'] },
    { id: 'mildcoldchildren', icon: '👶', herbs: ['tulsi'] },
    { id: 'generalbodypain', icon: '😣', herbs: ['dashamoola'] }
  ],
  herbs: {
    tulsi: {
      name: { en: 'Holy Basil (Tulsi)', ta: 'துளசி' },
      scientific: 'Ocimum sanctum',
      image: '🌿',
      benefits: {
        en: 'Helps clear cold, cough, and fever. Good for breathing problems.',
        ta: 'தடிப்பு, இருமல், காய்ச்சலை போக்க உதவுகிறது. சுவாசப் பிரச்சனைகளுக்கு நல்லது.'
      },
      preparation: {
        en: 'Crush 5-6 fresh Tulsi leaves. Mix with 1 spoon honey. Take this mixture twice a day.',
        ta: '5-6 புதிய துளசி இலைகளை பிசைந்து, 1 சுட்டை தேனுடன் கலந்து, நாள் இரு முறை எடுத்துக்கொள்ளவும்.'
      },
      usage: {
        en: '5-6 leaves, twice daily',
        ta: 'இலைகள் 5-6, நாள் இரு முறை'
      },
      warning: {
        en: 'Do not take if pregnant. Consult doctor if symptoms persist.',
        ta: 'கர்ப்பிணியாக இருந்தால் எடுத்துக்கொள்ள வேண்டாம். அறிகுறி தொடர்ந்தால் மருத்துவரை அணுகவும்.'
      }
    },
    nilavembu: {
      name: { en: 'Andrographis (Nilavembu)', ta: 'நிலவேம்பு' },
      scientific: 'Andrographis paniculata',
      image: '🌱',
      benefits: {
        en: 'Very effective for fever, cold, and body pain. Boosts immunity.',
        ta: 'காய்ச்சல், தடிப்பு, உடல் வலிக்கு மிகவும் பயனுள்ளதாகும். நோய் எதிர்ப்பு சக்தியை அதிகரிக்கிறது.'
      },
      preparation: {
        en: 'Take 1 spoon Nilavembu powder with warm water. Or boil leaves in water, drink the decoction.',
        ta: '1 சுட்டை நிலாவெம்பு பொடியை சுடுதண்ணியுடன் எடுத்துக்கொள்ளவும். அல்லது இலைகளை தண்ணீரில் கொதிக்க வைத்துக் குடிக்கவும்.'
      },
      usage: {
        en: '1 spoon powder or 1 cup decoction, once daily',
        ta: '1 சுட்டை பொடி அல்லது 1 கப் கஷோதி, நாள் ஒரு முறை'
      },
      warning: {
        en: 'Very bitter taste. Do not take for more than 7 days. Not for pregnant women.',
        ta: 'மிகக் கசப்பான சுவை. 7 நாட்களுக்கு மேல் எடுத்துக்கொள்ள வேண்டாம். கர்ப்பிணிகளுக்கு உகந்ததல்ல.'
      }
    },
    notchi: {
      name: { en: 'Vitex (Notchi)', ta: 'நொச்சி' },
      scientific: 'Vitex negundo',
      image: '🌳',
      benefits: {
        en: 'Good for headache, fever, cold, and body pain. Reduces swelling.',
        ta: 'தலைவலி, காய்ச்சல், தடிப்பு, உடல் வலிக்கு நல்லது. வீக்கத்தை குறைக்கிறது.'
      },
      preparation: {
        en: 'Boil a handful of Notchi leaves in water. Inhale the steam or drink the water.',
        ta: 'கைப்பிடி அளவு நோச்சி இலைகளை தண்ணீரில் கொதிக்க வைக்கவும். நீரை குடிக்கவும் அல்லது steam ஐ inhale செய்யவும்.'
      },
      usage: {
        en: 'Steam inhale 5-10 mins, or drink 1/2 cup decoction',
        ta: 'steam inhale 5-10 நிமிடங்கள், அல்லது 1/2 கப் கஷோதி குடி'
      },
      warning: {
        en: 'Pregnant women should avoid. Not for children under 5.',
        ta: 'கர்ப்பிணியாக இருக்கும் போது தவிர்க்கவும். 5 வயதுக்கு கீழ் குழந்தைகளுக்கு உகந்ததல்ல.'
      }
    },
    adathodai: {
      name: { en: 'Adulsa (Adathodai)', ta: 'அதாத்தோடை' },
      scientific: 'Adhatoda vasica',
      image: '🌿',
      benefits: {
        en: 'Best for cough and cold. Clears phlegm from chest.',
        ta: 'இருமல் மற்றும் தடிப்புக்கு மிகச்சிறந்தது. மார்பில் உள்ள கபத்தை அகற்றுகிறது.'
      },
      preparation: {
        en: 'Crush fresh leaves, extract juice. Mix 1 spoon juice with honey. Take twice a day.',
        ta: 'இலைகளை பிசைந்து சாறு எடுக்கவும். 1 சுட்டை சாறு தேனுடன் கலக்கவும். நாள் இரு முறை எடுத்துக்கொள்ளவும்.'
      },
      usage: {
        en: '1 spoon leaf juice with honey, twice daily',
        ta: '1 சுட்டை இலைசாறு தேனுடன், நாள் இரு முறை'
      },
      warning: {
        en: 'Do not take on empty stomach. Not for pregnant women.',
        ta: 'வெறு வயிற்றில் எடுத்துக்கொள்ள வேண்டாம். கர்ப்பிணிகளுக்கு உகந்ததல்ல.'
      }
    },
    thuthuvalai: {
      name: { en: 'Climbing Brinjal (Thuthuvalai)', ta: 'துனுவலை' },
      scientific: 'Solanum trilobatum',
      image: '🍆',
      benefits: {
        en: 'Effective for chronic cough, cold, and asthma. Clears throat.',
        ta: 'தீவிர இருமல், தடிப்பு, ஆஸ்மாவுக்கு பயனுள்ளது. தொண்டைத் தெளிவாக்குகிறது.'
      },
      preparation: {
        en: 'Roast unripe fruits in sesame oil. Eat 2-3 fruits daily. Or make curry.',
        ta: 'முழுமையாக பழுக்காத பழுக்களை எள் எண்ணெயில் வதக்கவும். நாள் 2-3 பழுக்களை சாப்பிடவம். அல்லது குருமா செய்யவும்.'
      },
      usage: {
        en: '2-3 roasted fruits daily',
        ta: 'நாள் 2-3 வதக்கிய பழுக்கள்'
      },
      warning: {
        en: 'Do not eat raw. Consult doctor if cough persists more than a week.',
        ta: 'பச்சையாக சாப்பிட வேண்டாம். இருமல் ஒரு வாரத்துக்கு மேல் தொடர்ந்தால் மருத்துவரை அணுகவும்.'
      }
    },
    thumbai: {
      name: { en: 'Leucas (Thumbai)', ta: 'தும்பை' },
      scientific: 'Leucas aspera',
      image: '🌸',
      benefits: {
        en: 'Relieves headache and fever. Good for toothache too.',
        ta: 'தலைவலி மற்றும் காய்ச்சலை போக்குகிறது. பல் வலிக்கும் நல்லது.'
      },
      preparation: {
        en: 'Boil a handful of Thumbai leaves in water. Inhale steam for 5-10 minutes.',
        ta: 'கைப்பிடி அளவு தும்பை இலைகளை தண்ணீரில் கொதிக்க வைக்கவம். steam ஐ 5-10 நிமிடங்கள் inhale செய்யவும்.'
      },
      usage: {
        en: 'Steam inhale 5-10 minutes',
        ta: 'steam inhale 5-10 நிமிடங்கள்'
      },
      warning: {
        en: 'Do not apply directly on skin. Use only as directed.',
        ta: 'நேரடியாக தோலில் போட வேண்டாம. முறைப்படி மட்டுமே பயன்படுத்தவும்.'
      }
    },
    ginger: {
      name: { en: 'Ginger (Inji)', ta: 'இஞ்சி' },
      scientific: 'Zingiber officinale',
      image: '🫚',
      benefits: {
        en: 'Helps cold, cough, headache, and digestion. Reduces nausea.',
        ta: 'தடிப்பு, இருமல், தலைவலி, சீரணத்துக்கு உதவுகிறது. குமட்டலை குறைக்கிறது.'
      },
      preparation: {
        en: 'Crush small piece of fresh ginger. Boil in water for 5 mins. Add lemon and honey.',
        ta: 'சிறிய துண்டு இஞ்சியை பிசைந்து 5 நிமிடம் தண்ணீரில் கொதிக்க வைக்கவம். எலுமிச்சை மற்றும் தேன் சேர்க்கவம்.'
      },
      usage: {
        en: '1 cup ginger tea, 2-3 times daily',
        ta: '1 கப் இஞ்சி தேநீர், நாள் 2-3 முறை'
      },
      warning: {
        en: 'Do not take in excess. May cause heartburn.',
        ta: 'மிதமாக எடுத்துக்கொள்ளவும். இதயம் எரிதல் ஏற்படலாம.'
      }
    },
    lemon: {
      name: { en: 'Lemon (Elumitchai)', ta: 'எலுமிச்சை' },
      scientific: 'Citrus aurantifolia',
      image: '🍋',
      benefits: {
        en: 'Good for cold, fever, sore throat. Boosts immunity.',
        ta: 'தடிப்பு, காய்ச்சல், தொண்டை வலிக்கு நல்லது. நோய் எதிர்ப்பு சக்தியை அதிகரிக்கிறது.'
      },
      preparation: {
        en: 'Squeeze juice of half lemon in warm water. Add honey if needed.',
        ta: 'அரை எலுமிச்சையின் சாற்றை சுடுதண்ணியுடன் பிழிந்து கலக்கவம். தேன் தேவைப்பட்டால் சேர்க்கவம்.'
      },
      usage: {
        en: '1 glass lemon water, 2-3 times daily',
        ta: '1 கிளாஸ் எலுமிச்சை தண்ணீர், நாள் 2-3 முறை'
      },
      warning: {
        en: 'Do not brush teeth immediately after. May damage enamel.',
        ta: 'அதன் பின் உடனே பல் தேய்க்க வேண்டாம. பல் ஏமாற்றம் ஏற்படலாம.'
      }
    },
    pirandai: {
      name: { en: 'Veldt Grape (Pirandai)', ta: 'பிரண்டை' },
      scientific: 'Cissus quadrangularis',
      image: '🌱',
      benefits: {
        en: 'Helps stomach pain, digestion, and bone health. Reduces gas.',
        ta: 'வயிறு வலி, சீரணம், எலும்பு ஆரோக்கியத்துக்கு உதவுகிறது. வாயு(gas) ஐ குறைக்கிறது.'
      },
      preparation: {
        en: 'Crush fresh stem to paste. Mix with buttermilk or add to food.',
        ta: 'இளந்தண்டை பிசைந்து மாவாக்கவம். மோர் உடன் கலக்கவம் அல்லது உணவில் சேர்க்கவம்.'
      },
      usage: {
        en: '1 spoon stem paste with food, once daily',
        ta: '1 சுட்டை தண்டை மாவு உணவுடன், நாள் ஒரு முறை'
      },
      warning: {
        en: 'Use in moderation. Consult doctor for chronic stomach problems.',
        ta: 'மிதமாக பயன்படுத்தவும். நாள்ப்பு வயிறு பிரச்சனைகளுக்கு மருத்துவரை அணுகவும்.'
      }
    },
    ajwain: {
      name: { en: 'Carom Seeds (Omam)', ta: 'ஓமம்' },
      scientific: 'Trachyspermum ammi',
      image: '🌿',
      benefits: {
        en: 'Relieves stomach pain, gas, and indigestion. Good for infants.',
        ta: 'வயிறு வலி, வாயு, சீரணத்துக்கு உதவுகிறது. குழந்தைகளுக்கு நல்லது.'
      },
      preparation: {
        en: 'Roast seeds lightly, crush. Mix with warm water or give to children with food.',
        ta: 'விதைகள் மிதமாக வதக்கவம், பிசைந்து கலக்கவம். சுடுதண்ணியுடன் கலக்கவம் அல்லது குழந்தைகளுக்கு உணவுடன் கொடுக்கவம்.'
      },
      usage: {
        en: '1/2 spoon for adults, 1/4 spoon for children with warm water',
        ta: 'வயலானோருக்கு 1/2 சுட்டை, குழந்தைகளுக்கு 1/4 சுட்டை சுடுதண்ணியுடன்'
      },
      warning: {
        en: 'Do not take in excess. May cause ulcers if overuse.',
        ta: 'மிதமாக எடுத்துக்கொள்ளவும். அதிகமானால் புண்(ulcer) ஏற்படலாம.'
      }
    },
    neem: {
      name: { en: 'Neem (Veppai)', ta: 'வேம்பு' },
      scientific: 'Azadirachta indica',
      image: '🌳',
      benefits: {
        en: 'Good for skin problems, infections, and dental health. Purifies blood.',
        ta: 'தோல் பிரச்சனைகள், தொற்றுகள், பல் ஆரோக்கியத்துக்கு நல்லது. இரத்தத்தை தூய்மைப்படுத்துகிறது.'
      },
      preparation: {
        en: 'Boil neem leaves in water. Use for bathing or apply paste on skin. Chew raw leaves for dental health.',
        ta: 'வேம்பு இலைகளை தண்ணீரில் கொதிக்க வைக்கவம். குளிக்க பயன்படுத்தவும் அல்லது தோலில் பசை போடவம். பல் ஆரோக்கியத்துக்கு பச்சை இலைகளை nibbling செய்யவம்.'
      },
      usage: {
        en: 'Bath water: boil 10-15 leaves. For skin: apply paste daily. For teeth: chew 1-2 leaves.',
        ta: 'குளிக்க: 10-15 இலைகள் கொதிக்க வைக்கவம். தோல்: தினமும் பசை போடவம். பல்: 1-2 இலைகளை nibbling செய்யவம்.'
      },
      warning: {
        en: 'Do not consume in excess. Very bitter taste. Not for pregnant women.',
        ta: 'மிதமாக எடுத்துக்கொள்ளவும். மிகக் கசப்பான சுவை. கர்ப்பிணிகளுக்கு உகந்ததல்ல.'
      }
    },
    clove: {
      name: { en: 'Clove (Kirambu)', ta: 'கிராம்பு' },
      scientific: 'Syzygium aromaticum',
      image: '🌸',
      benefits: {
        en: 'Relieves toothache, bad breath, and cold. Has antibacterial properties.',
        ta: 'பல் வலி, வாய் துர்நாற்றம், தடிப்புக்கு உதவுகிறது.antibacterial பண்புகள் உள்ளது.'
      },
      preparation: {
        en: 'Chew a clove directly or apply clove oil on affected tooth.',
        ta: 'ஒரு கிராம்பை நேரடியாக nibbling செய்யவம் அல்லது பாதிக்கப்பட்ட பல்லில் கிராம்பு எண்ணெய் போடவம்.'
      },
      usage: {
        en: 'Chew 1-2 cloves daily or apply oil as needed.',
        ta: 'நாள் 1-2 கிராம்புகள் nibbling செய்யவம் அல்லது தேவைக்கு எண்ணெய் போடவம்.'
      },
      warning: {
        en: 'May cause mouth irritation in some. Use in moderation.',
        ta: 'சிலருக்கு வாய் எரிச்சல் ஏற்படலாம. மிதமாக பயன்படுத்தவும்.'
      }
    },
    turmeric: {
      name: { en: 'Turmeric (Manjal)', ta: 'மஞ்சள்' },
      scientific: 'Curcuma longa',
      image: '🧡',
      benefits: {
        en: 'Heals wounds, reduces inflammation, improves skin health. Good for wounds.',
        ta: 'புண்களை ஆற்றுகிறது, வீக்கத்தை குறைக்கிறது, தோல் ஆரோக்கியத்தை மேம்படுத்துகிறது. புண்களுக்கு நல்லது.'
      },
      preparation: {
        en: 'Mix turmeric powder with milk or apply paste on wounds.',
        ta: 'மஞ்சள் பொடியை பாலுடன் கலக்கவம் அல்லது புண்களில் பசை போடவம்.'
      },
      usage: {
        en: '1/2 spoon powder with milk daily. For wounds: apply paste twice daily.',
        ta: '1/2 சுட்டை பொடி பாலுடன் நாள் முறை. புண்களுக்கு: நாள் இரு முறை பசை போடவம்.'
      },
      warning: {
        en: 'May stain skin and clothes. Consult doctor before surgery.',
        ta: 'தோல் மற்றும் துணிகளுக்கு கரடு போடலாம. அறுவை சிகிச்சைக்கு முன் மருத்துவரை அணுகவும்.'
      }
    },
    licorice: {
      name: { en: 'Licorice (Athimadhuram)', ta: 'அதிமதுரம்' },
      scientific: 'Glycyrrhiza glabra',
      image: '🌿',
      benefits: {
        en: 'Relieves sore throat, dry cough, and mouth dryness. Soothes throat.',
        ta: 'தொண்டை வலி, உலர்இருமல், வாய் உலர்தலுக்கு உதவுகிறது. தொண்டையைத் தெளிவாக்குகிறது.'
      },
      preparation: {
        en: 'Boil licorice root in water. Drink as tea or gargle.',
        ta: 'அதிமதுர வேரை தண்ணீரில் கொதிக்க வைக்கவம். தேநீராக குடிக்கவம் அல்லது கொப்பளிக்கவம்.'
      },
      usage: {
        en: '1 cup licorice tea daily or gargle twice daily.',
        ta: '1 கப் அதிமதுர தேநீர் நாள் முறை அல்லது நாள் இரு முறை கொப்பளிக்கவம்.'
      },
      warning: {
        en: 'Do not use for long periods. May raise blood pressure.',
        ta: 'நீண்ட நேரம் பயன்படுத்த வேண்டாம. இரத்த அழுத்தத்தை உயர்த்தலாம.'
      }
    },
    blackpepper: {
      name: { en: 'Black Pepper (Milagu)', ta: 'மிளகு' },
      scientific: 'Piper nigrum',
      image: '🫐',
      benefits: {
        en: 'Helps cold, cough, and congestion. Improves digestion.',
        ta: 'தடிப்பு, இருமல், மூக்கு அடைப்புக்கு உதவுகிறது. சீரணத்தை மேம்படுத்துகிறது.'
      },
      preparation: {
        en: 'Mix black pepper powder with honey. Take twice daily.',
        ta: 'மிளகு பொடியைத் தேனுடன் கலக்கவம். நாள் இரு முறை எடுத்துக்கொள்ளவம்.'
      },
      usage: {
        en: '1/4 spoon pepper with 1 spoon honey, twice daily.',
        ta: '1/4 சுட்டை மிளகு 1 சுட்டை தேனுடன், நாள் இரு முறை.'
      },
      warning: {
        en: 'May cause heartburn in some. Not for pregnant women.',
        ta: 'சிலருக்கு இதயம் எரிதல் ஏற்படலாம. கர்ப்பிணிகளுக்கு உகந்ததல்ல.'
      }
    },
    fennel: {
      name: { en: 'Fennel (Sombu)', ta: 'சோம்பு' },
      scientific: 'Foeniculum vulgare',
      image: '🌾',
      benefits: {
        en: 'Relieves bloating, gas, and digestive problems. Freshens breath.',
        ta: 'வீக்கம், வாயு, சீரண பிரச்சனைகளைப் போக்குகிறது. மூச்சைத் தெளிவாக்குகிறது.'
      },
      preparation: {
        en: 'Boil fennel seeds in water. Drink as cool decoction.',
        ta: 'சோம்பு விதைகளைத் தண்ணீரில் கொதிக்க வைக்கவம். குளிர்ந்த கஷோதியாக குடிக்கவம்.'
      },
      usage: {
        en: '1/2 cup fennel water after meals.',
        ta: 'உணவுக்கு பின் 1/2 கப் சோம்பு தண்ணீர்.'
      },
      warning: {
        en: 'Generally safe. Use in moderation.',
        ta: 'பொதுவாக பாதுகாப்பானது. மிதமாகப் பயன்படுத்தவம்.'
      }
    },
    coriander: {
      name: { en: 'Coriander (Kothamalli)', ta: 'கொத்தமல்லி' },
      scientific: 'Coriandrum sativum',
      image: '🌿',
      benefits: {
        en: 'Reduces excess thirst, heat, and bad breath. Cooling effect.',
        ta: 'அதி தாகம், சூடு, வாய் துர்நாற்றத்தைக் குறைக்கிறது. குளிர்ச்சி விளைவு.'
      },
      preparation: {
        en: 'Boil coriander seeds in water. Drink cool.',
        ta: 'கொத்தமல்லி விதைகளைத் தண்ணீரில் கொதிக்க வைக்கவம். குளிர்ந்து குடிக்கவம்.'
      },
      usage: {
        en: '1 glass coriander water daily.',
        ta: '1 கிளாஸ் கொத்தமல்லி தண்ணீர் நாள் முறை.'
      },
      warning: {
        en: 'Generally safe for all.',
        ta: 'எல்லோருக்கும் பொதுவாக பாதுகாப்பானது.'
      }
    },
    sandalwood: {
      name: { en: 'Sandalwood (Chandanam)', ta: 'சந்தனம்' },
      scientific: 'Santalum album',
      image: '🪵',
      benefits: {
        en: 'Cools skin, relieves heat rash and sunburn. Soothes skin.',
        ta: 'தோலைக் குளிர்விக்கிறது, சூடு வருத்தம் மற்றும் சூரியத் தீக்கைப் போக்குகிறது. தோலைத் தெளிவாக்குகிறது.'
      },
      preparation: {
        en: 'Mix sandalwood powder with rose water. Apply on skin.',
        ta: 'சந்தனம் பொடியை ரோஸ் வாடருடன் கலக்கவம். தோலில் போடவம்.'
      },
      usage: {
        en: 'Apply paste on affected area, leave for 20 mins.',
        ta: 'பாதிக்கப்பட்ட இடத்தில் பசை போடவம், 20 நிமிடம் விடவம்.'
      },
      warning: {
        en: 'Do not use on broken skin. Test for allergies.',
        ta: 'உடைந்த தோலில் பயன்படுத்த வேண்டாம. அலர்ஜிக்கு பரிசோதிக்கவம்.'
      }
    },
    aloevera: {
      name: { en: 'Aloe Vera (Kumari)', ta: 'குமரி' },
      scientific: 'Aloe barbadensis',
      image: '🌵',
      benefits: {
        en: 'Heals burns, sunburn, and skin wounds. Moisturizes skin.',
        ta: 'தீக்கு, சூரியத் தீக்கு, தோல் புண்களை ஆற்றுகிறது. தோலை ஈரப்பதமாக்குகிறது.'
      },
      preparation: {
        en: 'Extract fresh aloe gel. Apply directly on skin.',
        ta: 'புதிய குமரி ஜெல் எடுக்கவம். நேரடியாகத் தோலில் போடவம்.'
      },
      usage: {
        en: 'Apply gel on affected area 2-3 times daily.',
        ta: 'பாதிக்கப்பட்ட இடத்தில் ஜெல் நாள் 2-3 முறை போடவம்.'
      },
      warning: {
        en: 'Test on small area first. May cause skin irritation in some.',
        ta: 'முதலில் சிறிய இடத்தில் பரிசோதிக்கவம். சிலருக்கு தோல் எரிச்சல் ஏற்படலாம.'
      }
    },
    coconutoil: {
      name: { en: 'Coconut Oil (Thengai Ennai)', ta: 'தேங்காய் எண்ணெய்' },
      scientific: 'Cocos nucifera',
      image: '🥥',
      benefits: {
        en: 'Moisturizes dry skin, heals cracked lips. Good for hair.',
        ta: 'உலர்ந்த தோலை ஈரப்பதமாக்குகிறது, உதடு பிளவை ஆற்றுகிறது. முடிக்கு நல்லது.'
      },
      preparation: {
        en: 'Use pure coconut oil directly.',
        ta: 'தூய தேங்காய் எண்ணெய்யை நேரடியாகப் பயன்படுத்தவம்.'
      },
      usage: {
        en: 'Apply on skin or hair as needed.',
        ta: 'தோல் அல்லது முடியில் தேவைக்கு ஏற்ப போடவம்.'
      },
      warning: {
        en: 'May clog pores for oily skin types.',
        ta: 'எண்ணெய் தோல் வகைகளுக்கு துளைகளை அடைக்கலாம.'
      }
    },
    castoroil: {
      name: { en: 'Castor Oil (Amudanai)', ta: 'ஆமத்னாய்' },
      scientific: 'Ricinus communis',
      image: '🫒',
      benefits: {
        en: 'Heals foot cracks, constipation. Good for skin and hair.',
        ta: 'கால் பிளவை, மலச்சிக்கலை ஆற்றுகிறது. தோல் மற்றும் முடிக்கு நல்லது.'
      },
      preparation: {
        en: 'Warm castor oil slightly. Apply on affected area.',
        ta: 'ஆமத்னாய்யை சிறிது சூடாக்கவம். பாதிக்கப்பட்ட இடத்தில் போடவம்.'
      },
      usage: {
        en: 'Apply on feet at night. For constipation: 1-2 spoons.',
        ta: 'இரவில் கால்களில் போடவம். மலச்சிக்கலுக்கு: 1-2 சுட்டை.'
      },
      warning: {
        en: 'Not for pregnant women. Do not ingest in large amounts.',
        ta: 'கர்ப்பிணிகளுக்கு அல்ல. அதிகமாகக் குடிக்க வேண்டாம.'
      }
    },
    dashamoola: {
      name: { en: 'Dashamoola', ta: 'தசமூலம்' },
      scientific: 'Group of 10 roots',
      image: '🌿',
      benefits: {
        en: 'Relieves body ache, leg cramps, muscle stiffness. Anti-inflammatory.',
        ta: 'உடல் வலி, கால் cramp, muscle விறைப்பைப் போக்குகிறது. Anti-inflammatory.'
      },
      preparation: {
        en: 'Boil dashamoola roots in water. Drink as decoction.',
        ta: 'தசமூல வேர்களைத் தண்ணீரில் கொதிக்க வைக்கவம். கஷோதியாகக் குடிக்கவம்.'
      },
      usage: {
        en: '1/2 cup decoction once or twice daily.',
        ta: '1/2 கப் கஷோதி நாள் ஒரு அல்லது இரு முறை.'
      },
      warning: {
        en: 'Consult doctor before use. Not for long term.',
        ta: 'பயன்படுத்துவதற்கு முன் மருத்துவரை அணுகவம். நீண்ட நேரம் அல்ல.'
      }
    },
    amla: {
      name: { en: 'Amla (Nelli)', ta: 'நெல்லி' },
      scientific: 'Phyllanthus emblica',
      image: '🫐',
      benefits: {
        en: 'Boosts immunity, reduces fatigue, strengthens nails and hair.',
        ta: 'நோய் எதிர்ப்பு சக்தியை அதிகரிக்கிறது, சோர்வைக் குறைக்கிறது, நகம் முடியை வலிமையாக்குகிறது.'
      },
      preparation: {
        en: 'Eat fresh amla or take amla juice or powder.',
        ta: 'புதிய நெல்லி சாப்பிடவம் அல்லது நெல்லி சாறு அல்லது பொடி எடுத்துக்கொள்ளவம்.'
      },
      usage: {
        en: '1 fresh amla daily or 1 spoon powder.',
        ta: '1 புதிய நெல்லி நாள் முறை அல்லது 1 சுட்டை பொடி.'
      },
      warning: {
        en: 'May cause acidity in some. Use in moderation.',
        ta: 'சிலருக்கு அமிலம் ஏற்படலாம. மிதமாகப் பயன்படுத்தவம்.'
      }
    },
    ashwagandha: {
      name: { en: 'Ashwagandha', ta: 'அசுவகந்தா' },
      scientific: 'Withania somnifera',
      image: '🌿',
      benefits: {
        en: 'Reduces stress, fatigue, increases energy. Improves sleep.',
        ta: 'மன அழுத்தம், சோர்வைக் குறைக்கிறது, ஆற்றலை அதிகரிக்கிறது. தூக்கத்தை மேம்படுத்துகிறது.'
      },
      preparation: {
        en: 'Take ashwagandha powder with milk or water.',
        ta: 'அசுவகந்தா பொடியைப் பால் அல்லது தண்ணீருடன் எடுத்துக்கொள்ளவம்.'
      },
      usage: {
        en: '1/2 spoon powder with warm milk at night.',
        ta: '1/2 சுட்டை பொடியை இரவில் சுடு பாலுடன்.'
      },
      warning: {
        en: 'Not for pregnant women. May cause drowsiness.',
        ta: 'கர்ப்பிணிகளுக்கு அல்ல. தூக்கம் வரலாம.'
      }
    },
    ghee: {
      name: { en: 'Ghee (Nei)', ta: 'நெய்' },
      scientific: 'Clarified butter',
      image: '🧈',
      benefits: {
        en: 'Moisturizes cracked lips, relieves dryness. Lubricates body.',
        ta: 'உதடு பிளவை ஈரப்பதமாக்குகிறது, உலர்தலைப் போக்குகிறது. உடலை மசக்காக்குகிறது.'
      },
      preparation: {
        en: 'Use pure ghee directly on affected area.',
        ta: 'தூய நெய்யைப் பாதிக்கப்பட்ட இடத்தில் நேரடியாகப் பயன்படுத்தவம்.'
      },
      usage: {
        en: 'Apply on lips or inside nose as needed.',
        ta: 'உதடுகள் அல்லது மூக்குக்குள் தேவைக்கு ஏற்ப போடவம்.'
      },
      warning: {
        en: 'High in fat. Use in moderation.',
        ta: 'கொழுப்பு அதிகம். மிதமாகப் பயன்படுத்தவம்.'
      }
    },
    bhringraj: {
      name: { en: 'Bhringraj (Karisalankanni)', ta: 'கரிசலாங்கண்ணி' },
      scientific: 'Eclipta prostrata',
      image: '🌿',
      benefits: {
        en: 'Prevents hair greying, reduces hair fall. Promotes hair growth.',
        ta: 'முடி சாம்பல் நிறமாவதைத் தடுக்கிறது, முடி உதிர்தலைக் குறைக்கிறது. முடி வளர்ச்சியைத் தூண்டுகிறது.'
      },
      preparation: {
        en: 'Make paste of bhringraj leaves. Apply on scalp.',
        ta: 'கரிசலாங்கண்ணி இலைகளைப் பசை ஆக்கவம். தலையில் போடவம்.'
      },
      usage: {
        en: 'Apply on scalp twice a week, leave for 30 mins.',
        ta: 'வாரத்தில் இரு முறை தலையில் போடவம், 30 நிமிடம் விடவம்.'
      },
      warning: {
        en: 'May cause allergic reaction in some. Test first.',
        ta: 'சிலருக்கு அலர்ஜிக் கூடியாது. முதலில் பரிசோதிக்கவம்.'
      }
    },
    arjuna: {
      name: { en: 'Arjuna (Marudhu)', ta: 'மருது' },
      scientific: 'Terminalia arjuna',
      image: '🌳',
      benefits: {
        en: 'Strengthens heart, relieves mild palpitations. Cardio protective.',
        ta: 'இதயத்தை வலிமையாக்குகிறது, மெலிது palpitations ஐப் போக்குகிறது. இதய பாதுகாப்பு.'
      },
      preparation: {
        en: 'Boil arjuna bark in water. Drink as tea.',
        ta: 'மருது பட்டையைத் தண்ணீரில் கொதிக்க வைக்கவம். தேநீராகக் குடிக்கவம்.'
      },
      usage: {
        en: '1 cup arjuna tea once or twice daily.',
        ta: '1 கப் மருது தேநீர் நாள் ஒரு அல்லது இரு முறை.'
      },
      warning: {
        en: 'Consult doctor before use, especially if on heart medication.',
        ta: 'பயன்படுத்துவதற்கு முன் மருத்துவரை அணுகவம், குறிப்பாக இதய மருந்து சாப்பிடுபவர்கள்.'
      }
    },
    hing: {
      name: { en: 'Asafoetida (Perungayam)', ta: 'பெருங்காயம்' },
      scientific: 'Ferula assa-foetida',
      image: '🌿',
      benefits: {
        en: 'Relieves gas, bloating, and digestive problems.',
        ta: 'வாயு, வீக்கம், சீரண பிரச்சனைகளைப் போக்குகிறது.'
      },
      preparation: {
        en: 'Mix hing powder with warm water or ghee.',
        ta: 'பெருங்காயம் பொடியைச் சுடுதண்ணி அல்லது நெய்யுடன் கலக்கவம்.'
      },
      usage: {
        en: 'Pinch of hing with warm water after meals.',
        ta: 'உணவுக்கு பின் சிறிது பெருங்காயம் சுடுதண்ணியுடன்.'
      },
      warning: {
        en: 'Strong odor. Use in small amounts.',
        ta: 'வலுவான வாசனை. சிறிய அளவில் பயன்படுத்தவம்.'
      }
    }
  },
  warnings: {
    general: {
      en: 'If symptoms last more than 2-3 days, please visit a hospital or Primary Health Center (PHC).',
      ta: 'அறிகுறி 2-3 நாட்களுக்கு மேல் இருந்தால், மருத்துவமனைக்கு அல்லது அரசு ஆரோக்கிய நிலையத்திற்கு (PHC) செல்லவும்.'
    },
    serious: {
      en: 'ALERT: If you have high fever (above 102F), severe vomiting, difficulty breathing, or chest pain - go to hospital immediately!',
      ta: 'எச்சரிக்கை: உங்களுக்கு கடுமையான காய்ச்சல் (102Fக்கு மேல்), கடுமையான வாந்தி, சுவாசிப்பதில் சிரமம், அல்லது மார்பு வலி இருந்தால் - உடனடியாக மருத்துவமனைக்கு செல்லவும்!'
    },
    disclaimer: {
      en: 'This app provides health awareness information only. It does NOT replace doctors or hospitals. Always consult a qualified medical professional for proper diagnosis and treatment.',
      ta: 'இந்த பயன்பாடு ஆரோக்கிய விழிப்புணர்வு தகவல்களை மட்டுமே வழங்குகிறது. இது மருத்துவர்கள் அல்லது மருத்துவமனைகளை மாற்றாது. சரியான நோடியோஸ் மற்றும் சிகிச்சைக்கு எப்போதும் தகுதியான மருத்துவ நிபுணரை அணுகவும்.'
    }
  },
  hospitals: [
    { name: { en: 'Primary Health Center (PHC)', ta: 'முதல்நிலை ஆரோக்கிய மையம் (PHC)' }, type: 'PHC', phone: '104', services: { en: 'Basic healthcare, vaccinations, maternal care', ta: 'அடிப்படை ஆரோக்கியம், தடுப்பூசிகள், தாய் மக்கள் பராமரிப்பு' }},
    { name: { en: 'Government District Hospital', ta: 'அரசு மாவட்ட மருத்துவமனை' }, type: 'Hospital', phone: '108', services: { en: 'Emergency, surgeries, specialist care', ta: 'அவசரநிலை, அறுவை சிகிச்சை, நிபுணர் சிகிச்சை' }},
    { name: { en: 'Emergency Ambulance', ta: 'அவசர ஆம்புலன்ஸ்' }, type: 'Ambulance', phone: '108', services: { en: '24/7 emergency transport', ta: '24/7 அவசர போக்குவரத்து' }},
    { name: { en: 'National Health Helpline', ta: 'தேசிய ஆரோக்கிய ஹெல்ப்லைன்' }, type: 'Helpline', phone: '104', services: { en: 'Health advice, hospital information', ta: 'ஆரோக்கிய ஆலோசனை, மருத்துவமனை தகவல்' }}
  ],
  translations: {
    nav: { home: { en: 'Home', ta: 'முகப்பு' }, diseases: { en: 'Diseases', ta: 'நோய்கள்' }, hospitals: { en: 'Hospitals', ta: 'மருத்துவமனைகள்' }, about: { en: 'About', ta: 'பற்றி' }},
    home: { title: { en: 'Self Health Awareness', ta: 'சுய ஆரோக்கிய விழிப்புணர்வு' }, subtitle: { en: 'Traditional herbal remedies for common ailments', ta: 'பொதுவான நோய்களுக்கு மரபு மருத்துவம்' }, selectDisease: { en: 'Select Your Problem', ta: 'உங்கள் பிரச்சனையைத் தேர்ந்தெடுக்கவும்' }, disclaimer: { en: 'This app does NOT replace doctors', ta: 'இந்த பயன்பாடு மருத்துவர்களை மாற்றாது' }},
    diseases: { title: { en: 'Select Your Problem', ta: 'உங்கள் பிரச்சனையைத் தேர்ந்தெடுக்கவும்' }, cold: { en: 'Cold / Runny Nose', ta: 'தடிப்பு / மூக்கு ஒழுகுதல்' }, fever: { en: 'Fever', ta: 'காய்ச்சல்' }, cough: { en: 'Cough', ta: 'இருமல்' }, headache: { en: 'Headache', ta: 'தலைவலி' }, stomach: { en: 'Stomach Pain', ta: 'வயிறு வலி' }, sorethroat: { en: 'Sore Throat', ta: 'தொண்டை வலி' }, bodypain: { en: 'Body Pain', ta: 'உடல் வலி' }, indigestion: { en: 'Indigestion', ta: 'ஜீரண கோளாறு' }, vomiting: { en: 'Vomiting', ta: 'வாந்தி' }, diarrhea: { en: 'Diarrhea', ta: 'வயிற்றுப்போக்கு' }, skinitching: { en: 'Skin Itching', ta: 'தோல் அரிப்பு' }, toothache: { en: 'Toothache', ta: 'பல் வலி' }, eyeirritation: { en: 'Eye Irritation', ta: 'கண் எரிச்சல்' }, bloodpressure: { en: 'Blood Pressure', ta: 'இரத்த அழுத்தம்' }, asthma: { en: 'Asthma', ta: 'ஆஸ்மா' }, allergy: { en: 'Allergy', ta: 'அலர்ஜி' }, dengue: { en: 'Dengue', ta: 'டெங்கு' }, malaria: { en: 'Malaria', ta: 'மலேரியா' }, chikungunya: { en: 'Chikungunya', ta: 'சிக்குங்குன்யா' }, typhoid: { en: 'Typhoid', ta: 'டைபாய்ட்' }, jaundice: { en: 'Jaundice', ta: 'மஞ்சள் காமாலை' }, diabetes: { en: 'Diabetes', ta: 'சர்க்கரை நோய்' }, constipation: { en: 'Constipation', ta: 'மலச்சிக்கல்' }, acidity: { en: 'Acidity', ta: 'அமிலம்' }, gas: { en: 'Gas / Bloating', ta: 'வாயு / வீக்கம்' }, piles: { en: 'Piles', ta: 'மூலவழலை' }, worms: { en: 'Intestinal Worms', ta: 'குடல் புழுக்கள்' }, urinary: { en: 'Urinary Infection', ta: ' சிறுநீர் தொற்று' }, kidneystone: { en: 'Kidney Stone', ta: 'சிறுநீரக கல்' }, liver: { en: 'Liver Problems', ta: 'கல்லீரல் பிரச்சனைகள்' }, heartburn: { en: 'Heartburn', ta: 'இதயம் எரிதல்' }, migraine: { en: 'Migraine', ta: 'மைக்ரேன்' }, anemia: { en: 'Anemia', ta: 'சோகை' }, fatigue: { en: 'Fatigue / Tiredness', ta: 'சோர்வு / களைப்பு' }, insomnia: { en: 'Insomnia', ta: 'தூக்கமின்மை' }, anxiety: { en: 'Anxiety', ta: 'கவலை' }, depression: { en: 'Depression', ta: 'மனச்சோர்வு' }, backpain: { en: 'Back Pain', ta: 'முதுகு வலி' }, arthritis: { en: 'Arthritis', ta: 'மூட்டு வலி' }, diabeticwounds: { en: 'Diabetic Wounds', ta: 'சர்க்கரை நோய் புண்கள்' }, skineczema: { en: 'Skin Eczema', ta: 'தோல் வகுடு' }, skinrashes: { en: 'Skin Rashes', ta: 'தோல் சுட்டுதல்' }, acne: { en: 'Acne', ta: 'முகப்பரு' }, hairfall: { en: 'Hair Fall', ta: 'முடி உதிர்தல்' }, dandruff: { en: 'Dandruff', ta: 'பொடுகு' }, earpain: { en: 'Ear Pain', ta: 'காது வலி' }, nosebleed: { en: 'Nose Bleed', ta: 'மூக்கு ரத்தம்' }, mouthulcer: { en: 'Mouth Ulcer', ta: 'வாய் புண்' }, badbreath: { en: 'Bad Breath', ta: 'வாய் துர்நாற்றம்' }, snoring: { en: 'Snoring', ta: 'தூக்கத்தில் குறட்டை' }, motion: { en: 'Motion Sickness', ta: 'இயக்க நோய்' }, sneezing: { en: 'Sneezing', ta: 'தும்மல்' }, nasalcongestion: { en: 'Nasal Congestion', ta: 'மூக்கு அடைப்பு' }, drycough: { en: 'Dry Cough', ta: 'உலர்இருமல்' }, wetcough: { en: 'Wet Cough', ta: 'கபம் இருமல்' }, nausea: { en: 'Nausea', ta: 'குமட்டல்' }, mildvomiting: { en: 'Vomiting (Mild)', ta: 'வாந்தி (மெலிது)' }, gasproblem: { en: 'Gas Problem', ta: 'வாயு பிரச்சனை' }, bloating: { en: 'Bloating', ta: 'வீக்கம்' }, lossappetite: { en: 'Loss of Appetite', ta: 'பசி இல்லாமை' }, excessthist: { en: 'Excess Thirst', ta: 'அதி தாகம்' }, heatrash: { en: 'Heat Rash', ta: 'சூடு வருத்தம்' }, sunburn: { en: 'Sunburn', ta: 'சூரியத் தீக்கு' }, dryskin: { en: 'Dry Skin', ta: 'உலர்ந்த தோல்' }, oilyskin: { en: 'Oily Skin', ta: 'எண்ணெய் தோல்' }, minorcuts: { en: 'Minor Cuts', ta: 'சிறு காயங்கள்' }, minorburns: { en: 'Minor Burns', ta: 'சிறு தீக்குகள்' }, footcracks: { en: 'Foot Cracks', ta: 'கால் பிளவுகள்' }, legcramps: { en: 'Leg Cramps', ta: 'கால் cramp' }, musclestiffness: { en: 'Muscle Stiffness', ta: 'தசை விறைப்பு' }, eyedryness: { en: 'Eye Dryness', ta: 'கண் உலர்தல்' }, wateryeyes: { en: 'Watery Eyes', ta: 'கண் கல்வி' }, mouthdryness: { en: 'Mouth Dryness', ta: 'வாய் உலர்தல்' }, tongueulcer: { en: 'Tongue Ulcer', ta: 'நாக்கு புண்' }, hiccups: { en: 'Hiccups', ta: 'விக்கல்' }, excesssweating: { en: 'Excess Sweating', ta: 'அதி வியர்வை' }, bodyodor: { en: 'Body Odor', ta: 'உடல் துர்நாற்றம்' }, handtremor: { en: 'Hand Tremor', ta: 'கை நடுக்கம்' }, milddizziness: { en: 'Mild Dizziness', ta: 'மெலிது தலைசுற்றல்' }, mildfatigue: { en: 'Fatigue (Mild)', ta: 'சோர்வு (மெலிது)' }, lowenergy: { en: 'Low Energy', ta: 'குறைந்த ஆற்றல்' }, crackedlips: { en: 'Cracked Lips', ta: 'உதடு பிளவுகள்' }, drymouthulcer: { en: 'Dry Mouth Ulcer', ta: 'வாய் புண்' }, nailweakness: { en: 'Nail Weakness', ta: 'நகம் வலுக்குறைவு' }, hairdryness: { en: 'Hair Dryness', ta: 'முடி உலர்தல்' }, mildhairgreying: { en: 'Mild Hair Greying', ta: 'முடி சாம்பல்' }, throatdryness: { en: 'Throat Dryness', ta: 'தொண்டை உலர்தல்' }, seasonalallergy: { en: 'Seasonal Allergy', ta: '시즈널 அலர்ஜி' }, coldhandsfeet: { en: 'Cold Hands & Feet', ta: 'குளிர் கைகள் & கால்கள்' }, mildchestcongestion: { en: 'Mild Chest Congestion', ta: 'மெலிது மார்பு அடைப்பு' }, nosedryness: { en: 'Nose Dryness', ta: 'மூக்கு உலர்தல்' }, frequentyawning: { en: 'Frequent Yawning', ta: 'அடிக்கடி வாய் பிளப்பத' }, mildpalpitations: { en: 'Mild Palpitations', ta: 'மெலிது palpitations' }, mildconstipationkids: { en: 'Constipation in Kids', ta: 'குழந்தைகள் மலச்சிக்கல்' }, teethingdiscomfort: { en: 'Teething Discomfort', ta: 'பல் வருத்தம்' }, mildcoldchildren: { en: 'Cold in Children', ta: 'குழந்தைகள் தடிப்பு' }, generalbodypain: { en: 'General Body Ache', ta: 'பொதுவான உடல் வலி' }
  },
    herbs: { title: { en: 'Herbal Remedies', ta: 'மருத்துவ மூலிகைகள்' }, benefits: { en: 'Benefits', ta: 'நன்மைகள்' }, howToUse: { en: 'How to Use', ta: 'எப்படி பயன்படுத்துவது' }, preparation: { en: 'How to Prepare', ta: 'எப்படி தயாரிப்பது' }, warning: { en: 'Safety Warning', ta: 'பாதுகாப்பு எச்சரிக்கை' }, backToDiseases: { en: 'Back to Diseases', ta: 'நோய்களுக்கு திரும்ப' }},
    hospitals: { title: { en: 'Hospital Guide', ta: 'மருத்துவமனை வழிகாட்டி' }, emergency: { en: 'Emergency Contacts', ta: 'அவசர தொடர்புகள்' }, callNow: { en: 'Call Now', ta: 'அழைக்கவும்' }, services: { en: 'Services', ta: 'சேவைகள்' }},
    about: { title: { en: 'About This App', ta: 'இந்த பயன்பாடு பற்றி' }, purpose: { en: 'Purpose', ta: 'நோக்கம்' }, purposeText: { en: 'This app provides awareness about traditional herbal remedies for common health problems. It helps rural communities make informed decisions about when to use home remedies and when to seek professional medical help.', ta: 'இந்த பயன்பாடு பொதுவான ஆரோக்கிய பிரச்சனைகளுக்கு மரபு மருத்துவம் பற்றி விழிப்புணர்வு வழங்குகிறது. ஊரக சமூகங்கள் வீடு பராமரிப்பு மற்று முறையை பயன்படுத்தலாமா அல்லது நிபுணர் மருத்துவ உதவியை நாடலாமா என்பதை பற்றி சிறந்த முடிவுகள் எடுக்க உதவுகிறது.' }, disclaimerTitle: { en: 'Important Disclaimer', ta: 'முக்கியமான அறிவிப்பு' }, disclaimerText: { en: 'This app is for health awareness purposes ONLY. It does NOT replace qualified medical professionals, doctors, or hospitals. The information provided is based on traditional knowledge and should not be used as a substitute for professional medical diagnosis or treatment. Always consult a doctor for proper medical care.', ta: 'இந்த பயன்பாடு ஆரோக்கிய விழிப்புணர்வு நோக்கங்களுக்கு மட்டுமே. இது தகுதியான மருத்துவ நிபுணர்கள், மருத்துவர்கள் அல்லது மருத்துவமனைகளை மாற்றாது. வழங்கப்பட்ட தகவல் மரபு அறிவை அடிப்படையாக கொண்டது மற்றும் தொழில்முறை மருத்துவ நோடியோஸ் அல்லது சிகிச்சைக்கு மாற்றாக பயன்படுத்தப்படக்கூடாது. சரியான மருத்துவ பராமரிப்புக்கு எப்போதும் மருத்துவரை அணுகவும்.' }, whenToSeeDoctor: { en: 'When to See a Doctor', ta: 'மருத்துவரை எப்போது பார்க்கவேண்டும்' }, whenToSeeDoctorList: { en: ['Fever lasting more than 2-3 days', 'Symptoms getting worse', 'Severe pain anywhere in body', 'Difficulty breathing', 'Chest pain', 'Persistent vomiting or diarrhea', 'Unable to eat or drink anything'], ta: ['காய்ச்சல் 2-3 நாட்களுக்கு மேல் நீடித்தல்', 'அறிகுறி மோசமாகுதல்', 'உடல் எந்தப் பகுதியாக இருந்தாலும் கடுமையான வலி', 'சுவாசிப்பதில் சிரமம்', 'மார்பு வலி', 'தொடர்ந்து வாந்தி அல்லது வயிற்றுப்போக்கு', 'எதையாவது சாப்பிட அல்லது குடிக்க முடியாமல் இருத்தல்']}}
  }
};

function t(key) {
  const lang = localStorage.getItem('language') || 'en';
  const keys = key.split('.');
  let value = appData.translations;
  for (const k of keys) {
    value = value?.[k];
  }
  return value?.[lang] || value?.en || key;
}
