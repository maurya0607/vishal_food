import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Menu from './models/Menu.js';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/foodies';

const seedFoodItems = [
  {
    name: 'Rainbow Vegetables Sandwich',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&q=80',
    time: '20–25 min',
    serves: 'Serves 1',
    price: '$10.59',
    oldPrice: '$11.70',
  },
  {
    name: 'Vegetarian Burger',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80',
    time: '20–25 min',
    serves: 'Serves 1',
    price: '$10.59',
    oldPrice: '$11.70',
  },
  {
    name: 'Raspberry Stuffed French Toast',
    image: 'https://tse4.mm.bing.net/th/id/OIP.wdgTM89W3WZLzMaZhyE8NgHaE5?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
    time: '20–25 min',
    serves: 'Serves 1',
    price: '$10.59',
    oldPrice: '$11.70',
  },
];

async function seedDatabase() {
  try {
    console.log('Connecting to database...');
    await mongoose.connect(MONGODB_URI);
    console.log('Connected. Cleaning up old menu items...');
    await Menu.deleteMany({});
    
    console.log('Inserting seed menu items...');
    await Menu.insertMany(seedFoodItems);
    console.log('Database successfully seeded with menu highlights!');
    
    mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
