import type { StaticImageData } from 'next/image';
import heroGymFloorImg from '@/src/assets/images/hero_gym_floor_1796131529471.jpg';
import disciplineStrengthImg from '@/src/assets/images/discipline_strength_1796131530172.jpg';
import disciplineClassesImg from '@/src/assets/images/discipline_classes_1796131530575.jpg';
import disciplineMartialArtsImg from '@/src/assets/images/discipline_martial_arts_1796131531482.jpg';
import disciplinePersonalTrainingImg from '@/src/assets/images/discipline_personal_training_1796131530375.jpg';
import disciplineTherapiesImg from '@/src/assets/images/discipline_therapies_1796131530991.jpg';
import type { DisciplineCategory } from './scheduleCatalog';

export {
  DAYS_ORDER,
  INTEREST_OPTIONS,
  MEMBERSHIP_PLANS,
  PLANNER_EXAMPLES,
  TIMETABLE_CATEGORIES,
  TIMETABLE_SESSIONS,
  TRAINING_GOALS,
  type ClassSession,
  type DayOfWeek,
  type DisciplineCategory,
  type MembershipPlan,
  type PlanFeature,
} from './scheduleCatalog';

export interface NavItem {
  num: string;
  label: string;
  href: string;
}

export interface StatItem {
  value: string;
  accentSuffix?: string;
  label: string;
}

export interface DisciplineItem {
  id: string;
  indexLabel: string;
  title: string;
  shortDescription: string;
  tag: string;
  image: StaticImageData;
  imageAlt: string;
  overview: string;
  highlights: string[];
  scheduleSummary: string;
  includedInPlans: string[];
  leadCoach: string;
  timetableCategory?: DisciplineCategory;
}

export interface PassOption {
  id: string;
  label: string;
  priceLabel: string;
  isFree?: boolean;
}

export interface CoachProfile {
  id: string;
  indexLabel: string;
  name: string;
  role: string;
  specialties: string;
  bio: string;
  credentials: string;
}

export interface MemberLetter {
  id: string;
  quote: string;
  attribution: string;
  lead?: boolean;
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface OpeningHourRow {
  days: string;
  hours: string;
}

export const SITE_META = {
  brandName: 'The Hidden Gym',
  locationShort: 'Copperfield Mews, 14 Redchurch St, E2',
  independentTag: 'Independent · Est. Shoreditch',
  noFeesTag: 'No contracts · No joining fees',
  volLabel: 'Vol. 01 · A unique gym in London E2',
  coordinates: '51.5245° N, 0.0751° W',
  heroImage: heroGymFloorImg,
  heroImageAlt: 'The strength floor at The Hidden Gym in Copperfield Mews, London E2',
  heroFigCaptionLeft: 'Fig. 01 · The floor, Copperfield Mews',
  heroFigCaptionRight: 'E2',
};

export const NAV_ITEMS: NavItem[] = [
  { num: '01', label: 'Ethos', href: '#ethos' },
  { num: '02', label: 'Training', href: '#training' },
  { num: '03', label: 'Timetable', href: '#timetable' },
  { num: '04', label: 'Memberships', href: '#memberships' },
  { num: '05', label: 'Visit', href: '#visit' },
];

export const TICKER_ITEMS: string[] = [
  'No contracts',
  'No joining fees',
  'No admin fees',
  'First day free',
  'Three minutes from Shoreditch High St',
  'Open seven days',
];

export const ETHOS_CONTENT = {
  kickerNo: '01',
  kickerTitle: 'Ethos',
  subnote: "What a member said. We couldn't put it better.",
  ledePrefix:
    'A room where the coaches know your name, your last lift and your ',
  ledeAccent: 'bad knee',
  ledeSuffix: ', hidden in plain sight at Copperfield Mews, off Redchurch Street.',
  paragraphs: [
    "We built the gym we couldn't find: serious equipment and serious coaching, without the mirrors-and-menus attitude. Train alone, join a class, learn a martial art, or get patched up by our in-house therapists when life lands on you.",
    'Every membership rolls month to month. Leave whenever. Stay because you want to. Most stay for years.',
  ],
};

export const ETHOS_STATS: StatItem[] = [
  { value: '0', label: 'Contracts, ever' },
  { value: '40', accentSuffix: '+', label: 'Classes a month' },
  { value: '5', label: 'Disciplines, one roof' },
  { value: '3', label: 'Min from Shoreditch High St' },
];

export const DISCIPLINES: DisciplineItem[] = [
  {
    id: 'strength-floor',
    indexLabel: 'N°01',
    title: 'Strength Floor',
    shortDescription:
      'Free weights, plates, racks and room to think. Open across staffed hours, every day of the week.',
    tag: 'Gym',
    image: disciplineStrengthImg,
    imageAlt: 'Chalked hands gripping a loaded steel barbell on the strength floor',
    overview:
      'No waiting three deep for a squat rack or dodging ring-lights. Our main floor pairs calibrated iron plates, competition benches, Olympic platforms, and heavy kettlebells with enough breathing room to work through a proper session.',
    highlights: [
      'Six full power racks with deadlift platforms and Eleiko & York iron plates',
      'Competition kettlebells from 8kg to 48kg, dumbbells up to 60kg, and sled track',
      'Coaches on the floor throughout staffed hours for a form check or spot',
      'Quiet, chalk-friendly training atmosphere seven days a week',
    ],
    scheduleSummary: 'Open Mon–Fri 06:30–21:00 · Sat 09:00–17:00 · Sun 09:30–15:30',
    includedInPlans: [
      'Gym + Classes (£35/mo)',
      'Full: Single Martial Art (£60/mo)',
      'Full: All Martial Arts (£75/mo)',
      'Flexi & Day Passes',
    ],
    leadCoach: 'Callum Reid · Head Strength Coach',
    timetableCategory: 'Strength',
  },
  {
    id: 'classes',
    indexLabel: 'N°02',
    title: 'Classes',
    shortDescription:
      'Strength, conditioning, yoga and mobility in small rooms with real coaching and no performance.',
    tag: 'Timetable',
    image: disciplineClassesImg,
    imageAlt: 'Small-group kettlebell conditioning class led by a coach in natural light',
    overview:
      'Over forty classes a month capped at twelve people so the coach actually sees your posture, adjusts your load, and knows what you lifted last Tuesday. Built for progression rather than chaos.',
    highlights: [
      'Barbell Foundations & Lower/Upper Strength blocks tracked week to week',
      'Kettlebell & Ergometer Conditioning sessions focused on sustainable work capacity',
      'Lunchtime and evening Yoga & Mobility classes designed for stiff desk shoulders and hips',
      'Zero booking penalties and beginner-accessible scaling on every session',
    ],
    scheduleSummary: 'Morning (07:00), Lunchtime (12:30) & Evening (18:00–19:30) slots',
    includedInPlans: [
      'Gym + Classes (£35/mo)',
      'Full: Single Martial Art (£60/mo)',
      'Full: All Martial Arts (£75/mo)',
      'Flexi Pass (10 visits)',
    ],
    leadCoach: 'Maya Patel · Conditioning & Mobility Lead',
    timetableCategory: 'Conditioning',
  },
  {
    id: 'martial-arts',
    indexLabel: 'N°03',
    title: 'Martial Arts',
    shortDescription:
      'Karate, kickboxing and more with our resident clubs. Kids to adults, white belt to black.',
    tag: 'Club nights',
    image: disciplineMartialArtsImg,
    imageAlt: 'Martial arts students training pad work on canvas dojo mats',
    overview:
      'Home to longstanding independent East London clubs teaching traditional Kyokushin/Shotokan karate, Dutch-style kickboxing, and grappling fundamentals on dedicated canvas mats.',
    highlights: [
      'Resident black-belt sensei and competitive ring coaches with decades on the mat',
      'Structured belt gradings alongside welcoming beginner fundamentals nights',
      'Pad work, footwork, technical sparring (strictly optional), and conditioning',
      'Loan gloves and shin guards available for your first free trial session',
    ],
    scheduleSummary: 'Evening club nights Mon–Fri plus Saturday morning open mat & grading prep',
    includedInPlans: [
      'Full: Single Martial Art (£60/mo)',
      'Full: All Martial Arts (£75/mo)',
      'Day Pass (£10)',
    ],
    leadCoach: 'Sensei Kenji Sato & Tomoko Byrne',
    timetableCategory: 'Martial Arts',
  },
  {
    id: 'personal-training',
    indexLabel: 'N°04',
    title: 'Personal Training',
    shortDescription:
      'One-to-one coaching that starts where you are, not where Instagram is.',
    tag: '1 : 1',
    image: disciplinePersonalTrainingImg,
    imageAlt: 'Strength coach guiding a member through a barbell squat beside a power rack',
    overview:
      'Whether you have never touched a barbell, are returning from an old back injury, or want to peak for a powerlifting meet or fight camp, our coaches write programs around your real schedule and joints.',
    highlights: [
      'Comprehensive movement, posture, and strength baseline in your first session',
      'Individualized 8-week training blocks with direct coach check-ins',
      'Seamless handoff with our in-house osteopaths when rehab overlaps training',
      'Pay-as-you-go single sessions or monthly coaching blocks, never locked in',
    ],
    scheduleSummary: 'By appointment throughout staffed gym hours, seven days a week',
    includedInPlans: [
      'Available to all members and non-members by individual booking',
    ],
    leadCoach: 'Callum Reid & Hannah Osei',
  },
  {
    id: 'therapies',
    indexLabel: 'N°05',
    title: 'Therapies',
    shortDescription:
      'Physiotherapy, osteopathy and pain & mobility, in-house. Fix it, then train it.',
    tag: 'In-house',
    image: disciplineTherapiesImg,
    imageAlt: 'Quiet minimalist physiotherapy and osteopathy treatment room with natural light',
    overview:
      'Most clinics hand you a sheet of elastic-band exercises and send you away. Because our clinic sits ten paces from the lifting floor, our practitioners test, treat, and walk straight out onto the floor with you to rebuild load tolerance.',
    highlights: [
      'Registered Osteopathy, Sports Physiotherapy, and Deep-Tissue Soft Work',
      'Joint mobilization, dry needling, and return-to-barbell rehabilitation plans',
      'Direct coordination between your therapist and gym coach',
      'Open to members and local E2 residents without needing a gym membership',
    ],
    scheduleSummary: 'Clinic appointments Tue–Sat, daytime and early evening',
    includedInPlans: [
      'Member concession rates available on 45-min and 60-min clinic bookings',
    ],
    leadCoach: 'Dr. David Mensah (M.Ost) & Clara Vance (MCSP)',
    timetableCategory: 'Yoga & Mobility',
  },
];


export const PASS_OPTIONS: PassOption[] = [
  {
    id: 'flexi-pass',
    label: 'Flexi Pass: ten visits, gym + classes',
    priceLabel: '£40',
  },
  {
    id: 'day-pass',
    label: 'Day Pass: one visit, everything',
    priceLabel: '£10',
  },
  {
    id: 'first-visit',
    label: 'First visit: come and look around',
    priceLabel: 'Free',
    isFree: true,
  },
];

export const COACHES: CoachProfile[] = [
  {
    id: 'callum-reid',
    indexLabel: 'C.01',
    name: 'Callum Reid',
    role: 'Head Strength Coach',
    specialties: 'Barbell Strength · Powerlifting · 1:1 Coaching',
    bio: 'Twelve years coaching lifters across East London. Keeps programming straightforward, progressive, and grounded in solid joint mechanics.',
    credentials: 'UKSCA Accredited · British Weight Lifting Lv.2',
  },
  {
    id: 'maya-patel',
    indexLabel: 'C.02',
    name: 'Maya Patel',
    role: 'Conditioning & Mobility Lead',
    specialties: 'Kettlebells · Vinyasa · Joint Prep',
    bio: 'Bridges hard conditioning with calm range-of-motion work so desk-bound commuters stay resilient enough to train four days a week.',
    credentials: 'FRCms Mobility Specialist · 500hr Yoga Alliance',
  },
  {
    id: 'kenji-sato',
    indexLabel: 'C.03',
    name: 'Sensei Kenji Sato',
    role: 'Resident Karate Instructor',
    specialties: 'Traditional Karate · Kata · Junior & Adult Gradings',
    bio: 'Thirty years teaching inside East London dojos. Demands crisp basics, respect on the mat, and an open door for nervous first-timers.',
    credentials: '5th Dan Black Belt · Resident Club Lead',
  },
  {
    id: 'tomoko-byrne',
    indexLabel: 'C.04',
    name: 'Tomoko Byrne',
    role: 'Kickboxing Coach',
    specialties: 'Dutch Kickboxing · Padwork · Footwork',
    bio: 'Former amateur circuit champion running technical evening sessions that sharpen timing, guard discipline, and cardiovascular grit.',
    credentials: 'WAKO Level 3 Coach · First Aid & Safeguarding',
  },
  {
    id: 'david-mensah',
    indexLabel: 'T.05',
    name: 'Dr. David Mensah',
    role: 'Lead Osteopath',
    specialties: 'Osteopathy · Sports Rehab · Back & Shoulder Pain',
    bio: 'Works ten steps from the squat racks so treatment connects directly to how you hinge, press, and recover between sessions.',
    credentials: 'M.Ost (Hons) · GOsC Registered Practitioner',
  },
  {
    id: 'clara-vance',
    indexLabel: 'T.06',
    name: 'Clara Vance',
    role: 'Sports Physiotherapist',
    specialties: 'Physiotherapy · Return-to-Lifting · Tendon Rehab',
    bio: 'Helps members navigate stubborn knees, runners’ calves, and post-injury rebuilds without telling them to stop moving altogether.',
    credentials: 'MSc Physiotherapy · MCSP · HCPC Registered',
  },
];

export const MEMBER_LETTERS: MemberLetter[] = [
  {
    id: 'suzy',
    quote: 'This gym is the Cheers bar of all gyms. I love it.',
    attribution: 'Suzy Harris, Member',
    lead: true,
  },
  {
    id: 'mick',
    quote: 'The Hidden Gym is banging.',
    attribution: 'Mick McIntyre, Member',
  },
  {
    id: 'paola',
    quote: 'Great classes, fantastic trainers and the best atmosphere.',
    attribution: 'Paola Galan, Member',
  },
  {
    id: 'dominic',
    quote: 'Thanks for a F…..g awesome gym.',
    attribution: 'Dominic Woodman, Member',
  },
  {
    id: 'management',
    quote: 'Come on down and join us. Hope to see you soon.',
    attribution: 'The management, still waiting by the door',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'contracts',
    category: 'Memberships',
    question: 'Are there really no contracts, joining fees, or admin fees?',
    answer:
      'None at all. Every membership rolls month to month from the day you join. If your job moves or life changes, let us know before your next billing date and you are free to leave with zero cancellation penalties.',
  },
  {
    id: 'first-visit',
    category: 'First Visit',
    question: 'What is included in my free first day pass?',
    answer:
      'Your first visit is completely free. Come down to Copperfield Mews, meet the team on the desk, use the strength floor, or jump into a scheduled class on the timetable. No hard sell at the end.',
  },
  {
    id: 'martial-arts-gear',
    category: 'Martial Arts',
    question: 'Do I need my own gi or gloves for a first martial arts class?',
    answer:
      'No. Wear comfortable training kit without zips or pockets and bring water. We have clean loan pads and gloves on site for trial sessions; once you settle in, your coach can advise on the right kit.',
  },
  {
    id: 'therapies-access',
    category: 'Therapies',
    question: 'Can I book physiotherapy or osteopathy without being a gym member?',
    answer:
      'Yes. Our in-house clinic room is open to everyone in E2 and beyond. Gym members receive concession rates on 45-minute and 60-minute appointments.',
  },
  {
    id: 'peak-times',
    category: 'Floor & Facilities',
    question: 'How busy does the strength floor get before and after work?',
    answer:
      'Even at 08:00 or 18:00, our six racks and open lifting platforms keep things moving without queue chaos. Changing rooms, showers, lockers, and filtered water are all included.',
  },
];

export const VISIT_INFO = {
  kickerNo: '08',
  kickerTitle: 'Visit · Off Redchurch Street',
  addressLines: [
    'Copperfield Mews',
    '14 Redchurch Street',
    'London E2 7DP',
    '3 min from Shoreditch High St · 6 min from Liverpool St',
  ],
  hours: [
    { days: 'Mon – Fri', hours: '06:30 – 21:00' },
    { days: 'Saturday', hours: '09:00 – 17:00' },
    { days: 'Sunday', hours: '09:30 – 15:30' },
  ] as OpeningHourRow[],
  phoneDisplay: '020 7946 0418',
  phoneHref: 'tel:+442079460418',
  emailDisplay: 'frontdesk@hiddengym.london',
  emailHref: 'mailto:frontdesk@hiddengym.london',
};


