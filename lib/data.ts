import { MenuItem } from '@/types';

export const menuItems: MenuItem[] = [
  // Entrées
  {
    id: 1,
    name: 'Tartare de Saumon',
    description: 'Saumon frais mariné aux agrumes, avocat et ciboulette',
    price: 14,
    category: 'entree',
  },
  {
    id: 2,
    name: 'Velouté de Champignons',
    description: 'Crème de champignons sauvages, truffe et croûtons maison',
    price: 12,
    category: 'entree',
  },
  {
    id: 3,
    name: 'Burrata Crémeuse',
    description: 'Burrata italienne, tomates confites, basilic et huile d\'olive',
    price: 13,
    category: 'entree',
  },
  
  // Plats
  {
    id: 4,
    name: 'Filet de Boeuf',
    description: 'Filet mignon, sauce au poivre vert, légumes de saison rôtis',
    price: 28,
    category: 'plat',
  },
  {
    id: 5,
    name: 'Risotto aux Fruits de Mer',
    description: 'Riz carnaroli, crevettes, moules, calamars et safran',
    price: 24,
    category: 'plat',
  },
  {
    id: 6,
    name: 'Magret de Canard',
    description: 'Magret rôti, purée de patate douce et sauce aux cerises',
    price: 26,
    category: 'plat',
  },
  {
    id: 7,
    name: 'Ravioles Maison',
    description: 'Ravioles ricotta-épinards, sauce tomate basilic',
    price: 20,
    category: 'plat',
  },
  
  // Desserts
  {
    id: 8,
    name: 'Tarte Citron Meringuée',
    description: 'Pâte sablée, crème au citron et meringue italienne',
    price: 9,
    category: 'dessert',
  },
  {
    id: 9,
    name: 'Tiramisu Traditionnel',
    description: 'Mascarpone, café, cacao et biscuits à la cuillère',
    price: 8,
    category: 'dessert',
  },
  {
    id: 10,
    name: 'Fondant au Chocolat',
    description: 'Coeur coulant, glace vanille et crème anglaise',
    price: 10,
    category: 'dessert',
  },
];

export const categories = [
  { id: 'entree', label: 'Entrées' },
  { id: 'plat', label: 'Plats' },
  { id: 'dessert', label: 'Desserts' },
];
