import { Plant } from '@/contexts/CartContext';

export const plants: Plant[] = [
  {
    id: '1',
    name: 'Monstera Deliciosa',
    category: 'Indoor Plants',
    price: 45,
    image: '/src/assets/monstera.jpg',
    description: 'A stunning tropical plant with large, split leaves. Perfect for bright, indirect light.',
  },
  {
    id: '2',
    name: 'Snake Plant',
    category: 'Indoor Plants',
    price: 28,
    image: '/src/assets/snake-plant.jpg',
    description: 'Low-maintenance air purifier that thrives on neglect. Ideal for beginners.',
  },
  {
    id: '3',
    name: 'Fiddle Leaf Fig',
    category: 'Indoor Plants',
    price: 65,
    image: '/src/assets/fiddle-leaf.jpg',
    description: 'Statement plant with large, violin-shaped leaves. Loves bright, indirect light.',
  },
  {
    id: '4',
    name: 'Lavender',
    category: 'Aromatic Plants',
    price: 22,
    image: '/src/assets/lavender.jpg',
    description: 'Fragrant herb with beautiful purple blooms. Great for relaxation and aromatherapy.',
  },
  {
    id: '5',
    name: 'Rosemary',
    category: 'Aromatic Plants',
    price: 18,
    image: '/src/assets/rosemary.jpg',
    description: 'Culinary herb with aromatic needles. Perfect for cooking and kitchen gardens.',
  },
  {
    id: '6',
    name: 'Peace Lily',
    category: 'Flowering Plants',
    price: 32,
    image: '/src/assets/peace-lily.jpg',
    description: 'Elegant white blooms and glossy leaves. Excellent air purifier for any room.',
  },
  {
    id: '7',
    name: 'Orchid',
    category: 'Flowering Plants',
    price: 48,
    image: '/src/assets/orchid.jpg',
    description: 'Exotic flowering plant with long-lasting blooms. A stunning centerpiece.',
  },
  {
    id: '8',
    name: 'Aloe Vera',
    category: 'Succulents',
    price: 20,
    image: '/src/assets/aloe-vera.jpg',
    description: 'Medicinal succulent with healing properties. Very easy to care for.',
  },
  {
    id: '9',
    name: 'Jade Plant',
    category: 'Succulents',
    price: 25,
    image: '/src/assets/jade-plant.jpg',
    description: 'Lucky succulent with thick, rounded leaves. Symbol of prosperity and friendship.',
  },
];

export const categories = ['Indoor Plants', 'Aromatic Plants', 'Flowering Plants', 'Succulents'];
