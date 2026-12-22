// Design tokens modelled on the requested reference layout
export const COLORS = {
  ink: '#1A1A1A',
  olive: '#485342',
  oliveDark: '#2F3A29',
  oliveMuted: '#6B7665',
  sage: '#AEB5B0',
  mist: '#DBE2DD',
};

export const CONTACT = {
  phoneDisplay: '+91 81231 66528',
  phoneHref: 'tel:+918123166528',
  email: 'hello@cozyretreat.com',
  instagramHandle: 'Loftystay',
  instagramUrl: 'https://www.instagram.com/lofty.stay?evlk=MWk2ZWNtZHFic3NrYw==',
  address: 'No:4/297, Selas Road, Palada, Ketti, Udagamandalam, Ooty - 643001',
  mapsUrl:
    'https://maps.google.com/?q=No:4/297,+Selas+Road,+Palada,+Ketti,+Udagamandalam,+Ooty-643001,+Tamil+Nadu',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Accommodation', href: '#accommodation' },
  { label: 'Explore Ooty', href: '#place-to-be' },
  { label: 'Gallery', href: '#instagram' },
  { label: 'Contact', href: '#contact' },
];

export const img = (name: string) => `/images/ooty_cozy_retreat_${name}.png`;
