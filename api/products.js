// Vercel Serverless Function - /api/products
// Arsitektur No-DB: Menggunakan In-Memory Store & Fallback Data

let defaultProducts = [
  { id: 1, name: 'Vintage Tee White Graphic', price: 120000, oldPrice: 160000, size: 'L', category: 'Kaos', tag: 'Best Seller',
    condition: '9/10', measure: 'LD 54 × P 72 cm', desc: 'Kaos katun premium tebal single stitch. Bersih tanpa minus noda.',
    img: './img/item-1.jpg', sold: false },
  { id: 2, name: 'Oversized Heavyweight Hoodie Grey', price: 180000, oldPrice: 250000, size: 'XL', category: 'Hoodie', tag: 'Baru Masuk',
    condition: '9.5/10', measure: 'LD 62 × P 74 cm', desc: 'Fleece tebal hangat dengan potongan boxy fit. Tali serut lengkap.',
    img: './img/hero.jpg', sold: false },
  { id: 3, name: 'Straight Denim Jeans Washed', price: 210000, size: '32', category: 'Celana', tag: '',
    condition: '8.5/10', measure: 'LP 82 × P 102 cm', desc: 'Denim rigid kokoh warna fading alami. Potongan lurus santai.',
    img: './img/item-2.jpg', sold: true },
  { id: 4, name: 'Genuine Leather Biker Jacket', price: 350000, oldPrice: 450000, size: 'M', category: 'Jaket', tag: 'Item Langka',
    condition: '9/10', measure: 'LD 56 × P 64 cm', desc: 'Kulit asli mulus, zipper YKK normal, furing dalam rapi.',
    img: './img/item-3.jpg', sold: false },
  { id: 5, name: 'Vintage Bomber Jacket Rust', price: 250000, size: 'M', category: 'Jaket', tag: '',
    condition: '9/10', measure: 'LD 58 × P 66 cm', desc: 'Warna rust khas 90-an dengan karet pinggang masih kencang.',
    img: './img/item-4.jpg', sold: false },
  { id: 6, name: 'Basic Heavy Black Tee', price: 95000, oldPrice: 130000, size: 'M', category: 'Kaos', tag: 'Spesial',
    condition: '9/10', measure: 'LD 52 × P 70 cm', desc: 'Warna hitam pekat katun combed 20s solid tanpa pudar.',
    img: './img/item-5.jpg', sold: false },
];

let products = [...defaultProducts];

export default function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { method } = req;

  switch (method) {
    case 'GET':
      return res.status(200).json({ success: true, data: products });

    case 'POST': {
      const newProduct = req.body;
      if (!newProduct || !newProduct.name || !newProduct.price) {
        return res.status(400).json({ success: false, message: 'Nama dan harga wajib diisi' });
      }
      newProduct.id = Date.now();
      newProduct.sold = Boolean(newProduct.sold);
      products.unshift(newProduct);
      return res.status(201).json({ success: true, data: newProduct });
    }

    case 'PATCH': {
      const { id, ...updates } = req.body;
      if (!id) {
        return res.status(400).json({ success: false, message: 'ID produk wajib disertakan' });
      }
      const index = products.findIndex(p => String(p.id) === String(id));
      if (index === -1) {
        return res.status(404).json({ success: false, message: 'Produk tidak ditemukan' });
      }
      products[index] = { ...products[index], ...updates };
      return res.status(200).json({ success: true, data: products[index] });
    }

    case 'DELETE': {
      const { id } = req.query || req.body;
      if (!id) {
        return res.status(400).json({ success: false, message: 'ID produk wajib disertakan' });
      }
      products = products.filter(p => String(p.id) !== String(id));
      return res.status(200).json({ success: true, message: 'Produk berhasil dihapus' });
    }

    default:
      res.setHeader('Allow', ['GET', 'POST', 'PATCH', 'DELETE']);
      return res.status(405).end(`Method ${method} Not Allowed`);
  }
}

