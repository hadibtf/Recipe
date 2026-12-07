import estamboliImage from '../assets/estamboli.webp';

const baseUrl = import.meta.env.BASE_URL;

export const recipeImages = {
  pizza: `${baseUrl}imgs/pizza-dough.jpg`,
  crepe: `${baseUrl}imgs/crepe-batter.jpg`,
  bechamel: `${baseUrl}imgs/bechamel.jpg`,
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
