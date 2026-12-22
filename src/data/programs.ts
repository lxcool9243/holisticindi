export interface ProgramItem {
  slug: string;
  title: string;
  shortTitle: string;
  category: 'yoga' | 'nutrition' | 'specialized' | 'holistic';
  format: string;
  duration: string;
  tagline: string;
  description: string;
  ctaLabel: string;
  iconName: 'flower' | 'salad' | 'leaf' | 'droplets' | 'heart-pulse';
  imageUrl: string;
  highlights: string[];
  whoIsItFor: string[];
  weeklyStructure: { phase: string; detail: string }[];
}

export const programs: ProgramItem[] = [
  {
    slug: 'online-yoga',
    title: 'Online Yoga Classes',
    shortTitle: 'Online Yoga',
    category: 'yoga',
    format: 'Live 1-on-1 & Small Group',
    duration: '45–60 min sessions',
    tagline: 'Breath-led movement tailored to your body, energy, and recovery.',
    description:
      'Guided therapeutic and restorative yoga sessions delivered live online for every experience level—focusing on joint mobility, stress regulation, and organ-supportive postures.',
    ctaLabel: 'Start Your Yoga Journey',
    iconName: 'flower',
    imageUrl:
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1200&q=80',
    highlights: [
      'Beginner-friendly foundational postures',
      'Pranayama breathwork for nervous system calm',
      'Gentle mobility & posture alignment',
      'Stress & sleep-supportive restorative flows',
      'Flexible morning and evening time slots',
      'Direct posture feedback from your instructor',
    ],
    whoIsItFor: [
      'Beginners seeking safe, unhurried guidance from home',
      'Professionals managing chronic stress, stiffness, or poor sleep',
      'Clients pairing gentle movement with kidney or liver wellness goals',
    ],
    weeklyStructure: [
      { phase: 'Week 1', detail: 'Mobility baseline, breath awareness, and gentle foundational poses.' },
      { phase: 'Weeks 2–4', detail: 'Progressive flexibility, core stability, and guided relaxation.' },
      { phase: 'Ongoing', detail: 'Adaptive routines aligned with your energy and lifestyle rhythm.' },
    ],
  },
  {
    slug: 'personalized-diet',
    title: 'Personalized Diet Plans',
    shortTitle: 'Personalized Diet',
    category: 'nutrition',
    format: '1-on-1 Nutrition Coaching',
    duration: '4–12 week plans',
    tagline: 'Practical, whole-food nutrition rooted in Ayurvedic balance.',
    description:
      'Custom meal frameworks built around your digestion, daily schedule, cultural food preferences, and specific health objectives—never rigid crash diets.',
    ctaLabel: 'Get Your Personalized Diet Plan',
    iconName: 'salad',
    imageUrl:
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=80',
    highlights: [
      'Tailored grocery lists & easy daily recipes',
      'Ayurvedic digestive & seasonal food pairing',
      'Anti-inflammatory whole-food focus',
      'Hydration & mindful eating habits',
      'Bi-weekly plan refinements based on progress',
      'Compatible with vegetarian, vegan, or omnivore diets',
    ],
    whoIsItFor: [
      'Individuals experiencing bloating, fatigue, or irregular digestion',
      'Clients needing structured, kidney- or liver-friendly meal planning',
      'Anyone tired of generic meal templates that ignore real life',
    ],
    weeklyStructure: [
      { phase: 'Assessment', detail: 'Review current eating habits, digestion, and lifestyle constraints.' },
      { phase: 'Custom Blueprint', detail: 'Receive a 7-day rotating meal guide with simple prep notes.' },
      { phase: 'Check-ins', detail: 'Adjust portions, spices, and timing as your body responds.' },
    ],
  },
  {
    slug: 'whole-body-wellness',
    title: 'Whole-Body Wellness',
    shortTitle: 'Whole-Body Wellness',
    category: 'holistic',
    format: 'Integrated 1-on-1 Program',
    duration: '8–12 weeks',
    tagline: 'Uniting yoga, nutrition, sleep, and daily routine into one sustainable plan.',
    description:
      'A comprehensive mind-body roadmap combining personalized nutrition, therapeutic yoga, and Ayurvedic daily routines (Dinacharya) for long-term vitality.',
    ctaLabel: 'Explore Wellness Programs',
    iconName: 'leaf',
    imageUrl:
      'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=80',
    highlights: [
      'Full lifestyle & Ayurvedic constitution intake',
      'Combined nutrition + yoga + breathwork plan',
      'Sleep hygiene & circadian rhythm reset',
      'Stress resilience & mindfulness practices',
      'Dedicated 1-on-1 progress check-ins',
      'Progress tracking & habit milestones',
    ],
    whoIsItFor: [
      'People ready for a structured, root-cause lifestyle reset',
      'Clients balancing multiple goals: energy, weight, stress, and digestion',
      'Anyone wanting one coordinated plan instead of fragmented advice',
    ],
    weeklyStructure: [
      { phase: 'Discovery', detail: 'Deep-dive intake covering sleep, stress, diet, and movement.' },
      { phase: 'Integration', detail: 'Step-by-step weekly habit rollout without overwhelm.' },
      { phase: 'Sustainability', detail: 'Long-term maintenance toolkit for lasting balance.' },
    ],
  },
  {
    slug: 'kidney-wellness',
    title: 'Kidney Wellness Program',
    shortTitle: 'Kidney Wellness',
    category: 'specialized',
    format: '1-on-1 Guided Support',
    duration: '8–12 weeks',
    tagline: 'Gentle nutritional and lifestyle support designed for renal well-being.',
    description:
      'A thoughtful wellness program complementing your physician’s care—emphasizing hydration balance, mindful sodium/mineral awareness, stress reduction, and restorative yoga.',
    ctaLabel: 'Book Kidney Wellness Consult',
    iconName: 'droplets',
    imageUrl:
      'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1200&q=80',
    highlights: [
      'Renal-mindful whole-food meal guidance',
      'Balanced hydration & herbal routine education',
      'Low-impact restorative yoga & pranayama',
      'Stress & blood-pressure-friendly relaxation',
      'Coordinated lifestyle habits alongside medical care',
    ],
    whoIsItFor: [
      'Individuals seeking structured daily diet & lifestyle support for kidney health',
      'Clients looking for gentle, non-strenuous movement routines',
      'Anyone wanting clear, practical meal ideas aligned with wellness goals',
    ],
    weeklyStructure: [
      { phase: 'Intake', detail: 'Review dietary preferences, physician guidelines, and daily routine.' },
      { phase: 'Plan Delivery', detail: 'Receive tailored meal frameworks and gentle movement videos.' },
      { phase: 'Support', detail: 'Regular check-ins to keep habits comfortable and consistent.' },
    ],
  },
  {
    slug: 'liver-wellness',
    title: 'Liver Wellness Program',
    shortTitle: 'Liver Wellness',
    category: 'specialized',
    format: '1-on-1 Guided Support',
    duration: '8–12 weeks',
    tagline: 'Support metabolic clarity and digestive lightness naturally.',
    description:
      'Focused on anti-inflammatory nutrition, gentle digestive resets, sleep consistency, and targeted yoga twists/breathwork to support natural liver and metabolic function.',
    ctaLabel: 'Book Liver Wellness Consult',
    iconName: 'heart-pulse',
    imageUrl:
      'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1200&q=80',
    highlights: [
      'Clean, minimally processed anti-inflammatory meals',
      'Digestive timing & mindful evening nutrition',
      'Metabolic-supportive yoga & breathwork',
      'Sustainable weight & energy habits',
      'Ongoing coaching & meal adjustments',
    ],
    whoIsItFor: [
      'Clients aiming to improve metabolic energy and digestive comfort',
      'Individuals seeking practical, sustainable alternatives to harsh "detox" fads',
      'People ready to pair clean nutrition with consistent daily movement',
    ],
    weeklyStructure: [
      { phase: 'Baseline', detail: 'Map current nutrition, energy dips, and sleep patterns.' },
      { phase: 'Reset', detail: 'Introduce liver-friendly whole foods and gentle daily movement.' },
      { phase: 'Sustain', detail: 'Build long-term habits for steady energy and clarity.' },
    ],
  },
];

export const homepageServiceSlugs = ['online-yoga', 'personalized-diet', 'whole-body-wellness'] as const;
export const specializedSlugs = ['kidney-wellness', 'liver-wellness'] as const;

export const whyChooseItems = [
  {
    title: 'Personalized Wellness Plans',
    description: 'Every nutrition, yoga, and lifestyle roadmap is crafted around your body, goals, and schedule.',
    icon: 'sparkles',
  },
  {
    title: '100% Online Consultations',
    description: 'Connect from the comfort of home across the USA and worldwide.',
    icon: 'laptop',
  },
  {
    title: 'Integrated Holistic Approach',
    description: 'We unite Ayurvedic wisdom, modern nutrition, and mindful movement instead of isolated quick fixes.',
    icon: 'compass',
  },
  {
    title: '26+ Years Ayurvedic Experience',
    description:
      'Programs guided by Dr. Vijay Kumar Gupta—bringing over 26 years of Ayurvedic practice to your personalized plan.',
    icon: 'heart',
  },
  {
    title: 'Flexible Scheduling',
    description: 'Morning, evening, and weekend online sessions designed to fit busy work and family lives.',
    icon: 'calendar',
  },
  {
    title: 'Continuous Guidance',
    description: 'Regular check-ins, plan refinements, and email support keep you confident every step of the way.',
    icon: 'message',
  },
] as const;

export const howItWorksSteps = [
  {
    step: '01',
    title: 'Schedule Your FREE Consultation',
    description: 'Pick a program focus and preferred time slot in under two minutes.',
  },
  {
    step: '02',
    title: 'Personalized Wellness Assessment',
    description: 'Discuss your health history, daily routine, digestion, and goals 1-on-1.',
  },
  {
    step: '03',
    title: 'Receive Your Custom Plan',
    description: 'Get a clear, practical diet, yoga, and lifestyle guide tailored to you.',
  },
  {
    step: '04',
    title: 'Ongoing Wellness Support',
    description: 'Refine your plan through regular check-ins as your energy and habits improve.',
  },
] as const;

export const testimonials = [
  {
    quote:
      'The personalized diet plan and gentle evening yoga helped me feel lighter, sleep deeper, and stay consistent without feeling overwhelmed.',
    author: 'Sarah M.',
    program: 'Whole-Body Wellness',
    rating: 5,
  },
  {
    quote:
      'Having one team guide my meals and breathing exercises made all the difference. Everything felt realistic for my workday schedule.',
    author: 'Michael R.',
    program: 'Liver Wellness Program',
    rating: 5,
  },
  {
    quote:
      'I had never done yoga before, and the online 1-on-1 sessions were so patient and encouraging. My stiffness and stress levels dropped within weeks.',
    author: 'Emily W.',
    program: 'Online Yoga Classes',
    rating: 5,
  },
] as const;

export interface FaqItem {
  id: string;
  category: 'Consultations' | 'Diet Plans' | 'Yoga' | 'Programs';
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    id: 'free-consult',
    category: 'Consultations',
    question: 'Is the initial consultation really free?',
    answer:
      'Yes. Your initial 15-minute discovery consultation is completely free with zero obligation. We learn about your goals and recommend the best program fit.',
  },
  {
    id: 'online-consult',
    category: 'Consultations',
    question: 'How do online consultations and sessions work?',
    answer:
      'All consultations and yoga sessions take place live online via video call. You can join comfortably from home anywhere in the USA or globally.',
  },
  {
    id: 'diet-personalized',
    category: 'Diet Plans',
    question: 'Are the diet plans personalized to my food preferences?',
    answer:
      'Absolutely. We build around your cultural foods, dietary preferences (vegetarian, vegan, or omnivore), cooking time, and digestive comfort.',
  },
  {
    id: 'yoga-beginner',
    category: 'Yoga',
    question: 'Do I need previous yoga experience to join?',
    answer:
      'Not at all. Most of our clients start as complete beginners. Every posture and breathing exercise is adapted to your mobility and comfort level.',
  },
  {
    id: 'programs-custom',
    category: 'Programs',
    question: 'Are Kidney and Liver Wellness programs customized?',
    answer:
      'Yes. Each specialized program is tailored to your daily routine and wellness goals, designed to complement your primary physician’s care.',
  },
];
