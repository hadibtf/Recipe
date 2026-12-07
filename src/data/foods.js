import estamboliImage from '../assets/estamboli.webp';

export const recipeImages = {
  pizza: '/imgs/pizza-dough.jpg',
  crepe: '/imgs/crepe-batter.jpg',
  bechamel: '/imgs/bechamel.jpg',
};

export const foods = [
  {
    id: 'pizza',
    name: 'Pizza Dough',
    tagline: 'A soft, golden classic',
    route: '/pizza',
    image: recipeImages.pizza,
    status: 'active',
  },
  {
    id: 'crepe',
    name: 'Crepe Batter',
    tagline: 'Light, lacy, and endlessly versatile',
    route: '/crepe',
    image: recipeImages.crepe,
    status: 'active',
  },
  {
    id: 'bechamel',
    name: 'Béchamel Sauce',
    tagline: 'Smooth, creamy, and perfectly balanced',
    route: '/bechamel',
    image: recipeImages.bechamel,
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
