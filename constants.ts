
import { Language, Temple, LanguageCode } from './types';

export const LANGUAGES: Language[] = [
  { code: 'en', name: 'English', nativeName: 'English', greeting: 'Hello! I am the Hoysala Bot. Ask me anything about the magnificent Hoysala temples.' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', greeting: 'ನಮಸ್ಕಾರ! ನಾನು ಹೊಯ್ಸಳ ಬೋಟ್. ಭವ್ಯವಾದ ಹೊಯ್ಸಳ ದೇವಾಲಯಗಳ ಬಗ್ಗೆ ನನ್ನನ್ನು ಏನು ಬೇಕಾದರೂ ಕೇಳಿ.' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिंदी', greeting: 'नमस्ते! मैं होयसल बॉट हूँ। शानदार होयसल मंदिरों के बारे में मुझसे कुछ भी पूछें।' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', greeting: 'வணக்கம்! நான் ஹோய்சள போட். பிரமாண்டமான ஹோய்சள கோவில்களைப் பற்றி என்னிடம் எதுவும் கேளுங்கள்.' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', greeting: 'నమస్కారం! నేను హోయసల బోట్. అద్భుతమైన హోయసల దేవాలయాల గురించి నన్ను ఏదైనా అడగండి.' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം', greeting: 'നമസ്കാരം! ഞാൻ ഹൊയ്‌സാല ബോട്ട് ആണ്. ഗംഭീരമായ ഹൊയ്‌സാല ക്ഷേത്രങ്ങളെക്കുറിച്ച് എന്നോട് എന്തും ചോദിക്കൂ.' },
];

export const KEY_FEATURES: string[] = [
  'Star-shaped platforms (Jagati)',
  'Soapstone carvings',
  'Intricate sculptures',
  'Lathe-turned pillars',
  'Horizontal friezes',
];

export const TEMPLES: Temple[] = [
  {
    id: 'belur',
    name: 'Chennakeshava Temple (Belur)',
    caption: 'Chennakeshava Temple, Belur',
    imageUrl: 'https://www.inmysore.com/images/stories/around_mysore/belur_temple/belur_chennakeshava_temple.jpg',
    details: {
      significance: [
        'Commissioned by Hoysala King Vishnuvardhana in 1117 CE.',
        'Celebrates a significant military victory over the Cholas.',
        'A prime example of the Vesara style of architecture.',
        'Took 103 years to build and has been an active temple since its founding.'
      ],
      highlights: [
        'Darpana Sundari (Lady with the mirror).',
        'The Gravity Pillar that stands on its own weight.',
        'Exquisite bracket figures (Madanikas) depicting dancers and musicians.',
        'Intricate carvings of scenes from the Ramayana and Mahabharata.'
      ]
    }
  },
  {
    id: 'halebidu',
    name: 'Hoysaleswara Temple (Halebidu)',
    caption: 'Hoysaleswara Temple, Halebidu',
    imageUrl: 'https://media.meer.com/attachments/f7d6921ad0115a039e4a410081b28c60ab3f1564/store/fill/1090/613/b732c147bc434b3a19581501d1cbdcce7757cfefe3a28a417e8e9f9c9e03/An-entrance-into-the-Hoysaleshwara-temple-in-Halebidu.jpg',
    details: {
      significance: [
        'Built in the 12th century, dedicated to Lord Shiva.',
        'Features two main shrines, one for Hoysaleswara and one for Shantaleswara.',
        'Despite 86 years of labor, the temple was never fully completed.',
        'The temple was sacked by the armies of the Delhi Sultanate in the 14th century.'
      ],
      highlights: [
        'A monolithic Nandi (bull) statue at the entrance.',
        'Elaborate outer walls with detailed friezes of animals, deities, and epic tales.',
        'Depictions of the cosmic dance of Shiva (Nataraja).',
        'Garuda Stambha, a pillar telling the story of a royal bodyguard.'
      ]
    }
  },
  {
    id: 'somnathpura',
    name: 'Chennakeshava Temple (Somanathpura)',
    caption: 'Chennakeshava Temple, Somnathpura',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/b/bd/Le_temple_de_Chennakesava_%28Somanathapura%2C_Inde%29_%2814465165685%29.jpg',
    details: {
      significance: [
        'Completed in 1268 CE under King Narasimha III.',
        'A perfect example of a Trikuta (three-shrined) temple plan.',
        'Represents the fully evolved Hoysala architectural style.',
        'The main idol of Keshava is missing, but Janardhana and Venugopala idols remain.'
      ],
      highlights: [
        'Highly ornate ceilings and lathe-turned pillars.',
        'Three sanctums with intricately carved towers.',
        'Detailed friezes depicting the Bhagavata Purana, Ramayana, and Mahabharata.',
        'The temple is enclosed within a walled courtyard with a columned corridor.'
      ]
    }
  },
  {
    id: 'doddagaddavalli',
    name: 'Lakshmi Devi Temple (Doddagaddavalli)',
    caption: 'Lakshmi Devi Temple, Doddagaddavalli',
    imageUrl: 'https://tse2.mm.bing.net/th/id/OIP.Y8mQ73MoXLGA9sqQ0fnEhQHaE8?rs=1&pid=ImgDetMain&o=7&rm=3',
    details: {
      significance: [
        'Built by the Hoysala King Vishnuvardhana in 1114 CE.',
        'One of the earliest known Hoysala temples.',
        'Features a unique chatuskuta (four-shrined) layout, which is rare.',
        'Dedicated to the goddess Lakshmi, with shrines for Kali, Vishnu, and Shiva.'
      ],
      highlights: [
        'The only Hoysala temple built with a phamsana (pyramidal) tower style.',
        'A serene temple complex enclosed by a stone wall.',
        'Intricate carvings on the exterior, though less ornate than later temples.',
        'Four shrines facing each other around a central hall.'
      ]
    }
  },
  {
    id: 'amruthapura',
    name: 'Amrutesvara Temple (Amruthapura)',
    caption: 'Amrutesvara Temple, Amruthapura',
    imageUrl: 'https://tse2.mm.bing.net/th/id/OIP.SY0NT3meKEpHNePttNY3BgHaE8?rs=1&pid=ImgDetMain&o=7&rm=3',
    details: {
      significance: [
        'Built in 1196 CE by Amruteshwara Dandanayaka, a general of Hoysala King Veera Ballala II.',
        'Dedicated to Lord Shiva.',
        'Known for its wide, open mantapa (hall).',
        'Showcases a blend of early and later Hoysala architectural elements.'
      ],
      highlights: [
        'Exquisite circular carvings on the ceiling of the mantapa.',
        'Rows of shining, lathe-turned pillars supporting the hall.',
        'A large stone inscription detailing the temple\'s history.',
        'Friezes depicting scenes from the Ramayana, Mahabharata, and Bhagavata Purana.'
      ]
    }
  },
  {
    id: 'arsikere',
    name: 'Ishvara Temple (Arsikere)',
    caption: 'Ishvara Temple, Arsikere',
    imageUrl: 'https://tse3.mm.bing.net/th/id/OIP.f2W4bxHoZ-Iidzgb8AgAngHaE8?rs=1&pid=ImgDetMain&o=7&rm=3',
    details: {
      significance: [
        'Built around 1220 CE during the reign of Hoysala King Veera Ballala II.',
        'A fine example of a single-shrine (ekakuta) Hoysala temple.',
        'Dedicated to Lord Shiva, with a Shiva linga in the sanctum.',
        'Architecturally unique for its open-air mandapa design.'
      ],
      highlights: [
        'A unique 16-pointed star-shaped mandapa (hall) that is almost circular.',
        'An intricately carved ceiling in the mandapa.',
        'A beautifully decorated shikhara (tower) over the main shrine.',
        'The outer walls feature detailed sculptures of deities and mythological figures.'
      ]
    }
  },
];
