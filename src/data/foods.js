import estamboliImage from '../assets/estamboli.webp';

export const foods = [
  {
    id: 'pizza',
    name: 'Pizza Dough',
    tagline: 'A soft, golden classic',
    route: '/pizza',
    image: null,        // placeholder for now, real photo later
    status: 'active',
  },
  {
    id: 'crepe',
    name: 'Crepe Batter',
    tagline: 'Light, lacy, and endlessly versatile',
    route: '/crepe',
    image: null,
    status: 'active',
  },
  {
    id: 'bechamel',
    name: 'Béchamel Sauce',
    tagline: 'Smooth, creamy, and perfectly balanced',
    route: '/bechamel',
    image: null,
    status: 'active',
  },
  {
    id: 'estamboli',
    name: 'Estamboli with Tuna',
    tagline: 'Golden potato rice with tomato and tuna',
    route: '/estamboli',
    image: estamboliImage,
    status: 'active',
  },
];
