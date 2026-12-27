export const whyChooseItems = [
  {
    title: 'Personalized Ayurvedic Plans',
    description: 'Every nutrition, herbal lifestyle, and yoga roadmap is crafted around your condition, body, and schedule.',
    icon: 'sparkles',
  },
  {
    title: 'Online & In-Clinic Care',
    description: 'Consult online from anywhere, or visit our clinic at Conductor Colony, Burari, Delhi 110084.',
    icon: 'laptop',
  },
  {
    title: 'Root-Cause Holistic Approach',
    description: 'We unite classical Ayurvedic wisdom, tailored nutrition, and mindful movement instead of isolated quick fixes.',
    icon: 'compass',
  },
  {
    title: '26+ Years Ayurvedic Experience',
    description:
      'Treatments guided by Dr. Vijay Kumar Gupta—bringing over 26 years of Ayurvedic practice to your personalized plan.',
    icon: 'heart',
  },
  {
    title: 'Flexible Scheduling',
    description: 'Morning, evening, and weekend consultations designed to fit busy work and family lives.',
    icon: 'calendar',
  },
  {
    title: 'Continuous Guidance',
    description: 'Regular check-ins, plan refinements, and on-call support keep you confident every step of the way.',
    icon: 'message',
  },
] as const;

export const howItWorksSteps = [
  {
    step: '01',
    title: 'Schedule Your FREE Consultation',
    description: 'Pick your health condition and preferred time slot in under two minutes, or call +91-9717748093.',
  },
  {
    step: '02',
    title: 'Personalized Ayurvedic Assessment',
    description: 'Discuss your health history, daily routine, digestion, and reports 1-on-1 with Dr. Gupta.',
  },
  {
    step: '03',
    title: 'Receive Your Custom Treatment Plan',
    description: 'Get a clear, practical Ayurvedic diet, lifestyle, and yoga guide tailored to your condition.',
  },
  {
    step: '04',
    title: 'Ongoing Recovery Support',
    description: 'Refine your plan through regular follow-ups as your comfort, energy, and health improve.',
  },
] as const;

export const testimonials = [
  {
    quote:
      'The personalized diet plan and Ayurvedic routine helped me feel lighter, sleep deeper, and manage my digestion consistently.',
    author: 'Rajesh S.',
    program: 'Kidney Disease Care',
    rating: 5,
  },
  {
    quote:
      'Having Dr. Gupta guide my meals and daily habits made all the difference. Everything felt practical and easy to follow.',
    author: 'Meera K.',
    program: 'Liver Disorders Care',
    rating: 5,
  },
  {
    quote:
      'My joint stiffness and daily discomfort improved steadily with the tailored diet and gentle movement guidance.',
    author: 'Anil V.',
    program: 'Arthritis Care',
    rating: 5,
  },
] as const;

export interface FaqItem {
  id: string;
  category: 'Consultations' | 'Treatments' | 'Diet & Yoga';
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    id: 'free-consult',
    category: 'Consultations',
    question: 'Is the initial consultation really free?',
    answer:
      'Yes. Your initial 15-minute discovery consultation is completely free with zero obligation. You can book online or call +91-9717748093.',
  },
  {
    id: 'online-and-clinic',
    category: 'Consultations',
    question: 'How do online and in-clinic consultations work?',
    answer:
      'You can consult live online via voice call from anywhere, or visit our clinic in person at Conductor Colony, Burari, Delhi 110084.',
  },
  {
    id: 'diet-personalized',
    category: 'Diet & Yoga',
    question: 'Are the diet plans personalized to my food preferences?',
    answer:
      'Absolutely. We build around your cultural foods, dietary preferences (vegetarian, vegan, or omnivore), cooking time, and digestive comfort.',
  },
  {
    id: 'yoga-beginner',
    category: 'Diet & Yoga',
    question: 'Do I need previous yoga experience to follow the movement guidance?',
    answer:
      'Not at all. Every posture and breathing exercise is adapted to your mobility, age, and comfort level.',
  },
  {
    id: 'treatments-custom',
    category: 'Treatments',
    question: 'Are Ayurvedic treatments customized for each condition?',
    answer:
      'Yes. Whether you are seeking support for Kidney Disease, Liver Disorders, Diabetes, PCOD, Arthritis, or other conditions, every plan is tailored to your health history and current medical care.',
  },
];
