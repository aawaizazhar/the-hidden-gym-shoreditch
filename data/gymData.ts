import type { StaticImageData } from 'next/image';
import heroGymFloorImg from '@/src/assets/images/hero_gym_floor_1796131529471.jpg';
import disciplineStrengthImg from '@/src/assets/images/discipline_strength_1796131530172.jpg';
import disciplineClassesImg from '@/src/assets/images/discipline_classes_1796131530575.jpg';
import disciplineMartialArtsImg from '@/src/assets/images/discipline_martial_arts_1796131531482.jpg';
import disciplinePersonalTrainingImg from '@/src/assets/images/discipline_personal_training_1796131530375.jpg';
import disciplineTherapiesImg from '@/src/assets/images/discipline_therapies_1796131530991.jpg';
import trainerCallumReidImg from '@/src/assets/images/trainer_callum_reid_1796322750699.jpg';
import trainerMayaPatelImg from '@/src/assets/images/trainer_maya_patel_1796322749975.jpg';
import trainerKenjiSatoImg from '@/src/assets/images/trainer_kenji_sato_1796322750936.jpg';
import trainerTomokoByrneImg from '@/src/assets/images/trainer_tomoko_byrne_1796322750478.jpg';
import trainerDavidMensahImg from '@/src/assets/images/trainer_david_mensah_1796322751178.jpg';
import trainerClaraVanceImg from '@/src/assets/images/trainer_clara_vance_1796322752078.jpg';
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
  visitCtaLabel: string;
  timetableCategory?: DisciplineCategory | 'All';
}

export interface PassOption {
  id: string;
  label: string;
  priceLabel: string;
  interestValue: string;
  isFree?: boolean;
}

export interface TrainingFormatItem {
  format: string;
  detail: string;
}

export interface TrainerProfile {
  id: string;
  indexLabel: string;
  name: string;
  role: string;
  specialties: string;
  image: StaticImageData;
  imageAlt: string;
  bio: string;
  overview: string;
  specializations: string[];
  expertise: string[];
  trainingTypes: TrainingFormatItem[];
  credentials: string;
  availability: string;
  visitCtaLabel: string;
  timetableCategory?: DisciplineCategory;
  defaultPassGoal: string;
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
  { num: '01', label: 'Ethos', href: '/ethos' },
  { num: '02', label: 'Training', href: '/training' },
  { num: '03', label: 'Timetable', href: '/timetable' },
  { num: '04', label: 'Membership', href: '/membership' },
  { num: '05', label: 'Trainers', href: '/trainers' },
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
  { value: '18', label: 'Weekly classes (70+ a month)' },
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
      'First visit: Free Day Pass',
      'Day Pass (£10)',
      'Flexi Pass: 10 visits (£40)',
      'Gym + Classes (£35/mo)',
      'Full: Single Martial Art (£60/mo)',
      'Full: All Martial Arts (£75/mo)',
    ],
    leadCoach: 'Callum Reid · Head Strength Coach',
    visitCtaLabel: 'Book free first visit',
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
      '18 weekly classes (70+ a month), each capped at twelve people so the coach actually sees your posture, adjusts your load, and knows what you lifted last Tuesday. Built for progression rather than chaos.',
    highlights: [
      'Barbell Foundations & Lower/Upper Strength blocks tracked week to week',
      'Kettlebell & Ergometer Conditioning sessions focused on sustainable work capacity',
      'Lunchtime and evening Yoga & Mobility classes designed for stiff desk shoulders and hips',
      'Zero booking penalties and beginner-accessible scaling on every session',
    ],
    scheduleSummary:
      'Morning (07:00–08:05), Lunchtime (12:30) & Evening (17:45–19:10) plus weekend slots',
    includedInPlans: [
      'First visit: Free Day Pass',
      'Day Pass (£10)',
      'Flexi Pass: 10 visits (£40)',
      'Gym + Classes (£35/mo)',
      'Full: Single Martial Art (£60/mo)',
      'Full: All Martial Arts (£75/mo)',
    ],
    leadCoach: 'Maya Patel & Callum Reid',
    visitCtaLabel: 'Book free first visit',
    timetableCategory: 'All',
  },
  {
    id: 'martial-arts',
    indexLabel: 'N°03',
    title: 'Martial Arts',
    shortDescription:
      'Karate and kickboxing with our resident clubs. Adult classes, white belt to black.',
    tag: 'Club nights',
    image: disciplineMartialArtsImg,
    imageAlt: 'Martial arts students training pad work on canvas dojo mats',
    overview:
      'Home to longstanding independent East London clubs teaching traditional Shotokan and Kyokushin karate alongside Dutch-style kickboxing on dedicated canvas mats.',
    highlights: [
      'Resident black-belt sensei and competitive ring coaches with decades on the mat',
      'Structured belt gradings alongside welcoming beginner fundamentals nights',
      'Pad work, footwork, technical sparring (strictly optional), and conditioning',
      'Loan gloves and pads available for your free first visit or day-pass session',
    ],
    scheduleSummary: 'Evening club nights Mon–Thu plus Saturday morning open mat & grading prep',
    includedInPlans: [
      'First visit: Free Day Pass',
      'Day Pass (£10)',
      'Full: Single Martial Art (£60/mo)',
      'Full: All Martial Arts (£75/mo)',
    ],
    leadCoach: 'Sensei Kenji Sato & Tomoko Byrne',
    visitCtaLabel: 'Book free first visit',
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
      'Seamless handoff with our in-house osteopath and physiotherapist when rehab overlaps training',
      'Pay-as-you-go single sessions or monthly coaching blocks, never locked in',
    ],
    scheduleSummary: 'By appointment throughout staffed gym hours, seven days a week',
    includedInPlans: [
      'Available to all members and non-members by individual booking',
    ],
    leadCoach: 'Callum Reid, Maya Patel & Tomoko Byrne',
    visitCtaLabel: 'Enquire or book visit',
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
    visitCtaLabel: 'Enquire or book visit',
  },
];


export const PASS_OPTIONS: PassOption[] = [
  {
    id: 'flexi-pass',
    label: 'Flexi Pass: ten visits, gym + fitness classes',
    priceLabel: '£40',
    interestValue: 'Flexi Pass: 10 visits (£40)',
  },
  {
    id: 'day-pass',
    label: 'Day Pass: one visit, everything (inc. martial arts)',
    priceLabel: '£10',
    interestValue: 'Day Pass (£10)',
  },
  {
    id: 'first-visit',
    label: 'First visit: full day pass (gym, classes or martial arts)',
    priceLabel: 'Free',
    interestValue: 'First visit: Free Day Pass',
    isFree: true,
  },
];

export const TRAINERS: TrainerProfile[] = [
  {
    id: 'callum-reid',
    indexLabel: 'C.01',
    name: 'Callum Reid',
    role: 'Head Strength Coach',
    specialties: 'Barbell Strength · Powerlifting · 1:1 Coaching',
    image: trainerCallumReidImg,
    imageAlt:
      'Callum Reid standing beside cast iron barbell plates and squat racks in the main brick arch',
    bio: 'Twelve years coaching lifters across East London. Keeps programming straightforward, progressive, and grounded in solid joint mechanics.',
    overview:
      'Callum oversees the main strength floor at Copperfield Mews, guiding first-time lifters through safe barbell foundations and helping competitive powerlifters build steady totals without wrecking their joints.',
    specializations: [
      'Competition & recreational powerlifting',
      'Squat, bench press & deadlift mechanics',
      'Long-horizon strength periodization',
      'Joint-friendly barbell return after niggles',
    ],
    expertise: [
      'Twelve years coaching East London floor lifters and club powerlifters',
      'Real-time technical cues on the platform without clunky rigid templates',
      'Structuring sustainable three-to-four-day training splits around office hours',
    ],
    trainingTypes: [
      {
        format: '1:1 Strength Coaching',
        detail:
          'Custom 8-week lifting blocks with weekly technique checks and steady load progression.',
      },
      {
        format: 'Small-Group Strength Classes',
        detail:
          'Coaches Barbell Foundations, Lower Body Strength, and Saturday Heavy Barbell Club.',
      },
      {
        format: 'Floor Check-Ins & Spotting',
        detail:
          'On the strength floor during staffed shifts for quick grip, stance, or bracing feedback.',
      },
    ],
    credentials: 'UKSCA Accredited · British Weight Lifting Lv.2',
    availability: 'Mon–Wed, Fri & Sat · Morning and evening floor shifts',
    visitCtaLabel: 'Book free session',
    timetableCategory: 'Strength',
    defaultPassGoal: 'Strength floor & free weights',
  },
  {
    id: 'maya-patel',
    indexLabel: 'C.02',
    name: 'Maya Patel',
    role: 'Conditioning & Mobility Lead',
    specialties: 'Kettlebells · Vinyasa · Joint Prep',
    image: trainerMayaPatelImg,
    imageAlt:
      'Maya Patel holding a kettlebell inside the natural-light conditioning studio',
    bio: 'Bridges hard conditioning with calm range-of-motion work so desk-bound commuters stay resilient enough to train four days a week.',
    overview:
      'Maya runs our conditioning and mobility curriculum so heavy lifters keep their shoulders and hips moving freely, and busy commuters build an athletic engine without burning out.',
    specializations: [
      'Hardstyle kettlebell ballistics & grinds',
      'Sled, ergometer & aerobic threshold work',
      'Thoracic, hip & shoulder joint mobility',
      'Vinyasa breathwork & active recovery',
    ],
    expertise: [
      'Functional Range Conditioning (FRCms) end-range strength assessment',
      'Translating stiff desk posture into pain-free overhead and squat positions',
      'Scaling mixed-ability small-group engine intervals cleanly for every fitness base',
    ],
    trainingTypes: [
      {
        format: 'Conditioning & Mobility Classes',
        detail:
          'Leads Desk Reset Mobility, Engine & Sled Intervals, Vinyasa for Lifters, and Sunday Breath.',
      },
      {
        format: '1:1 Mobility & Engine Prep',
        detail:
          'Individualized joint-range and kettlebell programming built to complement lifting days.',
      },
      {
        format: 'Lunchtime Posture Resets',
        detail:
          'Focused 45-minute midday mobility work tailored for E2 studio and office teams.',
      },
    ],
    credentials: 'FRCms Mobility Specialist · 500hr Yoga Alliance',
    availability: 'Mon–Fri & Sun · Morning, lunchtime and evening slots',
    visitCtaLabel: 'Book free session',
    timetableCategory: 'Conditioning',
    defaultPassGoal: 'Group classes & conditioning',
  },
  {
    id: 'kenji-sato',
    indexLabel: 'C.03',
    name: 'Sensei Kenji Sato',
    role: 'Resident Karate Instructor',
    specialties: 'Traditional Karate · Kata · Gradings',
    image: trainerKenjiSatoImg,
    imageAlt:
      'Sensei Kenji Sato seated in a heavy white cotton karate gi on canvas dojo mats',
    bio: 'Thirty years teaching inside East London dojos. Demands crisp basics, respect on the mat, and an open door for nervous first-timers.',
    overview:
      'Sensei Sato leads the resident karate club at Copperfield Mews, holding an unhurried, disciplined space on the canvas mats where adult beginners learn beside seasoned black belts.',
    specializations: [
      'Traditional Shotokan & Kyokushin basics',
      'Kata structure, balance & hip power',
      'Partner timing & pad fundamentals',
      'Adult kyu & dan belt grading prep',
    ],
    expertise: [
      'Three decades instructing East London dojo students from white belt to 3rd Dan',
      'Calm, methodical onboarding for complete beginners and returning martial artists',
      'Developing posture, timing, and mental composure under controlled pressure',
    ],
    trainingTypes: [
      {
        format: 'Evening Karate Club Nights',
        detail:
          'Monday full club sessions and Wednesday Fundamentals & Kata classes.',
      },
      {
        format: 'Saturday Open Mat & Padwork',
        detail:
          'Technical drills, stance refinement, and seasonal kyu and dan grading preparation.',
      },
      {
        format: 'Private Kata & Technique Tuition',
        detail:
          'Focused 1:1 mat sessions for grading candidates and advanced syllabus work.',
      },
    ],
    credentials: '5th Dan Black Belt · Resident Club Lead',
    availability: 'Mon & Wed evenings · Sat morning open mat',
    visitCtaLabel: 'Book free session',
    timetableCategory: 'Martial Arts',
    defaultPassGoal: 'Martial arts (Karate / Kickboxing)',
  },
  {
    id: 'tomoko-byrne',
    indexLabel: 'C.04',
    name: 'Tomoko Byrne',
    role: 'Kickboxing Coach',
    specialties: 'Dutch Kickboxing · Padwork · Footwork',
    image: trainerTomokoByrneImg,
    imageAlt:
      'Tomoko Byrne with cotton hand wraps beside heavy leather bags in the dojo',
    bio: 'Former amateur circuit champion running technical evening sessions that sharpen timing, guard discipline, and cardiovascular grit.',
    overview:
      'Tomoko teaches Dutch-style kickboxing rooted in crisp ring footwork, clean punch-to-low-kick combinations, and tight guard habits. Newcomers train safely on pads and bags with zero obligation to spar.',
    specializations: [
      'Dutch kickboxing angles & combinations',
      'Thai pad & heavy bag power mechanics',
      'Guard discipline, checks & ring defense',
      'Combat-specific anaerobic conditioning',
    ],
    expertise: [
      'Former UK amateur circuit champion bringing real ring craft to group mats',
      'Teaching relaxed rotational kicks and crisp boxing fundamentals to first-timers',
      'Structured partner drills with strict control and optional technical sparring',
    ],
    trainingTypes: [
      {
        format: 'Evening Padwork & Footwork',
        detail:
          'Tuesday Dutch Kickboxing & Pads suitable for beginners and regulars alike.',
      },
      {
        format: 'Sparring & Clinch Sessions',
        detail:
          'Thursday controlled technical rounds for members with 6+ months mat experience.',
      },
      {
        format: '1:1 Padwork & Conditioning',
        detail:
          'Private 45-minute pad sessions sharp on cardio, stance balance, and combo flow.',
      },
    ],
    credentials: 'WAKO Level 3 Coach · First Aid & Safeguarding',
    availability: 'Tue & Thu evenings · Private daytime pad slots by arrangement',
    visitCtaLabel: 'Book free session',
    timetableCategory: 'Martial Arts',
    defaultPassGoal: 'Martial arts (Karate / Kickboxing)',
  },
  {
    id: 'david-mensah',
    indexLabel: 'T.05',
    name: 'Dr. David Mensah',
    role: 'Lead Osteopath',
    specialties: 'Osteopathy · Sports Rehab · Joint Care',
    image: trainerDavidMensahImg,
    imageAlt:
      'Dr. David Mensah inside the brick and oak osteopathy treatment room',
    bio: 'Works ten steps from the squat racks so treatment connects directly to how you hinge, press, and recover between sessions.',
    overview:
      'Dr. Mensah directs our in-house osteopathy room, pairing hands-on joint mobilization with immediate movement testing on the training floor so recovery translates straight back into confident lifting.',
    specializations: [
      'Structural osteopathy & joint mobilization',
      'Lower-back, neck & shoulder pain care',
      'Myofascial release & dry needling',
      'Coach-coordinated return-to-lifting plans',
    ],
    expertise: [
      'Master of Osteopathy treating lifters, combat athletes, and desk workers',
      'Diagnosing load-tolerance bottlenecks across hinges, presses, and overhead work',
      'Handing practical exercise adjustments directly to your gym coach',
    ],
    trainingTypes: [
      {
        format: '45 & 60-Min Osteopathy Clinic',
        detail:
          'Full orthopaedic assessment, manual treatment, and practical take-home loading plan.',
      },
      {
        format: 'Floor Movement Diagnostics',
        detail:
          'Testing painful squat, hinge, or pressing mechanics directly beside the racks.',
      },
      {
        format: 'Preventative Maintenance Sessions',
        detail:
          'Regular soft-tissue and joint check-ins at member concession clinic rates.',
      },
    ],
    credentials: 'M.Ost (Hons) · GOsC Registered Practitioner',
    availability: 'Tue–Sat · Daytime and early evening clinic hours',
    visitCtaLabel: 'Enquire or book visit',
    defaultPassGoal: 'Physiotherapy or osteopathy',
  },
  {
    id: 'clara-vance',
    indexLabel: 'T.06',
    name: 'Clara Vance',
    role: 'Sports Physiotherapist',
    specialties: 'Physiotherapy · Return-to-Lifting · Tendon Rehab',
    image: trainerClaraVanceImg,
    imageAlt:
      'Clara Vance holding training notes beside wooden stall bars in the rehab studio',
    bio: 'Helps members navigate stubborn knees, runners’ calves, and post-injury rebuilds without telling them to stop moving altogether.',
    overview:
      'Clara focuses on progressive tendon rehabilitation, post-operative knee and shoulder recovery, and durable running mechanics. She keeps injured athletes training safely inside their current pain tolerance.',
    specializations: [
      'Achilles, patellar & gluteal tendon rehab',
      'Post-surgical knee, hip & shoulder care',
      'Endurance & marathon strength durability',
      'Spine, hip & shoulder resilience coaching',
    ],
    expertise: [
      'MSc Sports Physiotherapy connecting clinical testing with measurable gym strength',
      'Building heavy-slow-resistance and isometric blocks for stubborn tendon injuries',
      'Leading small-group rehab and joint resilience classes on Thursday evenings',
    ],
    trainingTypes: [
      {
        format: '1:1 Sports Physiotherapy',
        detail:
          'Diagnostic evaluation, objective strength testing, and progressive gym rehab blocks.',
      },
      {
        format: 'Spine, Hip & Shoulder Rehab Class',
        detail:
          'Weekly Thursday evening small-group movement session in the Mat Studio.',
      },
      {
        format: 'Return-to-Running & Marathon Prep',
        detail:
          'Targeted calf, soleus, and plyometric capacity progressions for East London runners.',
      },
    ],
    credentials: 'MSc Physiotherapy · MCSP · HCPC Registered',
    availability: 'Tue, Thu, Fri & Sat · Clinic hours & Thu 18:15 class',
    visitCtaLabel: 'Enquire or book visit',
    timetableCategory: 'Yoga & Mobility',
    defaultPassGoal: 'Physiotherapy or osteopathy',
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
    category: 'Membership',
    question: 'Are there really no contracts, joining fees, or admin fees?',
    answer:
      'None at all. Every membership rolls month to month from the day you join. If your job moves or life changes, let us know before your next billing date and you are free to leave with zero cancellation penalties.',
  },
  {
    id: 'first-visit',
    category: 'First Visit',
    question: 'What is included in my free first day pass?',
    answer:
      'Your first visit is completely free. Come down to Copperfield Mews, meet the team on the desk, use the strength floor, or join a scheduled class or martial arts session on the timetable. No hard sell at the end.',
  },
  {
    id: 'martial-arts-gear',
    category: 'Martial Arts',
    question: 'Do I need my own gi or gloves for a first martial arts class?',
    answer:
      'No. Wear comfortable training kit without zips or pockets and bring water. We have clean loan pads and gloves on site for your free first visit or day-pass session; once you settle in, your coach can advise on the right kit.',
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

export const DISCIPLINE_GOAL_MAP: Record<string, string> = {
  'strength-floor': 'Strength floor & free weights',
  classes: 'Group classes & conditioning',
  'martial-arts': 'Martial arts (Karate / Kickboxing)',
  'personal-training': 'Personal training (1 : 1)',
  therapies: 'Physiotherapy or osteopathy',
};

export function getDisciplineBySlug(slug: string): DisciplineItem | undefined {
  return DISCIPLINES.find((item) => item.id === slug);
}

export function getTrainerBySlug(slug: string): TrainerProfile | undefined {
  return TRAINERS.find((trainer) => trainer.id === slug);
}

export function getTrainersForDiscipline(
  discipline: DisciplineItem
): TrainerProfile[] {
  const byCategory: Record<string, string[]> = {
    'strength-floor': ['callum-reid'],
    classes: ['maya-patel', 'callum-reid'],
    'martial-arts': ['kenji-sato', 'tomoko-byrne'],
    'personal-training': ['callum-reid', 'maya-patel', 'tomoko-byrne'],
    therapies: ['david-mensah', 'clara-vance'],
  };
  const ids = byCategory[discipline.id] ?? [];
  return TRAINERS.filter((trainer) => ids.includes(trainer.id));
}



