import dotenv from "dotenv";
import mongoose from "mongoose";
import dns from "dns";
import Category from "./models/category.js";
import Product from "./models/product.js";

dotenv.config();
dns.setServers(["8.8.8.8", "1.1.1.1"]);

// ─── Seed Data ───────────────────────────────────────────

const categories = [
  {
    name: "กาแฟ",
    slug: "coffee",
    imageUrl: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400",
  },
  {
    name: "ชา",
    slug: "tea",
    imageUrl: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400",
  },
  {
    name: "เบเกอรี่",
    slug: "bakery",
    imageUrl: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400",
  },
  {
    name: "สมูทตี้",
    slug: "smoothie",
    imageUrl: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=400",
  },
];

// Products keyed by category slug
const productsByCategory = {
  coffee: [
    {
      name: "Espresso",
      description: "เอสเพรสโซ่ช็อตเข้ม กลมกล่อม หอมละมุน",
      price: 55,
      stock: 100,
      imageUrl: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400",
      isFeatured: true,
    },
    {
      name: "Cappuccino",
      description: "คาปูชิโน่ฟองนมนุ่ม โรยผงโกโก้",
      price: 75,
      stock: 80,
      imageUrl: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400",
      isFeatured: true,
    },
    {
      name: "Latte",
      description: "ลาเต้นมสดร้อน นุ่มนวล",
      price: 70,
      stock: 90,
      imageUrl: "https://images.unsplash.com/photo-1561882468-ef0c3f50cfd9?w=400",
      isFeatured: false,
    },
    {
      name: "Americano",
      description: "อเมริกาโน่เข้มข้น สดชื่น",
      price: 50,
      stock: 120,
      imageUrl: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefda?w=400",
      isFeatured: false,
    },
  ],
  tea: [
    {
      name: "Matcha Latte",
      description: "มัทฉะลาเต้ จากผงมัทฉะเกรดพรีเมียม",
      price: 80,
      stock: 60,
      imageUrl: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=400",
      isFeatured: true,
    },
    {
      name: "Thai Tea",
      description: "ชาไทยสูตรดั้งเดิม หวานมันกลมกล่อม",
      price: 45,
      stock: 100,
      imageUrl: "https://images.unsplash.com/photo-1558857563-b371033873b8?w=400",
      isFeatured: true,
    },
    {
      name: "Earl Grey",
      description: "ชาเอิร์ลเกรย์ หอมกลิ่นเบอร์กามอต",
      price: 55,
      stock: 70,
      imageUrl: "https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?w=400",
      isFeatured: false,
    },
  ],
  bakery: [
    {
      name: "Croissant",
      description: "ครัวซองต์เนยสดฝรั่งเศส อบกรอบนอกนุ่มใน",
      price: 65,
      stock: 40,
      imageUrl: "https://images.unsplash.com/photo-1555507036-ab1f4038024a?w=400",
      isFeatured: true,
    },
    {
      name: "Chocolate Brownie",
      description: "บราวนี่ช็อกโกแลตเข้มข้น หนึบนุ่ม",
      price: 60,
      stock: 50,
      imageUrl: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400",
      isFeatured: false,
    },
    {
      name: "Blueberry Cheesecake",
      description: "ชีสเค้กบลูเบอร์รี่ เนื้อแน่น ครีมชีสเข้มข้น",
      price: 85,
      stock: 30,
      imageUrl: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400",
      isFeatured: true,
    },
  ],
  smoothie: [
    {
      name: "Mixed Berry Smoothie",
      description: "สมูทตี้รวมเบอร์รี่สด สตรอว์เบอร์รี่ บลูเบอร์รี่ ราสเบอร์รี่",
      price: 90,
      stock: 45,
      imageUrl: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=400",
      isFeatured: true,
    },
    {
      name: "Mango Smoothie",
      description: "สมูทตี้มะม่วงสุก หวานฉ่ำ สดชื่น",
      price: 85,
      stock: 50,
      imageUrl: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=400",
      isFeatured: false,
    },
  ],
};

// ─── Seed Function ───────────────────────────────────────

const seedDatabase = async () => {
  try {
    const URI = process.env.MONGO_URI;
    if (!URI) {
      console.error("❌ MONGO_URI is not set in .env file");
      process.exit(1);
    }

    console.log("🔗 Connecting to MongoDB...");
    await mongoose.connect(URI);
    console.log("✅ Connected to MongoDB");

    // Clear existing data
    console.log("🗑️  Clearing existing categories and products...");
    await Category.deleteMany({});
    await Product.deleteMany({});

    // Insert categories
    console.log("📁 Seeding categories...");
    const insertedCategories = await Category.insertMany(categories);
    console.log(`   ✅ Inserted ${insertedCategories.length} categories`);

    // Build a slug → ObjectId map
    const categoryMap = {};
    for (const cat of insertedCategories) {
      categoryMap[cat.slug] = cat._id;
    }

    // Insert products with category references
    console.log("📦 Seeding products...");
    const allProducts = [];
    for (const [slug, products] of Object.entries(productsByCategory)) {
      for (const product of products) {
        allProducts.push({
          ...product,
          category: categoryMap[slug],
        });
      }
    }

    const insertedProducts = await Product.insertMany(allProducts);
    console.log(`   ✅ Inserted ${insertedProducts.length} products`);

    // Summary
    console.log("\n🎉 Seed completed successfully!");
    console.log("────────────────────────────────");
    for (const cat of insertedCategories) {
      const count = insertedProducts.filter(
        (p) => p.category.toString() === cat._id.toString()
      ).length;
      console.log(`   ${cat.name} (${cat.slug}): ${count} products`);
    }
    console.log("────────────────────────────────");

    await mongoose.disconnect();
    console.log("🔌 Disconnected from MongoDB");
    process.exit(0);
  } catch (error) {
    console.error("❌ Seed failed:", error);
    process.exit(1);
  }
};

seedDatabase();
