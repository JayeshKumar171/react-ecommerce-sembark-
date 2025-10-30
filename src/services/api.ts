import { Product } from '../types';

const API_BASE = 'https://fakestoreapi.com';

export const fetchProducts = async (category?: string): Promise<Product[]> => {
  let url = `${API_BASE}/products`;
  if (category) {
    url = `${API_BASE}/products/category/${category}`;
  }
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Failed to fetch products');
  }
  return response.json();
};

export const fetchProductById = async (id: number): Promise<Product> => {
  const response = await fetch(`${API_BASE}/products/${id}`);
  if (!response.ok) {
    throw new Error('Failed to fetch product');
  }
  return response.json();
};

export const fetchCategories = async (): Promise<string[]> => {
  const response = await fetch(`${API_BASE}/products/categories`);
  if (!response.ok) {
    throw new Error('Failed to fetch categories');
  }
  return response.json();
};