export type Photo = { src: string; alt: string; caption: string };
export type PhotoGroup = { title: string; photos: Photo[] };

export type Property = {
  slug: 'retreat-inn' | 'retreat';
  name: string;
  area: string;
  tagline: string;
  intro: string;
  highlights: string[];
  address: string;
  mapEmbed: string;
  mapLink: string;
  cover: Photo;
  groups: PhotoGroup[];
};

const inn = (file: string, alt: string, caption: string): Photo => ({
  src: `/retreatinn/retreat-inn-ketti-ooty-${file}.jpg`,
  alt: `${alt} at Retreat Inn, Ketti, Ooty`,
  caption,
});

const town = (file: string, alt: string, caption: string): Photo => ({
  src: `/retreat/cozy-retreat-ooty-mount-pleasant-${file}.jpg`,
  alt: `${alt} at Cozy Retreat, Mount Pleasant, Ooty`,
  caption,
});

const RETREAT_INN_ADDRESS = '4/297, Selas Road, Ketti, Tamil Nadu 643213';
const RETREAT_ADDRESS =
  '175/11/3, HBR Line, Mount Pleasant Road, Near Water Board Office, Ooty, The Nilgiris - 643001';

export const RETREAT_INN: Property = {
  slug: 'retreat-inn',
  name: 'Retreat Inn',
  area: 'Ketti Valley, Ooty',
  tagline: 'A hillside villa above the Ketti valley, with waterfall and mountain views',
  intro:
    'Retreat Inn is a private villa on the slopes of Ketti, a short drive from Ooty town. Wake up to mist over the valley, ' +
    'watch the waterfall from the terrace, and end the day around a campfire with home-style food from our kitchen.',
  highlights: [
    'Open terrace with valley, waterfall and mountain views',
    'Egg swing, rooftop bamboo seating and garden benches',
    'Spacious living and dining hall',
    'Double and twin-bed rooms',
    'Home-style breakfast and dinner from our kitchen',
    'Campfire on request',
  ],
  address: RETREAT_INN_ADDRESS,
  mapEmbed: 'https://www.google.com/maps?q=11.33376,76.7345517&z=17&output=embed',
  mapLink: 'https://www.google.com/maps?q=11.33376,76.7345517&z=17',
  cover: inn('terrace-mountain-view', 'Terrace with mountain view', 'Terrace with mountain view'),
  groups: [
    {
      title: 'Views & outdoors',
      photos: [
        inn('terrace-mountain-view', 'Terrace with mountain view', 'Terrace with mountain view'),
        inn('villa-exterior', 'Villa exterior', 'The villa'),
        inn('villa-exterior-garden', 'Villa and garden', 'Villa and garden'),
        inn('waterfall-valley-view', 'Waterfall and valley view', 'Waterfall across the valley'),
        inn('monsoon-waterfall-view', 'Monsoon waterfall view', 'The waterfall in monsoon'),
        inn('misty-terrace', 'Misty terrace', 'Misty mornings on the terrace'),
        inn('terrace-egg-swing', 'Terrace with egg swing', 'Terrace swing'),
        inn('egg-swing-chair', 'Egg swing chair', 'Egg swing chair'),
        inn('rooftop-bamboo-seating', 'Rooftop bamboo seating', 'Rooftop seating'),
        inn('garden-seating', 'Garden seating', 'Garden bench'),
      ],
    },
    {
      title: 'Living, dining & kitchen',
      photos: [
        inn('living-room', 'Living room', 'Living room'),
        inn('living-room-tv', 'Living room with TV', 'Living room TV wall'),
        inn('living-dining-hall', 'Living and dining hall', 'Living & dining hall'),
        inn('dining-area', 'Dining area', 'Dining area'),
        inn('homemade-food-dining', 'Home-style food served at the dining table', 'Home-style food'),
        inn('kitchen', 'Kitchen', 'Kitchen'),
      ],
    },
    {
      title: 'Bedrooms',
      photos: [
        inn('bedroom-1', 'Double bedroom', 'Double bedroom'),
        inn('bedroom-2', 'Double bedroom', 'Double bedroom'),
        inn('bedroom-3', 'Double bedroom', 'Double bedroom'),
        inn('bedroom-with-tv', 'Bedroom with TV', 'Bedroom with TV'),
        inn('twin-bedroom-1', 'Twin-bed room', 'Twin-bed room'),
        inn('twin-bedroom-2', 'Twin-bed room', 'Twin-bed room'),
        inn('twin-bedroom-3', 'Twin-bed room', 'Twin-bed room'),
        inn('twin-bedroom-4', 'Twin-bed room', 'Twin-bed room'),
        inn('bathroom', 'Bathroom', 'Bathroom'),
      ],
    },
  ],
};

export const RETREAT: Property = {
  slug: 'retreat',
  name: 'Retreat',
  area: 'Mount Pleasant, Ooty town',
  tagline: 'A spacious family home in Ooty town',
  intro:
    'Cozy Retreat on Mount Pleasant Road is a large, homely bungalow in Ooty town. It suits families and groups who want ' +
    'big shared spaces, comfortable bedrooms and quick access to the town, with the city lights below at night.',
  highlights: [
    'Large living hall with a grand staircase',
    'Wooden family dining table',
    'Comfortable bedrooms for families and groups',
    'Balcony views over Ooty town at night',
    'In Ooty town, a short drive from the main sights',
    'Campfire on request',
  ],
  address: RETREAT_ADDRESS,
  mapEmbed: `https://www.google.com/maps?q=${encodeURIComponent(RETREAT_ADDRESS)}&output=embed`,
  mapLink: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(RETREAT_ADDRESS)}`,
  cover: town('exterior-dusk-1', 'Bungalow at dusk', 'Cozy Retreat at dusk'),
  groups: [
    {
      title: 'The house',
      photos: [
        town('exterior-dusk-1', 'Bungalow at dusk', 'At dusk'),
        town('exterior-day', 'Bungalow in daylight', 'In daylight'),
        town('exterior-dusk-2', 'Bungalow at dusk', 'Evening lights'),
        town('exterior-night-1', 'Bungalow at night', 'At night'),
        town('exterior-night-2', 'Bungalow at night', 'At night'),
        town('exterior-night-3', 'Bungalow at night', 'At night'),
        town('exterior-night-4', 'Bungalow at night', 'At night'),
        town('night-city-view', 'Night view of Ooty town', 'Ooty town at night'),
      ],
    },
    {
      title: 'Living & dining',
      photos: [
        town('living-room-1', 'Living hall', 'Living hall'),
        town('living-room-2', 'Living hall', 'Living hall'),
        town('staircase-chandelier', 'Staircase and chandelier', 'Staircase & chandelier'),
        town('dining-table', 'Wooden dining table', 'Dining table'),
      ],
    },
    {
      title: 'Bedrooms',
      photos: [
        town('bedroom-1', 'Bedroom', 'Bedroom'),
        town('bedroom-2', 'Bedroom', 'Bedroom'),
        town('bedroom-3', 'Bedroom', 'Bedroom'),
      ],
    },
  ],
};

export const PROPERTIES = [RETREAT_INN, RETREAT];
