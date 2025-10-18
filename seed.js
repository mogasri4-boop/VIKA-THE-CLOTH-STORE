// seed.js
const mongoose = require('mongoose');
require('dotenv').config();
const Product = require('./models/Product');

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    const products = [
      {
        name: 'Blue Cotton Kurti',
        description: 'Elegant hand-picked blue kurti made from soft cotton fabric.',
        price: 699,
        image: 'https://images.unsplash.com/photo-1600180758890-6b94519dede0?auto=format&fit=crop&w=500&q=80',
        stock: 12,
      },
      {
        name: 'Red Silk Saree',
        description: 'Traditional silk saree with intricate gold border.',
        price: 1599,
        image: 'https://images.unsplash.com/photo-1593032465171-d221aa2b16b4?auto=format&fit=crop&w=500&q=80',
        stock: 8,
      },
      {
        name: 'Floral Print Dress',
        description: 'Trendy floral printed dress perfect for festive occasions.',
        price: 899,
        image: 'https://images.unsplash.com/photo-1618354691613-10b63fddc5c0?auto=format&fit=crop&w=500&q=80',
        stock: 10,
      },
      {
        name: 'Pink Designer Kurti',
        description: 'Stylish pink designer kurti with embroidery work.',
        price: 749,
        image: 'https://images.unsplash.com/photo-1603190287605-e6ade32fa852?auto=format&fit=crop&w=500&q=80',
        stock: 15,
      },
      {
        name: 'Casual White Top',
        description: 'Soft cotton white top for casual outings.',
        price: 499,
        image: 'https://images.unsplash.com/photo-1601924638867-3ec3c8c8b7a5?auto=format&fit=crop&w=500&q=80',
        stock: 20,
      },
      {
        name: 'Green Chiffon Saree',
        description: 'Elegant chiffon saree with light embroidery pattern.',
        price: 1399,
        image: 'https://images.unsplash.com/photo-1607778075793-dcebe8b63249?auto=format&fit=crop&w=500&q=80',
        stock: 6,
      },
      {
        name: 'Yellow Kurti Set',
        description: 'Bright yellow kurti with matching dupatta and leggings.',
        price: 999,
        image: 'https://images.unsplash.com/photo-1599666783172-8f6b1a5d5c45?auto=format&fit=crop&w=500&q=80',
        stock: 9,
      },
      {
        name: 'Indigo Anarkali Dress',
        description: 'Long indigo anarkali dress with rich fabric and flared design.',
        price: 1499,
        image: 'https://images.unsplash.com/photo-1609864036329-08a6d38b0b6a?auto=format&fit=crop&w=500&q=80',
        stock: 7,
      },
      {
        name: 'Peach Cotton Kurti',
        description: 'Simple peach-colored kurti suitable for daily wear.',
        price: 649,
        image: 'https://images.unsplash.com/photo-1621784564115-ef31e2dcfadc?auto=format&fit=crop&w=500&q=80',
        stock: 11,
      },
      {
        name: 'Blue Linen Saree',
        description: 'Soft linen saree in sky-blue shade with printed motifs.',
        price: 1199,
        image: 'https://images.unsplash.com/photo-1596464716127-f2b5f9d7a218?auto=format&fit=crop&w=500&q=80',
        stock: 5,
      },
      // Generate more filler items up to 50
      ...Array.from({ length: 40 }).map((_, i) => ({
        name: `Fashion Item ${i + 11}`,
        description: `Trendy women’s wear collection item number ${i + 11}.`,
        price: 499 + (i % 10) * 50,
        image: `https://via.placeholder.com/400x500?text=Fashion+Item+${i + 11}`,
        stock: 5 + (i % 10),
      })),
    ];

    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log(`✅ Seeded ${products.length} products successfully!`);

    mongoose.disconnect();
  } catch (err) {
    console.error('❌ Error seeding products:', err.message);
  }
}

seed();
