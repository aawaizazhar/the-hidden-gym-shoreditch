export type DisciplineCategory =
  | 'Strength'
  | 'Conditioning'
  | 'Yoga & Mobility'
  | 'Martial Arts';

export type DayOfWeek = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';

export interface ClassSession {
  id: string;
  day: DayOfWeek;
  startTime: string;
  endTime: string;
  duration: string;
  title: string;
  category: DisciplineCategory;
  coach: string;
  level: string;
  studioArea: string;
}

export interface PlanFeature {
  label: string;
  included: boolean;
}

export interface MembershipPlan {
  id: string;
  name: string;
  price: number;
  unit: string;
  featured?: boolean;
  flagLabel?: string;
  features: PlanFeature[];
  interestValue: string;
}

export const DAYS_ORDER: DayOfWeek[] = [
  'Mon',
  'Tue',
  'Wed',
  'Thu',
  'Fri',
  'Sat',
  'Sun',
];

export const TIMETABLE_CATEGORIES: DisciplineCategory[] = [
  'Strength',
  'Conditioning',
  'Yoga & Mobility',
  'Martial Arts',
];

export const TIMETABLE_SESSIONS: ClassSession[] = [
  {
    id: 'mon-0700',
    day: 'Mon',
    startTime: '07:00',
    endTime: '07:50',
    duration: '50m',
    title: 'Barbell Foundations',
    category: 'Strength',
    coach: 'Callum Reid',
    level: 'All levels',
    studioArea: 'Strength Floor',
  },
  {
    id: 'mon-1230',
    day: 'Mon',
    startTime: '12:30',
    endTime: '13:15',
    duration: '45m',
    title: 'Desk Reset Mobility',
    category: 'Yoga & Mobility',
    coach: 'Maya Patel',
    level: 'Open',
    studioArea: 'Mat Studio',
  },
  {
    id: 'mon-1815',
    day: 'Mon',
    startTime: '18:15',
    endTime: '19:05',
    duration: '50m',
    title: 'Kettlebell & Erg Conditioning',
    category: 'Conditioning',
    coach: 'Maya Patel',
    level: 'Scaled',
    studioArea: 'Main Arch',
  },
  {
    id: 'mon-1930',
    day: 'Mon',
    startTime: '19:30',
    endTime: '20:45',
    duration: '75m',
    title: 'Traditional Karate Club',
    category: 'Martial Arts',
    coach: 'Sensei Kenji Sato',
    level: 'White to Black',
    studioArea: 'Dojo Mats',
  },
  {
    id: 'tue-0715',
    day: 'Tue',
    startTime: '07:15',
    endTime: '08:00',
    duration: '45m',
    title: 'Engine & Sled Intervals',
    category: 'Conditioning',
    coach: 'Maya Patel',
    level: 'All levels',
    studioArea: 'Main Arch',
  },
  {
    id: 'tue-1800',
    day: 'Tue',
    startTime: '18:00',
    endTime: '18:55',
    duration: '55m',
    title: 'Lower Body Strength',
    category: 'Strength',
    coach: 'Callum Reid',
    level: 'Intermediate',
    studioArea: 'Strength Floor',
  },
  {
    id: 'tue-1915',
    day: 'Tue',
    startTime: '19:15',
    endTime: '20:30',
    duration: '75m',
    title: 'Dutch Kickboxing & Pads',
    category: 'Martial Arts',
    coach: 'Tomoko Byrne',
    level: 'All levels',
    studioArea: 'Dojo Mats',
  },
  {
    id: 'wed-0700',
    day: 'Wed',
    startTime: '07:00',
    endTime: '07:50',
    duration: '50m',
    title: 'Upper Pull & Press',
    category: 'Strength',
    coach: 'Callum Reid',
    level: 'All levels',
    studioArea: 'Strength Floor',
  },
  {
    id: 'wed-1230',
    day: 'Wed',
    startTime: '12:30',
    endTime: '13:15',
    duration: '45m',
    title: 'Vinyasa for Lifters',
    category: 'Yoga & Mobility',
    coach: 'Maya Patel',
    level: 'Open',
    studioArea: 'Mat Studio',
  },
  {
    id: 'wed-1830',
    day: 'Wed',
    startTime: '18:30',
    endTime: '19:30',
    duration: '60m',
    title: 'Karate Fundamentals & Kata',
    category: 'Martial Arts',
    coach: 'Sensei Kenji Sato',
    level: 'Beginners welcome',
    studioArea: 'Dojo Mats',
  },
  {
    id: 'thu-0715',
    day: 'Thu',
    startTime: '07:15',
    endTime: '08:05',
    duration: '50m',
    title: 'Kettlebell Strength & Flow',
    category: 'Conditioning',
    coach: 'Maya Patel',
    level: 'All levels',
    studioArea: 'Main Arch',
  },
  {
    id: 'thu-1815',
    day: 'Thu',
    startTime: '18:15',
    endTime: '19:10',
    duration: '55m',
    title: 'Spine, Hip & Shoulder Rehab',
    category: 'Yoga & Mobility',
    coach: 'Clara Vance',
    level: 'Open',
    studioArea: 'Mat Studio',
  },
  {
    id: 'thu-1930',
    day: 'Thu',
    startTime: '19:30',
    endTime: '20:45',
    duration: '75m',
    title: 'Kickboxing Sparring & Clinch',
    category: 'Martial Arts',
    coach: 'Tomoko Byrne',
    level: '6+ months exp',
    studioArea: 'Dojo Mats',
  },
  {
    id: 'fri-0700',
    day: 'Fri',
    startTime: '07:00',
    endTime: '07:50',
    duration: '50m',
    title: 'Full-Body Iron Circuit',
    category: 'Strength',
    coach: 'Callum Reid',
    level: 'All levels',
    studioArea: 'Strength Floor',
  },
  {
    id: 'fri-1745',
    day: 'Fri',
    startTime: '17:45',
    endTime: '18:35',
    duration: '50m',
    title: 'Friday Conditioning Club',
    category: 'Conditioning',
    coach: 'Maya Patel',
    level: 'Scaled',
    studioArea: 'Main Arch',
  },
  {
    id: 'sat-0930',
    day: 'Sat',
    startTime: '09:30',
    endTime: '10:45',
    duration: '75m',
    title: 'Saturday Open Mat & Padwork',
    category: 'Martial Arts',
    coach: 'Sensei Kenji Sato',
    level: 'All levels',
    studioArea: 'Dojo Mats',
  },
  {
    id: 'sat-1100',
    day: 'Sat',
    startTime: '11:00',
    endTime: '12:00',
    duration: '60m',
    title: 'Olympic & Heavy Barbell Club',
    category: 'Strength',
    coach: 'Callum Reid',
    level: 'All levels',
    studioArea: 'Strength Floor',
  },
  {
    id: 'sun-1030',
    day: 'Sun',
    startTime: '10:30',
    endTime: '11:30',
    duration: '60m',
    title: 'Sunday Slow Mobility & Breath',
    category: 'Yoga & Mobility',
    coach: 'Maya Patel',
    level: 'Open',
    studioArea: 'Mat Studio',
  },
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'gym-classes',
    name: 'Gym + Classes',
    price: 35,
    unit: '/ month',
    features: [
      { label: 'Strength floor, all staffed hours', included: true },
      { label: 'Strength, conditioning & mobility classes', included: true },
      { label: 'Martial arts', included: false },
    ],
    interestValue: 'Gym + Classes (£35/mo)',
  },
  {
    id: 'single-martial-art',
    name: 'Full: Single Martial Art',
    price: 60,
    unit: '/ month',
    features: [
      { label: 'Strength floor, all staffed hours', included: true },
      { label: 'Strength, conditioning & mobility classes', included: true },
      { label: 'One martial art, all levels', included: true },
    ],
    interestValue: 'Full: Single Martial Art (£60/mo)',
  },
  {
    id: 'all-martial-arts',
    name: 'Full: All Martial Arts',
    price: 75,
    unit: '/ month',
    featured: true,
    flagLabel: 'Most taken ✳',
    features: [
      { label: 'Strength floor, all staffed hours', included: true },
      { label: 'Strength, conditioning & mobility classes', included: true },
      { label: 'All martial arts, all clubs', included: true },
    ],
    interestValue: 'Full: All Martial Arts (£75/mo)',
  },
];

export const TRAINING_GOALS = [
  'Strength floor & free weights',
  'Group classes & conditioning',
  'Martial arts (Karate / Kickboxing)',
  'Personal training (1 : 1)',
  'Physiotherapy or osteopathy',
  'Just coming to look around',
];

export const INTEREST_OPTIONS = [
  'First visit: Free Day Pass',
  'Gym + Classes (£35/mo)',
  'Full: Single Martial Art (£60/mo)',
  'Full: All Martial Arts (£75/mo)',
  'Flexi Pass: 10 visits (£40)',
  'Day Pass (£10)',
];

export const PLANNER_EXAMPLES = [
  'Desk worker with stiff shoulders, free Tue and Thu evenings',
  'Beginner to lifting, 2 morning strength sessions and 1 weekend class',
  'Want to try kickboxing or karate after work plus some mobility',
];
