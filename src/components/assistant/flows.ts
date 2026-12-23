// Conversation scripts for the WhatsApp booking assistant.
// Every topic asks name and phone first, then its own questions.

export type Kind = 'choice' | 'name' | 'text' | 'phone' | 'number' | 'date' | 'daterange' | 'multi' | 'dishes';

export type Step = {
  id: string;
  kind: Kind;
  question: string;
  label: string; // used in the summary and the WhatsApp message
  options?: string[];
  placeholder?: string;
};

export type TopicId = 'retreat-inn' | 'retreat' | 'food' | 'travels' | 'trekking' | 'manpower';

export const TOPICS: { id: TopicId; label: string; title: string }[] = [
  { id: 'retreat-inn', label: '🏡 Book Retreat Inn (Ketti)', title: 'Room booking: Retreat Inn, Ketti' },
  { id: 'retreat', label: '🏠 Book Retreat (Ooty town)', title: 'Room booking: Retreat, Mount Pleasant Ooty' },
  { id: 'food', label: '🍽️ Food order', title: 'Food order' },
  { id: 'travels', label: '🚐 Travels & sightseeing', title: 'Travel enquiry' },
  { id: 'trekking', label: '🥾 Trekking & campfire', title: 'Trekking enquiry' },
  { id: 'manpower', label: '👷 Manpower supply', title: 'Manpower enquiry' },
];

export const ROOM_RATES = ['₹4,500 / night', '₹5,000 / night', '₹6,000 / night'];
export const MEALS = ['Breakfast', 'Morning snacks', 'Lunch', 'Evening snacks', 'Dinner'];
export const CAMPFIRE_OPTIONS = [
  'Yes, book a campfire (₹1,499)',
  'Yes, and happy to share the cost with another group',
  'No, thanks',
];

const NAME: Step = {
  id: 'name',
  kind: 'name',
  question: 'May I have your name?',
  label: 'Name',
  placeholder: 'Your name (letters only)',
};
const PHONE: Step = {
  id: 'phone',
  kind: 'phone',
  question: 'Thanks, {name}! Your WhatsApp / phone number?',
  label: 'Phone',
};

const guests = (q = 'How many guests?'): Step => ({ id: 'guests', kind: 'number', question: q, label: 'Guests' });
const meals: Step = {
  id: 'meals',
  kind: 'multi',
  question: 'Would you like food from our kitchen? Tick all that you need. (Beef is not available.)',
  label: 'Food',
  options: MEALS,
};
const dishes: Step = {
  id: 'dishes',
  kind: 'dishes',
  question: 'Here is our menu 📋 Tap ADD on the dishes you would like, or skip and decide later.',
  label: 'Dishes',
};
const campfire: Step = {
  id: 'campfire',
  kind: 'choice',
  question: 'Shall we arrange a campfire? It is ₹1,499, and you can share the cost with another group.',
  label: 'Campfire',
  options: CAMPFIRE_OPTIONS,
};

const stay: Step[] = [
  { id: 'room', kind: 'choice', question: 'Which room rate would you like?', label: 'Room', options: ROOM_RATES },
  guests(),
  { id: 'dates', kind: 'daterange', question: 'Pick your check-in date. Check-out opens right after.', label: 'Stay' },
  meals,
  dishes,
  campfire,
];

export const FLOWS: Record<TopicId, Step[]> = {
  'retreat-inn': stay,
  retreat: stay,
  food: [
    { id: 'date', kind: 'date', question: 'For which date?', label: 'Date' },
    guests('For how many people?'),
    { ...meals, question: 'Which meals do you need? Tick all that apply. (Beef is not available.)' },
    dishes,
    campfire,
  ],
  travels: [
    { id: 'date', kind: 'date', question: 'When do you want to travel?', label: 'Travel date' },
    {
      id: 'pickup',
      kind: 'choice',
      question: 'Where should we pick you up?',
      label: 'Pickup',
      options: ['Bangalore', 'Mysuru / Karnataka', 'Andhra Pradesh', 'Within Ooty (sightseeing)', 'Other'],
    },
    guests('How many travellers?'),
    {
      id: 'vehicle',
      kind: 'choice',
      question: 'Which vehicle suits you?',
      label: 'Vehicle',
      options: [
        'Sedan (5-seater)',
        'SUV (7-seater)',
        'Force Urbania (10–17)',
        'Tempo Traveller (12–20)',
        'Mini Bus (21–30)',
        'Bus (35–49)',
        'Please suggest',
      ],
    },
  ],
  trekking: [
    { id: 'date', kind: 'date', question: 'Which date would you like to trek?', label: 'Trek date' },
    guests('How many in your group?'),
    {
      id: 'level',
      kind: 'choice',
      question: 'What kind of trek?',
      label: 'Trek',
      options: ['Easy walk', 'Moderate trek', 'Full-day trek', 'Please suggest'],
    },
    campfire,
  ],
  manpower: [
    { id: 'company', kind: 'text', question: 'Company or organisation name?', label: 'Company', placeholder: 'Company name' },
    { id: 'people', kind: 'number', question: 'How many people do you need?', label: 'People needed' },
    {
      id: 'purpose',
      kind: 'choice',
      question: 'What type of work?',
      label: 'Work',
      options: ['Helpers / labour', 'Loading & unloading', 'Packing', 'Housekeeping', 'Construction', 'Kitchen staff', 'Drivers', 'Other'],
    },
    { id: 'date', kind: 'date', question: 'From which date?', label: 'Start date' },
  ],
};

export const stepsFor = (topic: TopicId): Step[] => [NAME, PHONE, ...FLOWS[topic]];

export type Country = { iso: string; flag: string; dial: string; name: string; min: number; max: number };
export const COUNTRIES: Country[] = [
  { iso: 'IN', flag: '🇮🇳', dial: '+91', name: 'India', min: 10, max: 10 },
  { iso: 'AE', flag: '🇦🇪', dial: '+971', name: 'UAE', min: 8, max: 9 },
  { iso: 'SA', flag: '🇸🇦', dial: '+966', name: 'Saudi Arabia', min: 9, max: 9 },
  { iso: 'QA', flag: '🇶🇦', dial: '+974', name: 'Qatar', min: 8, max: 8 },
  { iso: 'OM', flag: '🇴🇲', dial: '+968', name: 'Oman', min: 8, max: 8 },
  { iso: 'KW', flag: '🇰🇼', dial: '+965', name: 'Kuwait', min: 8, max: 8 },
  { iso: 'BH', flag: '🇧🇭', dial: '+973', name: 'Bahrain', min: 8, max: 8 },
  { iso: 'SG', flag: '🇸🇬', dial: '+65', name: 'Singapore', min: 8, max: 8 },
  { iso: 'MY', flag: '🇲🇾', dial: '+60', name: 'Malaysia', min: 9, max: 10 },
  { iso: 'LK', flag: '🇱🇰', dial: '+94', name: 'Sri Lanka', min: 9, max: 9 },
  { iso: 'GB', flag: '🇬🇧', dial: '+44', name: 'United Kingdom', min: 10, max: 10 },
  { iso: 'US', flag: '🇺🇸', dial: '+1', name: 'USA', min: 10, max: 10 },
  { iso: 'CA', flag: '🇨🇦', dial: '+1', name: 'Canada', min: 10, max: 10 },
  { iso: 'AU', flag: '🇦🇺', dial: '+61', name: 'Australia', min: 9, max: 9 },
  { iso: 'DE', flag: '🇩🇪', dial: '+49', name: 'Germany', min: 10, max: 11 },
];
