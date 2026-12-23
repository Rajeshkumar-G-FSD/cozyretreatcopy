// Design tokens modelled on the requested reference layout
export const COLORS = {
  ink: '#1A1A1A',
  olive: '#485342',
  oliveDark: '#2F3A29',
  oliveMuted: '#6B7665',
  sage: '#AEB5B0',
  mist: '#DBE2DD',
};

// Primary number is also the WhatsApp line; the other two are call-only.
export const PHONES = [
  { display: '96262 68231', href: 'tel:+919626268231', primary: true },
  { display: '96553 26368', href: 'tel:+919655326368', primary: false },
  { display: '80565 48553', href: 'tel:+918056548553', primary: false },
];

export const WHATSAPP_NUMBER = '919626268231';
export const whatsappLink = (text?: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

export const CONTACT = {
  phoneDisplay: PHONES[0].display,
  phoneHref: PHONES[0].href,
  email: 'hello@cozyretreat.com',
  instagramHandle: 'Loftystay',
  instagramUrl: 'https://www.instagram.com/lofty.stay?evlk=MWk2ZWNtZHFic3NrYw==',
};

export const CAMPFIRE = {
  price: '₹1,499',
  note: 'Per campfire. You can split it or share the cost with another group.',
};

// Hash routes: '#retreat-inn' etc. open a page; other hashes scroll on the home page.
export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Retreat Inn', href: '#retreat-inn' },
  { label: 'Retreat', href: '#retreat' },
  { label: 'Food Menu', href: '#menu' },
  { label: 'Travels', href: '#travels' },
  { label: 'Trekking', href: '#trekking' },
  { label: 'Manpower', href: '#manpower' },
  { label: 'Contact', href: '#contact' },
];

export const img = (name: string) => `/images/ooty_cozy_retreat_${name}.png`;
