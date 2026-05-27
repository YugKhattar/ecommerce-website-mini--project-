import axios from 'axios';

/** Base URL for FakeStore API */
const BASE = 'https://fakestoreapi.com';

const client = axios.create({
  baseURL: BASE,
  timeout: 20000,
});

/**
 * Fetch all products
 */
export async function fetchProducts() {
  const { data } = await client.get('/products');
  return data;
}

/**
 * Single product by id
 */
export async function fetchProductById(id) {
  const { data } = await client.get(`/products/${id}`);
  return data;
}

/**
 * Category list (strings)
 */
export async function fetchCategories() {
  const { data } = await client.get('/products/categories');
  return data;
}
