type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  inStock: boolean;
};

const products: Product[] = [
  {
    id: '1e6f1b2a-3c4d-4f5e-8a9b-123456789001',
    name: 'Smartphone',
    description: 'Latest model smartphone with OLED display',
    price: 699.99,
    category: 'electronics',
    inStock: true
  },
  {
    id: '3f29c1a8-8b4d-4e2a-a3f0-1b2c3d4e5f6a',
    name: 'Laptop',
    description: 'High-performance laptop for gaming and work',
    price: 1299.5,
    category: 'electronics',
    inStock: false
  },
  {
    id: '7a8b9c0d-1e2f-4a5b-8c9d-0e1f2a3b4c5d',
    name: 'Novel Book',
    description: 'Fiction book with gripping story',
    price: 19.99,
    category: 'books',
    inStock: true
  },
  {
    id: '5e6f7a8b-9c0d-4e1f-a2b3-6c7d8e9f0a1b',
    name: 'T-Shirt',
    description: 'Comfortable cotton t-shirt',
    price: 25,
    category: 'clothing',
    inStock: true
  },
  {
    id: '2b3c4d5e-6f7a-4b8c-9d0e-1f2a3b4c5d6e',
    name: 'Headphones',
    description: 'Wireless over-ear headphones with noise cancellation',
    price: 199.99,
    category: 'electronics',
    inStock: false
  }
];

export default products;
