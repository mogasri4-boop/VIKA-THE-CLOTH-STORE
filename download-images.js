const fs = require('fs');
const path = require('path');
const axios = require('axios');

const folder = path.join(__dirname, 'public', 'images');
if (!fs.existsSync(folder)) fs.mkdirSync(folder, { recursive: true });

const imageList = [
  { url: 'https://via.placeholder.com/400x500?text=Blue+Cotton+Kurti', filename: 'blue-kurti.jpg' },
  { url: 'https://via.placeholder.com/400x500?text=Red+Silk+Saree', filename: 'red-saree.jpg' },
  { url: 'https://via.placeholder.com/400x500?text=Floral+Print+Dress', filename: 'floral-dress.jpg' },
  { url: 'https://via.placeholder.com/400x500?text=Pink+Designer+Kurti', filename: 'pink-kurti.jpg' },
  { url: 'https://via.placeholder.com/400x500?text=Casual+White+Top', filename: 'white-top.jpg' },
  { url: 'https://via.placeholder.com/400x500?text=Green+Chiffon+Saree', filename: 'green-saree.jpg' },
  { url: 'https://via.placeholder.com/400x500?text=Yellow+Kurti+Set', filename: 'yellow-kurti.jpg' },
  { url: 'https://via.placeholder.com/400x500?text=Indigo+Anarkali+Dress', filename: 'indigo-anarkali.jpg' },
  { url: 'https://via.placeholder.com/400x500?text=Peach+Cotton+Kurti', filename: 'peach-kurti.jpg' },
  { url: 'https://via.placeholder.com/400x500?text=Blue+Linen+Saree', filename: 'blue-linen-saree.jpg' },
  ...Array.from({ length: 10 }).map((_, i) => ({
    url: `https://via.placeholder.com/400x500?text=Fashion+Item+${i + 11}`,
    filename: `item-${i + 11}.jpg`,
  })),
];

async function downloadImage(url, filename) {
  const filePath = path.join(folder, filename);
  const response = await axios.get(url, { responseType: 'stream' });
  response.data.pipe(fs.createWriteStream(filePath));
  return new Promise((resolve, reject) => {
    response.data.on('end', () => resolve());
    response.data.on('error', reject);
  });
}

(async () => {
  for (const { url, filename } of imageList) {
    try {
      console.log(`⬇️ Downloading ${filename}`);
      await downloadImage(url, filename);
    } catch (err) {
      console.error(`❌ Failed to download ${filename}:`, err.message);
    }
  }
  console.log('✅ All images downloaded!');
})();