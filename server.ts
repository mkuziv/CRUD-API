import 'dotenv/config';
import Fastify from 'fastify';
import products from './models/products.js';
import { validate as isUuid } from 'uuid';
import { randomUUID } from 'crypto';

const PORT = Number(process.env.PORT) || 4000;

const fastify = Fastify({ logger: true });

type Params = { productId: string };

type Body = {
  name: string;
  description: string;
  price: number;
  category: string;
  inStock: boolean;
};

fastify.get('/api/products', async (request, reply) => {
  return reply.code(200).send(products);
});

fastify.get<{ Params: Params }>(
  '/api/products/:productId',
  async (request, reply) => {
    const { productId } = request.params;

    if (!isUuid(productId)) {
      return reply.code(400).send({ message: 'Invalid productId' });
    }

    const product = products.find((product) => product.id === productId);

    if (!product) {
      return reply.code(404).send({ message: 'Product not found' });
    }
    return reply.code(200).send(product);
  },
);

fastify.post<{ Body: Body }>('/api/products', async (request, reply) => {
  const { name, description, price, category, inStock } = request.body;
  if (
    typeof name !== 'string' ||
    !name.trim() ||
    typeof description !== 'string' ||
    !description.trim() ||
    typeof price !== 'number' ||
    price <= 0 ||
    typeof category !== 'string' ||
    !category.trim() ||
    typeof inStock !== 'boolean'
  ) {
    return reply.code(400).send({ message: 'Invalid product data' });
  }
  const product = {
    id: randomUUID(),
    name,
    description,
    price,
    category,
    inStock,
  };
  products.push(product);
  return reply.code(201).send(product);
});

fastify.put<{ Params: Params; Body: Body }>(
  '/api/products/:productId',
  async (request, reply) => {
    const { productId } = request.params;

    if (!isUuid(productId)) {
      return reply.code(400).send({ message: 'Invalid productId' });
    }
    const newProduct = request.body;

    const { name, description, price, category, inStock } = newProduct;

    if (
      typeof name !== 'string' ||
      !name.trim() ||
      typeof description !== 'string' ||
      !description.trim() ||
      typeof price !== 'number' ||
      price <= 0 ||
      typeof category !== 'string' ||
      !category.trim() ||
      typeof inStock !== 'boolean'
    ) {
      return reply.code(400).send({ message: 'Invalid product data' });
    }

    const product = products.find((p) => p.id === productId);
    if (!product) {
      return reply.code(404).send({ message: 'Product not found' });
    }

    product.name = newProduct.name ?? product.name;
    product.description = newProduct.description ?? product.description;
    product.price = newProduct.price ?? product.price;
    product.category = newProduct.category ?? product.category;
    product.inStock = newProduct.inStock ?? product.inStock;

    return reply.code(200).send(product);
  },
);

fastify.delete<{ Params: Params }>('/api/products/:productId', async (request, reply) => {
  const { productId } = request.params;

  if (!isUuid(productId)) {
    return reply.code(400).send({ message: 'Invalid productId' });
  }

  const productIndex = products.findIndex(
    (product) => product.id === productId,
  );

  if (productIndex === -1) {
    return reply.code(404).send({ message: 'Product not found' });
  }

  products.splice(productIndex, 1);

  return reply.code(204).send();
});

fastify.setNotFoundHandler((request, reply) => {
  reply.code(404).send({ message: 'Route not found' });
});

fastify.setErrorHandler((error, request, reply) => {
  console.error(error);
  reply.code(500).send({ message: 'Internal server error' });
});

fastify.listen({ port: PORT }).then((address) => {
  console.log(`Server running at ${address}`);
});
