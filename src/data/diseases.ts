export interface DiseaseItem {
  slug: string;
  name: string;
  imageUrl: string;
  category: string;
  summary: string;
  ayurvedicApproach: string[];
}

export const diseases: DiseaseItem[] = [
  {
    slug: 'kidney-disease',
    name: 'Kidney Disease',
    imageUrl: '/images/diseases/kidney-disease.svg',
    category: 'Kidney Care',
    summary:
      'Personalized Ayurvedic lifestyle, hydration balance, and renal-mindful nutrition guidance designed to support kidney function alongside your physician’s care.',
    ayurvedicApproach: [
      'Renal-mindful whole-food meal planning with balanced mineral and sodium awareness',
      'Gentle restorative yoga and Pranayama to support circulation and calm stress',
      'Structured daily routine (Dinacharya) tailored to energy and recovery',
    ],
  },
  {
    slug: 'liver-disorders',
    name: 'Liver Disorders',
    imageUrl: '/images/diseases/liver-disorders.svg',
    category: 'Liver & Gall',
    summary:
      'Targeted anti-inflammatory nutrition, digestive timing, and gentle movement protocols to support liver metabolism and digestive lightness.',
    ayurvedicApproach: [
      'Clean, minimally processed anti-inflammatory meals tailored to digestion',
      'Pitta-balancing daily food combinations and evening meal timing',
      'Metabolic-supportive yoga postures and breathwork',
    ],
  },
  {
    slug: 'paralysis',
    name: 'Paralysis',
    imageUrl: '/images/diseases/paralysis.svg',
    category: 'Neurological Support',
    summary:
      'Supportive Vata-balancing Ayurvedic lifestyle care, gentle guided mobility, and nourishing nutrition to complement ongoing neurological rehabilitation.',
    ayurvedicApproach: [
      'Warm, nourishing Vata-pacifying diet to support tissue strength',
      'Guided breathwork (Pranayama) and gentle restorative mobility routines',
      'Consistent daily rest and stress-regulation habits',
    ],
  },
  {
    slug: 'parkinsons-disease',
    name: "Parkinson's Disease",
    imageUrl: '/images/diseases/parkinsons-disease.svg',
    category: 'Neurological Support',
    summary:
      'Holistic Vata-calming routines, mindful movement, and nutrient-dense meal plans to support balance, digestion, and daily comfort.',
    ayurvedicApproach: [
      'Grounding, easy-to-digest whole foods and healthy fats',
      'Slow, breath-led balance and flexibility exercises',
      'Circadian rhythm and restorative sleep support',
    ],
  },
  {
    slug: 'diabetes',
    name: 'Diabetes',
    imageUrl: '/images/diseases/diabetes.svg',
    category: 'Endocrine & Metabolic',
    summary:
      'Practical Ayurvedic nutrition, glycemic-friendly food pairing, and daily movement plans to support steady energy and metabolic balance.',
    ayurvedicApproach: [
      'Low-glycemic whole-food meal frameworks with traditional Ayurvedic spices',
      'Post-meal movement and energizing morning yoga flows',
      'Stress and sleep management to support healthy glucose rhythm',
    ],
  },
  {
    slug: 'pcod',
    name: 'PCOD',
    imageUrl: '/images/diseases/pcod.svg',
    category: 'Women’s Wellness',
    summary:
      'Root-cause hormonal and metabolic support combining cycle-aware nutrition, stress reduction, and targeted therapeutic yoga.',
    ayurvedicApproach: [
      'Hormone-supportive whole-food nutrition reducing refined sugars and inflammation',
      'Pelvic-opening yoga, breathwork, and cortisol-calming practices',
      'Sustainable weight, sleep, and digestive rhythm habits',
    ],
  },
  {
    slug: 'psoriasis',
    name: 'Psoriasis',
    imageUrl: '/images/diseases/psoriasis.svg',
    category: 'Skin & Autoimmune',
    summary:
      'Cooling, gut-supportive Ayurvedic diet and stress-relief practices aimed at calming internal inflammation and supporting skin comfort.',
    ayurvedicApproach: [
      'Trigger-aware, anti-inflammatory nutrition focused on gut-skin balance',
      'Cooling Pranayama and mindfulness to reduce stress-induced flare-ups',
      'Seasonal routine adjustments for skin hydration and calm',
    ],
  },
  {
    slug: 'erectile-dysfunction',
    name: 'Erectile Dysfunction',
    imageUrl: '/images/diseases/erectile-dysfunction.svg',
    category: 'Men’s Vitality',
    summary:
      'Confidential 1-on-1 Ayurvedic lifestyle, stress-recovery, and circulatory wellness guidance focused on natural vitality and stamina.',
    ayurvedicApproach: [
      'Nourishing, circulation-supportive whole-food nutrition',
      'Stress-lowering breathwork, pelvic floor awareness, and restorative yoga',
      'Sleep quality and energy restoration routines',
    ],
  },
  {
    slug: 'arthritis',
    name: 'Arthritis',
    imageUrl: '/images/diseases/arthritis.svg',
    category: 'Joint & Muscle Care',
    summary:
      'Anti-inflammatory Ayurvedic meal guidance and joint-friendly online yoga designed to ease stiffness and support comfortable mobility.',
    ayurvedicApproach: [
      'Warm, anti-inflammatory foods and digestion-friendly spices',
      'Low-impact joint mobility and gentle stretching sessions',
      'Daily warmth, hydration, and recovery habits',
    ],
  },
  {
    slug: 'asthma',
    name: 'Asthma',
    imageUrl: '/images/diseases/asthma.svg',
    category: 'Respiratory Wellness',
    summary:
      'Breath-centered Pranayama, Kapha-balancing nutrition, and gentle posture work to support respiratory ease and endurance.',
    ayurvedicApproach: [
      'Warm, light, Kapha-pacifying meals and mindful hydration',
      'Gentle diaphragmatic breathing and guided Pranayama',
      'Chest-opening restorative yoga postures',
    ],
  },
];
