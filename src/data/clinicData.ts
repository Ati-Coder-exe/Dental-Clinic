export type ServiceCategory = 'Preventive' | 'Cosmetic' | 'Restorative' | 'Orthodontics';

export interface DentalService {
  id: string;
  number: string;
  title: string;
  category: ServiceCategory;
  shortDescription: string;
  fullDescription: string;
  durationMinutes: number;
  standardPrice: number;
  planPrice: number;
  highlights: string[];
  recommendedDoctorId: string;
}

export interface DoctorProfile {
  id: string;
  name: string;
  shortName: string;
  credentials: string;
  role: string;
  specialty: ServiceCategory | 'Oral Surgery';
  bio: string;
  education: string;
  experienceYears: number;
  languages: string[];
  availableWeekdays: number[]; // 1 = Mon ... 6 = Sat
  nextAvailableLabel: string;
  imageUrl: string;
  imageAlt: string;
}

export interface TreatmentPackage {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  planPrice: number;
  billingUnit: string;
  featured?: boolean;
  serviceId: string;
  includes: string[];
  idealFor: string;
}

export interface FeeScheduleItem {
  id: string;
  code: string;
  treatment: string;
  category: ServiceCategory;
  duration: string;
  standardFee: number;
  carePlanFee: number;
  serviceId: string;
}

export interface PatientReview {
  id: string;
  patientName: string;
  roleContext: string;
  treatment: string;
  category: ServiceCategory;
  doctorName: string;
  rating: number;
  date: string;
  quote: string;
  outcome: string;
}

export const HERO_IMAGE = {
  url: '/src/assets/images/hero_dental_suite_1798264021632.jpg',
  alt: 'Sunlit Harborview Dental treatment suite with sky-blue ergonomic chair, white architectural cabinetry, and deep navy cushion',
};

export const CLINIC_TECH_IMAGE = {
  url: '/src/assets/images/clinic_technology_care_1798264025047.jpg',
  alt: 'Digital dentistry consultation desk showing porcelain shade guide, tablet 3D arch scan, and clean inspection instruments',
};

export const CLINIC_INFO = {
  name: 'Harborview Dental',
  address: '420 Harbor Boulevard, Suite 210',
  cityState: 'Seattle, WA 98101',
  phone: '(206) 555-0194',
  emergencyPhone: '(206) 555-0148',
  email: 'care@harborviewdental.example',
  hoursSummary: 'Mon–Fri 8:00 AM–6:00 PM · Sat 9:00 AM–3:00 PM',
  parkingNote: 'Validated underground parking included with every visit.',
};

export const CLINIC_STATS = [
  {
    value: '18+ Years',
    label: 'Clinical continuity',
    detail: 'Serving downtown Seattle since 2008',
  },
  {
    value: '4,800+',
    label: 'Active patients',
    detail: 'Multi-generational families and adults',
  },
  {
    value: 'Same-Day',
    label: 'Emergency slots',
    detail: 'Reserved daily for urgent tooth pain',
  },
  {
    value: '4.9 / 5.0',
    label: 'Patient rating',
    detail: 'From 642 verified post-visit reviews',
  },
];

export const DENTAL_SERVICES: DentalService[] = [
  {
    id: 'preventive-exam',
    number: '01',
    title: 'Comprehensive Exams & Cleanings',
    category: 'Preventive',
    shortDescription:
      'Low-radiation digital X-rays, periodontal charting, gentle ultrasonic scaling, and oral cancer screening.',
    fullDescription:
      'Every routine checkup pairs high-resolution intraoral photography with gentle warm-water biofilm therapy, helping you catch small enamel changes years before they become major procedures.',
    durationMinutes: 60,
    standardPrice: 225,
    planPrice: 0,
    highlights: [
      'Digital bitewing X-rays with 80% less radiation',
      'Gentle guided biofilm polishing',
      'Clear written home-care summary',
    ],
    recommendedDoctorId: 'dr-sharma',
  },
  {
    id: 'teeth-whitening',
    number: '02',
    title: 'Clinical Teeth Whitening',
    category: 'Cosmetic',
    shortDescription:
      'Desensitizing in-office LED brightening up to six shades in a single 75-minute session with custom take-home trays.',
    fullDescription:
      'Formulated for patients with sensitive enamel, our potassium-nitrate buffered gel lifts coffee, tea, and age staining evenly without chalky spots or lingering cold sensitivity.',
    durationMinutes: 75,
    standardPrice: 490,
    planPrice: 365,
    highlights: [
      'Enamel-safe desensitizing pre-treatment',
      'Custom-fitted maintenance trays included',
      'Predictable shade tracking under daylight bulbs',
    ],
    recommendedDoctorId: 'dr-bennett',
  },
  {
    id: 'porcelain-veneers',
    number: '03',
    title: 'Porcelain Veneers & Bonding',
    category: 'Cosmetic',
    shortDescription:
      'Ultra-thin layered ceramic restorations designed from 3D digital previews to harmonize tooth shape and shade.',
    fullDescription:
      'Before touching a single tooth, we build a temporary mock-up you can preview in the mirror. Our master ceramist layers translucent porcelain that reflects light like natural enamel.',
    durationMinutes: 90,
    standardPrice: 1350,
    planPrice: 1120,
    highlights: [
      'Minimal-prep enamel preservation protocol',
      'Chairside digital trial smile preview',
      '5-year craft & shade integrity warranty',
    ],
    recommendedDoctorId: 'dr-bennett',
  },
  {
    id: 'clear-aligners',
    number: '04',
    title: 'Clear Aligner Orthodontics',
    category: 'Orthodontics',
    shortDescription:
      'Discreet digitally mapped aligners for crowding, spacing, and bite correction with remote check-in support.',
    fullDescription:
      'No putty impressions. An optical 3D scan maps every millimeter of tooth movement in under five minutes so you can see your expected final alignment and timeline before starting.',
    durationMinutes: 45,
    standardPrice: 3800,
    planPrice: 3250,
    highlights: [
      'Optical 3D simulation at initial consult',
      'Custom retainers included on completion',
      'Bi-monthly comfort checks in person or remote',
    ],
    recommendedDoctorId: 'dr-kang',
  },
  {
    id: 'dental-implants',
    number: '05',
    title: '3D-Guided Dental Implants',
    category: 'Restorative',
    shortDescription:
      'Titanium and zirconia tooth replacements placed with cone-beam CT surgical guides for faster, calmer recovery.',
    fullDescription:
      'Digital surgical planning pinpoints bone depth and nerve pathways ahead of time, reducing chair time and discomfort while supporting a custom-shaded porcelain crown that functions like a natural tooth.',
    durationMinutes: 90,
    standardPrice: 2850,
    planPrice: 2390,
    highlights: [
      '3D cone-beam CT precision mapping',
      'Sedation options for anxious patients',
      'Biocompatible Swiss titanium fixtures',
    ],
    recommendedDoctorId: 'dr-vance',
  },
  {
    id: 'ceramic-crowns',
    number: '06',
    title: 'Same-Day Ceramic Crowns',
    category: 'Restorative',
    shortDescription:
      'Metal-free zirconia and lithium-disilicate crowns milled and bonded in a single visit without temporary caps.',
    fullDescription:
      'Cracked or worn teeth are restored immediately with color-matched ceramic milled inside our clinic lab—saving you a second trip, extra numbing, and fragile plastic temporaries.',
    durationMinutes: 105,
    standardPrice: 1420,
    planPrice: 1150,
    highlights: [
      'No messy tray impressions required',
      'Natural translucency with no dark gum line',
      'Completed in one calm morning or afternoon visit',
    ],
    recommendedDoctorId: 'dr-sharma',
  },
];

export const DOCTORS: DoctorProfile[] = [
  {
    id: 'dr-bennett',
    name: 'Dr. Claire Bennett',
    shortName: 'Dr. Bennett',
    credentials: 'DDS, AACD',
    role: 'Lead Cosmetic Dentist',
    specialty: 'Cosmetic',
    bio: 'Focuses on conservative smile design, ultra-thin porcelain veneers, and low-sensitivity whitening using digital mock-ups so patients feel certain before treatment begins.',
    education: 'University of Washington School of Dentistry',
    experienceYears: 15,
    languages: ['English', 'French'],
    availableWeekdays: [1, 2, 3, 4, 5],
    nextAvailableLabel: 'Tomorrow, 10:30 AM',
    imageUrl: '/src/assets/images/doctor_elena_vance_1798264023637.jpg',
    imageAlt: 'Portrait of Dr. Claire Bennett smiling in a crisp white coat over a pale sky-blue blouse',
  },
  {
    id: 'dr-kang',
    name: 'Dr. David Kang',
    shortName: 'Dr. Kang',
    credentials: 'DDS, MS',
    role: 'Orthodontist & Implantologist',
    specialty: 'Orthodontics',
    bio: 'Combines 3D airway-aware orthodontic planning with digital implant positioning to straighten teeth and balance bites efficiently for both teens and working adults.',
    education: 'UCSF School of Dentistry · Residency, UCLA',
    experienceYears: 12,
    languages: ['English', 'Korean'],
    availableWeekdays: [1, 2, 4, 5, 6],
    nextAvailableLabel: 'Thu, 2:00 PM',
    imageUrl: '/src/assets/images/doctor_marcus_chen_1798264024791.jpg',
    imageAlt: 'Portrait of Dr. David Kang in deep navy clinical scrubs and white coat with glasses',
  },
  {
    id: 'dr-sharma',
    name: 'Dr. Priya Sharma',
    shortName: 'Dr. Sharma',
    credentials: 'DMD',
    role: 'Restorative & Preventive Dentist',
    specialty: 'Preventive',
    bio: 'Known for calm, unhurried appointments with dental-anxious adults and children. Specializes in minimally invasive fillings, same-day crowns, and gum health maintenance.',
    education: 'Harvard School of Dental Medicine',
    experienceYears: 11,
    languages: ['English', 'Hindi'],
    availableWeekdays: [1, 2, 3, 4, 5, 6],
    nextAvailableLabel: 'Tomorrow, 9:00 AM',
    imageUrl: '/src/assets/images/doctor_nadia_patel_1798264024809.jpg',
    imageAlt: 'Portrait of Dr. Priya Sharma wearing light-blue scrubs and white coat in a sunlit dental room',
  },
  {
    id: 'dr-vance',
    name: 'Dr. Arthur Vance',
    shortName: 'Dr. Vance',
    credentials: 'DDS, MS',
    role: 'Oral Surgeon & Prosthodontist',
    specialty: 'Oral Surgery',
    bio: 'Leads complex full-mouth rehabilitation, wisdom tooth extraction, and 3D-guided implant placement with gentle IV and oral conscious sedation options.',
    education: 'Columbia University College of Dental Medicine',
    experienceYears: 20,
    languages: ['English'],
    availableWeekdays: [2, 3, 4, 5],
    nextAvailableLabel: 'Fri, 11:00 AM',
    imageUrl: '/src/assets/images/doctor_daniel_brooks_1798264025069.jpg',
    imageAlt: 'Portrait of Dr. Arthur Vance wearing a tailored navy clinical jacket inside a bright glass hallway',
  },
];

export const TREATMENT_PACKAGES: TreatmentPackage[] = [
  {
    id: 'pkg-wellness',
    name: 'Annual Wellness Membership',
    subtitle: 'Predictable year-round preventive care without insurance waiting periods.',
    price: 389,
    planPrice: 349,
    billingUnit: 'per year',
    serviceId: 'preventive-exam',
    idealFor: 'Adults & families without dental insurance',
    includes: [
      '2 comprehensive exams & gentle cleanings',
      '1 full set of digital diagnostic X-rays',
      '1 emergency exam & problem-focused X-ray',
      '20% member savings on restorative & cosmetic care',
    ],
  },
  {
    id: 'pkg-brightening',
    name: 'Bright Smile Refresh',
    subtitle: 'Our most requested single-visit preventive polish paired with clinical whitening.',
    price: 640,
    planPrice: 495,
    billingUnit: 'one-time bundle',
    featured: true,
    serviceId: 'teeth-whitening',
    idealFor: 'Weddings, milestone events, or coffee-stain reset',
    includes: [
      'Full ultrasonic cleaning & enamel stain polish',
      '75-minute desensitizing LED whitening session',
      'Custom upper & lower touch-up trays',
      'Travel desensitizing mineral gel kit',
    ],
  },
  {
    id: 'pkg-alignment',
    name: 'Clear Aligner Start',
    subtitle: 'Complete digital orthodontic journey from initial 3D scan to final retainers.',
    price: 3800,
    planPrice: 3250,
    billingUnit: 'all-inclusive case',
    serviceId: 'clear-aligners',
    idealFor: 'Mild to moderate crowding, spacing, or relapse',
    includes: [
      'Optical 3D arch scan & projected timeline',
      'Full series of custom clear aligner trays',
      'All in-office & remote progress reviews',
      '2 sets of clear retainers + whitening touch-up',
    ],
  },
];

export const FEE_SCHEDULE: FeeScheduleItem[] = [
  {
    id: 'fee-1',
    code: 'D0150',
    treatment: 'New Patient Exam & Digital X-Rays',
    category: 'Preventive',
    duration: '60 min',
    standardFee: 225,
    carePlanFee: 0,
    serviceId: 'preventive-exam',
  },
  {
    id: 'fee-2',
    code: 'D1110',
    treatment: 'Adult Gentle Cleaning (Prophylaxis)',
    category: 'Preventive',
    duration: '45 min',
    standardFee: 165,
    carePlanFee: 0,
    serviceId: 'preventive-exam',
  },
  {
    id: 'fee-3',
    code: 'D9972',
    treatment: 'In-Office LED Teeth Whitening',
    category: 'Cosmetic',
    duration: '75 min',
    standardFee: 490,
    carePlanFee: 365,
    serviceId: 'teeth-whitening',
  },
  {
    id: 'fee-4',
    code: 'D2962',
    treatment: 'Layered Porcelain Veneer (per tooth)',
    category: 'Cosmetic',
    duration: '90 min',
    standardFee: 1350,
    carePlanFee: 1120,
    serviceId: 'porcelain-veneers',
  },
  {
    id: 'fee-5',
    code: 'D8090',
    treatment: 'Comprehensive Clear Aligner Therapy',
    category: 'Orthodontics',
    duration: '45 min consult',
    standardFee: 3800,
    carePlanFee: 3250,
    serviceId: 'clear-aligners',
  },
  {
    id: 'fee-6',
    code: 'D2740',
    treatment: 'Same-Day Ceramic Crown',
    category: 'Restorative',
    duration: '105 min',
    standardFee: 1420,
    carePlanFee: 1150,
    serviceId: 'ceramic-crowns',
  },
  {
    id: 'fee-7',
    code: 'D6010',
    treatment: '3D-Guided Single Dental Implant',
    category: 'Restorative',
    duration: '90 min',
    standardFee: 2850,
    carePlanFee: 2390,
    serviceId: 'dental-implants',
  },
];

export const RATING_BREAKDOWN = [
  { stars: 5, percent: 91 },
  { stars: 4, percent: 7 },
  { stars: 3, percent: 2 },
  { stars: 2, percent: 0 },
  { stars: 1, percent: 0 },
];

export const PATIENT_REVIEWS: PatientReview[] = [
  {
    id: 'rev-1',
    patientName: 'Hannah Kowalski',
    roleContext: 'Product Manager, Belltown',
    treatment: 'Comprehensive Exam & Same-Day Crown',
    category: 'Restorative',
    doctorName: 'Dr. Priya Sharma',
    rating: 5,
    date: 'November 2026',
    quote:
      'I cracked a molar on a Thursday evening and dreaded waiting weeks with a temporary crown. Dr. Sharma saw me the next morning, explained every scan on screen, and milled a perfect ceramic crown before lunch.',
    outcome: 'Pain resolved in one 95-minute visit with no second appointment.',
  },
  {
    id: 'rev-2',
    patientName: 'Devon Morales',
    roleContext: 'Architect, Capitol Hill',
    treatment: 'Clear Aligner Orthodontics',
    category: 'Orthodontics',
    doctorName: 'Dr. David Kang',
    rating: 5,
    date: 'October 2026',
    quote:
      'The 3D simulation matched my finished bite almost millimeter for millimeter. Being able to check in remotely during busy project weeks and get clear reminder texts before tray changes made sticking to the plan effortless.',
    outcome: 'Completed alignment in 11 months, 3 months ahead of estimate.',
  },
  {
    id: 'rev-3',
    patientName: 'Rachel Lin',
    roleContext: 'Pediatric Nurse, Queen Anne',
    treatment: 'Clinical Teeth Whitening',
    category: 'Cosmetic',
    doctorName: 'Dr. Claire Bennett',
    rating: 5,
    date: 'December 2026',
    quote:
      'Previous whitening strips left my front teeth aching for days. Dr. Bennett pre-treated my enamel with mineral gel first—I brightened five shades with zero sensitivity afterward and still use the custom trays every six months.',
    outcome: 'Five-shade lift achieved with no cold sensitivity.',
  },
  {
    id: 'rev-4',
    patientName: 'Samuel Okafor',
    roleContext: 'Civil Engineer, Ballard',
    treatment: '3D-Guided Dental Implant',
    category: 'Restorative',
    doctorName: 'Dr. Arthur Vance',
    rating: 5,
    date: 'September 2026',
    quote:
      'I put off replacing a missing tooth for four years because I was nervous about oral surgery. Dr. Vance walked me through the cone-beam CT guide calmly, and recovery was genuinely milder than getting a filling.',
    outcome: 'Returned to normal desk work the next day with natural bite restored.',
  },
  {
    id: 'rev-5',
    patientName: 'Grace Alvarez',
    roleContext: 'High School Teacher, Fremont',
    treatment: 'Porcelain Veneers',
    category: 'Cosmetic',
    doctorName: 'Dr. Claire Bennett',
    rating: 5,
    date: 'October 2026',
    quote:
      'What won me over was wearing the temporary trial smile first. We subtly softened the length of two front teeth until it looked completely like my own smile, just healthier and balanced.',
    outcome: 'Four natural-shade veneers completed in two calm appointments.',
  },
  {
    id: 'rev-6',
    patientName: 'Martin Gallagher',
    roleContext: 'Retired Marine Biologist, West Seattle',
    treatment: 'Annual Wellness Membership',
    category: 'Preventive',
    doctorName: 'Dr. Priya Sharma',
    rating: 5,
    date: 'November 2026',
    quote:
      'After retiring and losing employer dental coverage, the transparent fee schedule saved me real guesswork. My cleanings are covered upfront, billing has zero surprises, and the appointment reminders keep me on track.',
    outcome: 'Saved $410 in Year 1 compared to pay-per-visit pricing.',
  },
];

export const INSURANCE_PARTNERS = [
  'Delta Dental Premier',
  'Cigna PPO',
  'MetLife PDP Plus',
  'Aetna Dental',
  'Premera Blue Cross',
  'Guardian',
];
