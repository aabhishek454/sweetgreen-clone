require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Product = require("./models/Product");

const sampleProducts = [
  {
    name: "Harvest Bowl",
    description: "Roasted chicken, warm wild rice, sweet potatoes, apples, almonds, local goat cheese, balsamic vinaigrette.",
    price: 13.95,
    category: "Signature Bowls",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80",
    calories: 680,
    dietary: ["Gluten-Free"]
  },
  {
    name: "Guacamole Greens",
    description: "Roasted chicken, avocado, tomatoes, red onions, shredded cabbage, tortilla chips, spring mix, chopped romaine, lime cilantro jalapeño vinaigrette.",
    price: 12.95,
    category: "Salads",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800&q=80",
    calories: 530,
    dietary: ["Gluten-Free", "Dairy-Free"]
  },
  // Custom Components
  { name: "Wild Rice", description: "Warm wild rice blend", price: 0, category: "Bases", image: "https://images.unsplash.com/photo-1536304929831-ee1ca9d44906?w=800&q=80", calories: 150, isCustomComponent: true },
  { name: "Chopped Romaine", description: "Fresh chopped romaine", price: 0, category: "Bases", image: "https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?w=800&q=80", calories: 20, isCustomComponent: true },
  { name: "Roasted Chicken", description: "Oven roasted chicken breast", price: 3.50, category: "Proteins", image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=800&q=80", calories: 180, isCustomComponent: true },
  { name: "Tofu", description: "Roasted tofu", price: 2.50, category: "Proteins", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80", calories: 120, isCustomComponent: true, dietary: ["Vegan"] },
  { name: "Sweet Potatoes", description: "Roasted sweet potatoes", price: 0.50, category: "Toppings", image: "https://images.unsplash.com/photo-1596647900977-628d0b50302b?w=800&q=80", calories: 90, isCustomComponent: true, dietary: ["Vegan"] },
  { name: "Balsamic Vinaigrette", description: "Classic balsamic vinaigrette", price: 0, category: "Dressings", image: "https://images.unsplash.com/photo-1592659353982-f674900ce882?w=800&q=80", calories: 100, isCustomComponent: true, dietary: ["Vegan"] }
];

const seedDB = async () => {
  await connectDB();
  try {
    await Product.deleteMany();
    console.log("Products Deleted");

    await Product.insertMany(sampleProducts);
    console.log("Database Seeded");
    
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedDB();
