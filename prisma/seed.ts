import { PrismaClient } from '@prisma/client';
import { hash } from 'bcryptjs';

const prisma = new PrismaClient();

const categories = [
  'Tacos',
  'Burritos',
  'Enchiladas',
  'Quesadillas',
  'Soups',
  'Appetizers',
  'Main Courses',
  'Desserts',
  'Beverages',
  'Sides'
];

const products = [
  // Tacos (15 items)
  {
    name: 'Al Pastor Taco',
    description: 'Marinated pork with pineapple and cilantro',
    price: 3.99,
    image: '/images/tacos/al-pastor.jpg',
    category: 'Tacos',
    ingredients: ['Pork', 'Pineapple', 'Onion', 'Cilantro'],
    spicyLevel: 'Medium'
  },
  {
    name: 'Carne Asada Taco',
    description: 'Grilled steak with onions and salsa',
    price: 4.49,
    image: '/images/tacos/carne-asada.jpg',
    category: 'Tacos',
    ingredients: ['Steak', 'Onion', 'Cilantro', 'Lime'],
    spicyLevel: 'Mild'
  },
  // ... (13 more tacos)

  // Burritos (12 items)
  {
    name: 'California Burrito',
    description: 'Carne asada, fries, guacamole, and cheese',
    price: 11.99,
    image: '/images/burritos/california.jpg',
    category: 'Burritos',
    ingredients: ['Steak', 'French Fries', 'Guacamole', 'Cheese'],
    spicyLevel: 'Mild'
  },
  // ... (11 more burritos)

  // Enchiladas (10 items)
  {
    name: 'Mole Enchiladas',
    description: 'Chicken enchiladas with traditional mole sauce',
    price: 13.99,
    image: '/images/enchiladas/mole.jpg',
    category: 'Enchiladas',
    ingredients: ['Chicken', 'Mole Sauce', 'Cheese', 'Cream'],
    spicyLevel: 'Medium'
  },
  // ... (9 more enchiladas)

  // Quesadillas (10 items)
  {
    name: 'Mushroom Quesadilla',
    description: 'Grilled mushrooms with Oaxaca cheese',
    price: 9.99,
    image: '/images/quesadillas/mushroom.jpg',
    category: 'Quesadillas',
    ingredients: ['Mushrooms', 'Oaxaca Cheese', 'Epazote'],
    spicyLevel: 'Mild'
  },
  // ... (9 more quesadillas)

  // Soups (8 items)
  {
    name: 'Pozole Rojo',
    description: 'Traditional hominy soup with pork',
    price: 12.99,
    image: '/images/soups/pozole.jpg',
    category: 'Soups',
    ingredients: ['Pork', 'Hominy', 'Red Chiles', 'Cabbage'],
    spicyLevel: 'Hot'
  },
  // ... (7 more soups)

  // Appetizers (12 items)
  {
    name: 'Guacamole Fresco',
    description: 'Fresh avocado dip with chips',
    price: 8.99,
    image: '/images/appetizers/guacamole.jpg',
    category: 'Appetizers',
    ingredients: ['Avocado', 'Tomato', 'Onion', 'Lime'],
    spicyLevel: 'Mild'
  },
  // ... (11 more appetizers)

  // Main Courses (15 items)
  {
    name: 'Chiles en Nogada',
    description: 'Stuffed poblano peppers in walnut sauce',
    price: 18.99,
    image: '/images/main-courses/chiles-nogada.jpg',
    category: 'Main Courses',
    ingredients: ['Poblano Pepper', 'Ground Meat', 'Fruits', 'Walnut Sauce'],
    spicyLevel: 'Medium'
  },
  // ... (14 more main courses)

  // Desserts (10 items)
  {
    name: 'Churros con Chocolate',
    description: 'Crispy churros with chocolate sauce',
    price: 6.99,
    image: '/images/desserts/churros.jpg',
    category: 'Desserts',
    ingredients: ['Flour', 'Sugar', 'Cinnamon', 'Chocolate'],
    spicyLevel: 'None'
  },
  // ... (9 more desserts)

  // Beverages (8 items)
  {
    name: 'Horchata',
    description: 'Traditional rice and cinnamon drink',
    price: 3.99,
    image: '/images/beverages/horchata.jpg',
    category: 'Beverages',
    ingredients: ['Rice', 'Cinnamon', 'Milk', 'Vanilla'],
    spicyLevel: 'None'
  },
  // ... (7 more beverages)
];

async function main() {
  // Clear existing data
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();

  // Create categories
  const createdCategories = await Promise.all(
    categories.map(name =>
      prisma.category.create({
        data: { name }
      })
    )
  );

  // Create products with category relationships
  await Promise.all(
    products.map(product =>
      prisma.product.create({
        data: {
          name: product.name,
          description: product.description,
          price: product.price,
          image: product.image,
          ingredients: product.ingredients,
          spicyLevel: product.spicyLevel,
          category: {
            connect: {
              name: product.category
            }
          }
        }
      })
    )
  );

  // Create test user
  const hashedPassword = await hash('password123', 12);
  await prisma.user.create({
    data: {
      email: 'test@example.com',
      password: hashedPassword,
      name: 'Test User'
    }
  });

  console.log('Database seeded successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  }); 