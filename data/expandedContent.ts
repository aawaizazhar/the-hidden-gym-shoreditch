import type { DisciplineCategory } from '@/data/scheduleCatalog';

export interface DisciplineDeepDive {
  sessionStructure: string[];
  facilitySpecs: string[];
  whoItSuits: string;
  firstVisitPath: string;
  relatedTimetableCategories: DisciplineCategory[];
}

export interface MewsRoom {
  index: string;
  name: string;
  role: string;
  summary: string;
  linkLabel: string;
  linkHref: string;
}

export interface OperatingCommitment {
  number: string;
  title: string;
  detail: string;
}

export interface FirstVisitStep {
  stepNumber: string;
  title: string;
  detail: string;
}

export interface FirstVisitKitItem {
  label: string;
  detail: string;
}

export interface EtiquetteArea {
  id: 'strength-floor' | 'classes' | 'martial-arts';
  label: string;
  roomName: string;
  headline: string;
  intro: string;
  rules: string[];
  passGoal: string;
  ctaLabel: string;
}

export interface ExtendedFaqItem {
  id: string;
  category:
    | 'Membership'
    | 'First Visit'
    | 'Classes & Timetable'
    | 'Strength Floor'
    | 'Martial Arts'
    | 'Therapies';
  question: string;
  answer: string;
  linkLabel?: string;
  linkHref?: string;
}

export interface MembershipComparisonRow {
  feature: string;
  gymClasses: string;
  singleMartial: string;
  allMartial: string;
  flexiPass: string;
  dayPass: string;
  freeVisit: string;
}

export interface MembershipScenario {
  title: string;
  recommendation: string;
  rationale: string;
  interestValue: string;
}

export const DISCIPLINE_DEEP_DIVES: Record<string, DisciplineDeepDive> = {
  'strength-floor': {
    sessionStructure: [
      'Arrive during any staffed hour and step straight onto an open rack or platform without booking a slot.',
      'Work through your own split or ask the duty strength coach on the floor for a quick spot or bar path check.',
      'Pair main barbell lifts with dumbbells, kettlebells, or sled pushes on the adjacent lane.',
    ],
    facilitySpecs: [
      'Six full power racks with deadlift platforms',
      'Eleiko and York calibrated iron plates plus competition benches',
      'Competition kettlebells from 8kg to 48kg and dumbbells up to 60kg',
      'Indoor sled track with open chalk-friendly lifting bays',
    ],
    whoItSuits:
      'Independent lifters, powerlifters, and beginners who want proper iron and calm coaching support instead of queuing for single racks.',
    firstVisitPath:
      'Use your Free First Day Pass to run a full strength session anytime Mon to Fri (06:30 to 21:00) or on weekends, with zero obligation afterwards.',
    relatedTimetableCategories: ['Strength'],
  },
  classes: {
    sessionStructure: [
      'Every class runs to a focused 45 to 60 minute arc: joint prep, coached primary block, and controlled cooldown.',
      'Class numbers stay strictly capped at 12 spaces so coaches see posture, adjust loads, and track progression week to week.',
      'Scaled weights and regressions are built into Barbell Foundations, Conditioning, and Mobility sessions.',
    ],
    facilitySpecs: [
      '13 weekly fitness classes across Strength Floor, Main Arch, and Mat Studio (plus 5 Martial Arts sessions on Dojo Mats = 18 total weekly)',
      'Morning (07:00–08:05), Lunchtime (12:30), Evening (17:45–19:10), plus Saturday and Sunday classes',
      'Zero late-cancel fine traps and steady curriculum progression across weeks',
      'Dedicated Mat Studio for Desk Reset Mobility, Vinyasa for Lifters, and joint rehab',
    ],
    whoItSuits:
      'Busy East London commuters, desk workers restoring shoulder and hip movement, and lifters who thrive on small-room technical feedback.',
    firstVisitPath:
      'Pick any Strength, Conditioning, or Yoga & Mobility session from the weekly timetable and bring your Free First Day Pass reception code.',
    relatedTimetableCategories: ['Strength', 'Conditioning', 'Yoga & Mobility'],
  },
  'martial-arts': {
    sessionStructure: [
      'Warm-up footwork and guard drills followed by structured padwork, kata, or controlled partner rounds on canvas dojo mats.',
      'Karate nights (Mon & Wed) cover traditional Shotokan and Kyokushin basics, kata balance, and adult kyu to dan belt preparation.',
      'Kickboxing nights (Tue & Thu) focus on Dutch-style angles, Thai pad mechanics, bag work, and strictly optional technical sparring.',
    ],
    facilitySpecs: [
      'Full canvas dojo floor and heavy leather bags in a dedicated training space',
      'Resident Shotokan and Kyokushin Karate club led by 5th Dan Sensei Kenji Sato',
      'Dutch-style Kickboxing led by WAKO Level 3 Coach Tomoko Byrne',
      'Clean loan gloves and pads available on site for your Free First Day Pass or £10 Day Pass',
    ],
    whoItSuits:
      'Adult complete beginners stepping onto a mat for the first time alongside graded karateka and experienced ring strikers.',
    firstVisitPath:
      'Wear zip-free training clothes, borrow clean loan gloves and pads at reception, and join Monday, Tuesday, Wednesday, or Saturday adult sessions with your free pass.',
    relatedTimetableCategories: ['Martial Arts'],
  },
  'personal-training': {
    sessionStructure: [
      'Session one starts with a practical baseline covering joint mobility, posture, and lifting mechanics rather than a canned workout.',
      'Individualized 8-week blocks are written around your real week, recovery capacity, and existing sports or work hours.',
      'Where an old back, knee, or shoulder niggle overlaps training, your coach works directly with our in-house osteopath and physio.',
    ],
    facilitySpecs: [
      'Available across all staffed gym hours seven days a week by individual arrangement',
      'Coaching led by Callum Reid (barbell strength), Maya Patel (mobility & engine), and Tomoko Byrne (1:1 padwork)',
      'Pay-as-you-go single sessions or monthly blocks with zero contract lock-in',
      'Direct coordination with in-house physiotherapy and osteopathy ten paces away',
    ],
    whoItSuits:
      'First-time lifters learning safe mechanics, returning athletes rebuilding confidence after injury, and experienced lifters targeting specific totals.',
    firstVisitPath:
      'Reserve a reception visit focused on Personal Training (1 : 1) so we can introduce you to the right coach and talk through your goals face to face.',
    relatedTimetableCategories: [],
  },
  therapies: {
    sessionStructure: [
      '45-minute and 60-minute appointments combine clinical orthopaedic or osteopathic assessment with targeted hands-on manual treatment.',
      'Practitioners walk directly out onto the lifting floor with you to test squat, hinge, or pressing load tolerance when helpful.',
      'You leave with clear movement adjustments coordinated with our gym coaches rather than a generic printout.',
    ],
    facilitySpecs: [
      'In-house brick and oak treatment room ten steps from the squat racks',
      'Registered Osteopathy with Dr. David Mensah (M.Ost, GOsC Registered)',
      'Sports Physiotherapy with Clara Vance (MSc, MCSP, HCPC Registered)',
      'Open to non-members and local E2 residents, with member concession rates on 45 and 60 minute clinic bookings',
    ],
    whoItSuits:
      'Lifters managing stubborn knees, runners dealing with Achilles or calf flare-ups, and desk workers with persistent neck or lower-back tension.',
    firstVisitPath:
      'Send an enquiry or request a clinic visit online, or call 020 7946 0418 for Tuesday to Saturday daytime and early-evening appointments.',
    relatedTimetableCategories: ['Yoga & Mobility'],
  },
};

export const ETHOS_ROOMS: MewsRoom[] = [
  {
    index: 'Space 01',
    name: 'The Strength Floor',
    role: 'Open iron · 5 Strength classes',
    summary:
      'Six full power racks, deadlift platforms, competition benches, Eleiko and York plates, kettlebells from 8kg to 48kg, and dumbbells to 60kg. Hosts 5 coached Strength classes weekly alongside open lifting.',
    linkLabel: 'Inspect Strength Floor',
    linkHref: '/training/strength-floor',
  },
  {
    index: 'Space 02',
    name: 'The Main Arch',
    role: 'Engine & sleds · 4 Conditioning classes',
    summary:
      'Brick-arched conditioning lane stocked with sleds, Concept2 ergometers, and competition kettlebells. Home to 4 coached Conditioning classes a week across early morning and evening sessions.',
    linkLabel: 'Filter Conditioning Classes',
    linkHref: '/timetable?category=Conditioning',
  },
  {
    index: 'Space 03',
    name: 'The Mat Studio',
    role: 'Mobility & rehab · 4 Yoga & Mobility classes',
    summary:
      'Quiet timber-and-mat studio hosting 4 weekly Yoga & Mobility classes capped at 12: lunchtime desk posture resets, Vinyasa for Lifters, Thursday spinal rehab, and Sunday breathwork.',
    linkLabel: 'Filter Yoga & Mobility',
    linkHref: '/timetable?category=Yoga%20%26%20Mobility',
  },
  {
    index: 'Space 04',
    name: 'The Dojo Mats',
    role: 'Resident clubs · 5 Martial Arts classes',
    summary:
      'Canvas mats and heavy leather bags hosting 5 weekly adult sessions across Shotokan and Kyokushin karate and Dutch-style kickboxing from white belt upwards.',
    linkLabel: 'Explore Martial Arts',
    linkHref: '/training/martial-arts',
  },
  {
    index: 'Space 05',
    name: 'The Clinic Room',
    role: 'Osteopathy & sports physio · Tue–Sat',
    summary:
      'A private brick and oak treatment room ten steps from the lifting floor so joint mobilization, dry needling, and tendon rehab stay directly connected to barbell loading.',
    linkLabel: 'View Therapies & Clinic',
    linkHref: '/training/therapies',
  },
];

export const ETHOS_COMMITMENTS: OperatingCommitment[] = [
  {
    number: '01',
    title: 'Zero contracts, joining fees, or exit friction',
    detail:
      'Every monthly membership runs month to month from the day you start. Let the desk know before your next billing date if life changes and you leave without penalty.',
  },
  {
    number: '02',
    title: 'Small rooms capped at twelve',
    detail:
      'Coaches know your name, your last lift, and any joint history because classes stop at 12 people. Nobody hides in a dark back row.',
  },
  {
    number: '03',
    title: 'One roof from rehab back to the barbell',
    detail:
      'Instead of separating clinical care from gym training, Dr. David Mensah and Clara Vance coordinate directly with Callum Reid and Maya Patel beside the racks.',
  },
  {
    number: '04',
    title: 'Calm reception with no sales script',
    detail:
      'Your Free First Day Pass is valid for 14 days with no card details taken upfront. Walk in, train, shower, and decide in your own time.',
  },
];

export const FIRST_VISIT_STEPS: FirstVisitStep[] = [
  {
    stepNumber: 'Step 01',
    title: 'Reserve your 14-day reception code',
    detail:
      'Pick your training focus and claim a pass code online in twenty seconds. No card details are taken, and there is no obligation to join afterwards.',
  },
  {
    stepNumber: 'Step 02',
    title: 'Find Copperfield Mews off Redchurch Street',
    detail:
      'Head to 14 Redchurch Street, E2 7DP, three minutes on foot from Shoreditch High Street Overground and six minutes from Liverpool Street.',
  },
  {
    stepNumber: 'Step 03',
    title: 'Check in at the front desk during staffed hours',
    detail:
      'Show your reception code (E2-XXXX) anytime Mon to Fri 06:30 to 21:00, Saturday 09:00 to 17:00, or Sunday 09:30 to 15:30. A coach will show you the floor, changing rooms, and lockers.',
  },
  {
    stepNumber: 'Step 04',
    title: 'Train on the floor, in a class, or on the mats',
    detail:
      'Your free first visit covers open strength floor access, a small-group class, or an adult karate or kickboxing session. Clean loan gloves and pads are waiting if you try martial arts.',
  },
];

export const FIRST_VISIT_KIT: FirstVisitKitItem[] = [
  {
    label: 'Footwear & clothing',
    detail:
      'Wear clean trainers and comfortable kit. If joining karate or kickboxing, wear zip-free and pocket-free shorts or joggers and train barefoot on the canvas mats.',
  },
  {
    label: 'Water & hydration',
    detail:
      'Bring a refillable bottle; filtered water stations are available right inside the gym.',
  },
  {
    label: 'Changing rooms, showers & lockers',
    detail:
      'Changing rooms, hot showers, and lockers are included for every day-pass visitor and member.',
  },
  {
    label: 'Martial arts loan gear',
    detail:
      'No gi or gloves needed on day one. Clean loan gloves and pads are kept at reception for your first visit or £10 Day Pass session.',
  },
];

export const FIRST_VISIT_ETIQUETTE_AREAS: EtiquetteArea[] = [
  {
    id: 'strength-floor',
    label: 'Strength Floor',
    roomName: 'Six Racks & Lifting Platforms',
    headline: 'Unhurried iron with coaches on hand.',
    intro:
      'No filming tripods blocking walkways, no hovering for racks, and always a duty coach nearby if you want a form check or spot.',
    rules: [
      'Return calibrated Eleiko and York plates to their pegs after lifting and strip barbells cleanly.',
      'Chalk is welcome on the strength floor and deadlift platforms; wipe benches cleanly after your sets.',
      'If two lifters need the same rack height during busy morning or evening hours, ask to work in between sets.',
      'Ask Callum or the duty floor coach for a quick grip, stance, or spot check anytime.',
    ],
    passGoal: 'Strength floor & free weights',
    ctaLabel: 'Claim pass for Strength Floor →',
  },
  {
    id: 'classes',
    label: 'Small-Group Classes',
    roomName: 'Main Arch & Mat Studio (Max 12)',
    headline: 'Arrive ten minutes early on day one.',
    intro:
      'Capped at 12 spaces so every session starts calmly with a coach briefing and tailored load scaling.',
    rules: [
      'Step in 10 minutes before start time on your first visit so the coach can check any shoulder, hip, or knee niggles.',
      'Tell the coach if you are new to barbells or kettlebells; every session scales load cleanly to your baseline.',
      'Switch phones to silent inside the Main Arch and Mat Studio so coaching cues stay easy to hear.',
      'Expect steady progression across weeks rather than random high-volume circuits.',
    ],
    passGoal: 'Group classes & conditioning',
    ctaLabel: 'Claim pass for Group Classes →',
  },
  {
    id: 'martial-arts',
    label: 'Martial Arts Mats',
    roomName: 'Canvas Dojo Floor (Adults)',
    headline: 'Traditional etiquette, welcoming beginner door.',
    intro:
      'Resident Shotokan/Kyokushin karate and Dutch kickboxing classes welcome complete beginners alongside graded black belts.',
    rules: [
      'Remove shoes before stepping onto the canvas dojo mats and trim nails short for safe partner padwork.',
      'Avoid metal zips, watches, rings, or open pockets on training trousers and tops.',
      'Borrow clean loan gloves and pads from reception before class; no personal sparring kit required to begin.',
      'Technical sparring on Thursday kickboxing is strictly controlled for 6+ months mat experience and always optional.',
    ],
    passGoal: 'Martial arts (Karate / Kickboxing)',
    ctaLabel: 'Claim pass for Martial Arts →',
  },
];

export const EXTENDED_FAQS: ExtendedFaqItem[] = [
  {
    id: 'contracts',
    category: 'Membership',
    question: 'Are there really no contracts, joining fees, or admin fees?',
    answer:
      'None at all. Every membership rolls month to month from the day you join. If your job moves or life changes, let us know before your next billing date and you are free to leave with zero cancellation penalties.',
    linkLabel: 'Compare monthly plans',
    linkHref: '/membership',
  },
  {
    id: 'switch-or-pause',
    category: 'Membership',
    question: 'Can I switch between the £35, £60, and £75 tiers later?',
    answer:
      'Yes. Because there are no minimum contracts or admin fees, you can step up to add karate or kickboxing, or step back down to Gym + Classes, before your next monthly billing date.',
    linkLabel: 'See tier matrix',
    linkHref: '/membership',
  },
  {
    id: 'flexi-pass-rules',
    category: 'Membership',
    question: 'What does the £40 Flexi Pass cover compared with the £10 Day Pass?',
    answer:
      'The £40 Flexi Pass gives you ten visits across the strength floor and scheduled fitness classes (Strength, Conditioning, and Yoga & Mobility). The £10 Day Pass covers one full visit across everything on the day, including adult martial arts.',
    linkLabel: 'View passes & ledger',
    linkHref: '/membership',
  },
  {
    id: 'first-visit',
    category: 'First Visit',
    question: 'What is included in my free first day pass?',
    answer:
      'Your first visit is completely free. Come down to Copperfield Mews, meet the team on the desk, use the strength floor, or join a scheduled class or adult martial arts session on the timetable. No hard sell at the end.',
    linkLabel: 'Read the First Visit guide',
    linkHref: '/first-visit',
  },
  {
    id: 'pass-expiry-card',
    category: 'First Visit',
    question: 'Do I need to enter card details to get a pass code, and how long is it valid?',
    answer:
      'No card details are needed online. When you submit your first name and email, we generate an instant E2 reception code valid for 14 days during staffed hours with zero obligation.',
    linkLabel: 'Claim free day pass',
    linkHref: '/contact',
  },
  {
    id: 'beginner-classes',
    category: 'Classes & Timetable',
    question: 'Are small-group classes suitable if I have never lifted a barbell before?',
    answer:
      'Yes. Classes are capped at 12 spaces so coaches adjust weights and teach mechanics step by step. Barbell Foundations, Desk Reset Mobility, and Fundamentals nights are specifically built for beginners.',
    linkLabel: 'Inspect weekly timetable',
    linkHref: '/timetable',
  },
  {
    id: 'class-schedule-cadence',
    category: 'Classes & Timetable',
    question: 'How many classes run each week and when are they scheduled?',
    answer:
      'We run 18 coached classes every week (70+ a month): 13 fitness sessions across Morning (07:00–08:05), Lunchtime (12:30), Evening (17:45–19:10), and weekends, plus 5 evening and Saturday Martial Arts sessions running until 20:45.',
    linkLabel: 'Filter 18 weekly classes',
    linkHref: '/timetable',
  },
  {
    id: 'peak-times',
    category: 'Strength Floor',
    question: 'How busy does the strength floor get before and after work?',
    answer:
      'Even at 08:00 or 18:00, our six racks and open lifting platforms keep things moving without queue chaos. Changing rooms, showers, lockers, and filtered water are all included.',
    linkLabel: 'See Strength Floor specs',
    linkHref: '/training/strength-floor',
  },
  {
    id: 'equipment-weights',
    category: 'Strength Floor',
    question: 'What barbells, kettlebells, and heavy weights do you keep on the floor?',
    answer:
      'The strength floor is equipped with six full power racks, deadlift platforms, competition benches, Eleiko and York calibrated iron plates, competition kettlebells from 8kg to 48kg, dumbbells up to 60kg, and an indoor sled track.',
    linkLabel: 'Explore Strength Floor',
    linkHref: '/training/strength-floor',
  },
  {
    id: 'martial-arts-gear',
    category: 'Martial Arts',
    question: 'Do I need my own gi or gloves for a first martial arts class?',
    answer:
      'No. Wear comfortable training kit without zips or pockets and bring water. We have clean loan pads and gloves on site for your free first visit or day-pass session; once you settle in, your coach can advise on the right kit.',
    linkLabel: 'Explore Martial Arts',
    linkHref: '/training/martial-arts',
  },
  {
    id: 'martial-arts-sparring',
    category: 'Martial Arts',
    question: 'Do I have to spar if I join karate or kickboxing?',
    answer:
      'No. Beginners start with footwork, kata, stance mechanics, and pad or heavy bag rounds with zero obligation to spar. Optional technical sparring is reserved for Thursday evening kickboxing sessions with 6+ months mat experience.',
    linkLabel: 'Meet our martial arts coaches',
    linkHref: '/trainers',
  },
  {
    id: 'therapies-access',
    category: 'Therapies',
    question: 'Can I book physiotherapy or osteopathy without being a gym member?',
    answer:
      'Yes. Our in-house clinic room is open to everyone in E2 and beyond. Gym members receive concession rates on 45-minute and 60-minute appointments.',
    linkLabel: 'View Therapies & Clinic',
    linkHref: '/training/therapies',
  },
  {
    id: 'clinic-hours',
    category: 'Therapies',
    question: 'When are Dr. David Mensah and Clara Vance in the clinic room?',
    answer:
      'Clinic appointments run Tuesday to Saturday during daytime and early evening hours, working alongside Callum Reid and Maya Patel so rehab hands cleanly back to floor lifting.',
    linkLabel: 'Request clinic availability',
    linkHref: '/contact?goal=Physiotherapy%20or%20osteopathy',
  },
];

export const FAQ_CATEGORIES: readonly ExtendedFaqItem['category'][] = [
  'Membership',
  'First Visit',
  'Classes & Timetable',
  'Strength Floor',
  'Martial Arts',
  'Therapies',
];

export const MEMBERSHIP_MATRIX: MembershipComparisonRow[] = [
  {
    feature: 'Price',
    gymClasses: '£35 / mo',
    singleMartial: '£60 / mo',
    allMartial: '£75 / mo',
    flexiPass: '£40 / 10 visits',
    dayPass: '£10 / visit',
    freeVisit: '£0 (First visit)',
  },
  {
    feature: 'Strength floor (all staffed hours)',
    gymClasses: 'Included',
    singleMartial: 'Included',
    allMartial: 'Included',
    flexiPass: 'Included',
    dayPass: 'Included',
    freeVisit: 'Included',
  },
  {
    feature: 'Strength, conditioning & mobility classes',
    gymClasses: 'Included',
    singleMartial: 'Included',
    allMartial: 'Included',
    flexiPass: 'Included',
    dayPass: 'Included',
    freeVisit: 'Included',
  },
  {
    feature: 'Adult karate or kickboxing club nights',
    gymClasses: 'Not included',
    singleMartial: 'One club',
    allMartial: 'All clubs',
    flexiPass: 'Not included',
    dayPass: 'Included',
    freeVisit: 'Included',
  },
  {
    feature: '45 & 60-min clinic concession rates',
    gymClasses: 'Included',
    singleMartial: 'Included',
    allMartial: 'Included',
    flexiPass: 'Standard rate',
    dayPass: 'Standard rate',
    freeVisit: 'Standard rate',
  },
  {
    feature: 'Contracts, joining or admin fees',
    gymClasses: 'None (rolling)',
    singleMartial: 'None (rolling)',
    allMartial: 'None (rolling)',
    flexiPass: 'None',
    dayPass: 'None',
    freeVisit: 'None',
  },
];

export const MEMBERSHIP_SCENARIOS: MembershipScenario[] = [
  {
    title: 'Three days of lifting plus lunch mobility',
    recommendation: 'Gym + Classes (£35/mo)',
    rationale:
      'Covers open strength floor access seven days a week plus all barbell, kettlebell, conditioning, and mobility classes.',
    interestValue: 'Gym + Classes (£35/mo)',
  },
  {
    title: 'Adding traditional Karate or Dutch Kickboxing',
    recommendation: 'Full: Single Martial Art (£60/mo)',
    rationale:
      'Keeps full strength floor and fitness class access while unlocking your chosen resident club nights.',
    interestValue: 'Full: Single Martial Art (£60/mo)',
  },
  {
    title: 'Training across both dojos plus gym floor',
    recommendation: 'Full: All Martial Arts (£75/mo)',
    rationale:
      'Complete access across every strength rack, small-group fitness class, karate club night, and kickboxing session.',
    interestValue: 'Full: All Martial Arts (£75/mo)',
  },
  {
    title: 'Travelling often or training once a week',
    recommendation: 'Flexi Pass: 10 visits (£40)',
    rationale:
      'Ten pay-as-you-go entries across the strength floor and fitness classes without starting a monthly billing cycle.',
    interestValue: 'Flexi Pass: 10 visits (£40)',
  },
];
