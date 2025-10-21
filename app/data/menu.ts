export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  category: string;
  ingredients: string[];
  spicyLevel: 'None' | 'Mild' | 'Medium' | 'Hot' | 'Extra Hot';
};

export const menuItems: MenuItem[] = [
  {
    id: 'al-pastor-taco',
    name: 'Al Pastor Taco',
    description: 'Marinated pork with pineapple and cilantro',
    price: '$3.99',
    image: '/images/menu/tacos/al-pastor.webp',
    category: 'Tacos',
    ingredients: ['Pork', 'Pineapple', 'Onion', 'Cilantro'],
    spicyLevel: 'Medium'
  },
  {
    id: 'carne-asada-taco',
    name: 'Carne Asada Taco',
    description: 'Grilled steak with onions and salsa',
    price: '$4.49',
    image: '/images/menu/tacos/carne-asada.webp',
    category: 'Tacos',
    ingredients: ['Steak', 'Onion', 'Cilantro', 'Lime'],
    spicyLevel: 'Mild'
  },
  // Add more items here...
];

export const menuCategories = [
  {
    id: 'tacos',
    name: 'Tacos',
    image: '/images/categories/tacos.webp',
    description: 'Authentic Mexican tacos with fresh ingredients'
  },
  {
    id: 'burritos',
    name: 'Burritos',
    image: '/images/categories/burritos.webp',
    description: 'Hearty burritos filled with delicious ingredients'
  },
  {
    id: 'enchiladas',
    name: 'Enchiladas',
    image: '/images/categories/enchiladas.jpg',
    description: 'Traditional enchiladas with rich sauces'
  },
  {
    id: 'quesadillas',
    name: 'Quesadillas',
    image: '/images/categories/quesadillas.jpg',
    description: 'Melted cheese with your favorite fillings'
  },
  {
    id: 'soups',
    name: 'Soups',
    image: '/images/categories/soups.jpg',
    description: 'Comforting Mexican soups and stews'
  },
  {
    id: 'appetizers',
    name: 'Appetizers',
    image: '/images/categories/appetizers.jpg',
    description: 'Start your meal with these delicious bites'
  },
  {
    id: 'main-courses',
    name: 'Main Courses',
    image: '/images/categories/main-courses.jpg',
    description: 'Satisfying main dishes full of flavor'
  },
  {
    id: 'desserts',
    name: 'Desserts',
    image: '/images/categories/desserts.jpg',
    description: 'Sweet treats to end your meal'
  },
  {
    id: 'beverages',
    name: 'Beverages',
    image: '/images/categories/beverages.jpg',
    description: 'Refreshing drinks and traditional beverages'
  }
]; 