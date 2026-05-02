import api from './http';

/** Backend may return an array or `{ products: [...] }` / `{ data: [...] }`. */
export function normalizeProductListResponse(payload: unknown): any[] {
  if (Array.isArray(payload)) return payload;
  if (payload && typeof payload === 'object') {
    const o = payload as Record<string, unknown>;
    if (Array.isArray(o.products)) return o.products;
    if (Array.isArray(o.data)) return o.data as any[];
  }
  return [];
}

/** POST body may be the entity or `{ product: {...} }`. */
export function extractCreatedProduct(body: unknown): Record<string, unknown> | null {
  if (!body || typeof body !== 'object') return null;
  const o = body as Record<string, unknown>;
  if ('id' in o && (typeof o.id === 'number' || typeof o.id === 'string')) {
    return o;
  }
  if (o.product && typeof o.product === 'object') {
    const p = o.product as Record<string, unknown>;
    if ('id' in p && (typeof p.id === 'number' || typeof p.id === 'string')) {
      return p;
    }
  }
  return null;
}

// ✅ GET PRODUCTS BY BRAND (backend: GET /products/brand/:id)
export const getProductsByBrand = (brandId: number) =>
  api.get(`/products/brand/${brandId}`);


// ✅ CREATE, UPDATE, DELETE PRODUCT
export const createProduct = (data: any) =>
  api.post('/products', data);


// ✅ UPDATE PRODUCT
export const updateProduct = (id: number, data: any) =>
  api.patch(`/products/${id}`, data);


// ✅ DELETE PRODUCT
export const deleteProduct = (id: number) =>
  api.delete(`/products/${id}`);



// import { api } from './axios';

// /* GET PRODUCTS BY BRAND */
// export const getProductsByBrand = async (brandId: number) => {
//   const res = await api.get(`/products/brand/${brandId}`);
//   return res.data;
// };

// /* UPDATE PRODUCT */
// export const updateProduct = async (id: number, data: any) => {
//   const res = await api.patch(`/products/${id}`, data);
//   return res.data;
// };

// /* CREATE PRODUCT */
// export const createProduct = async (data: any) => {
//   const res = await api.post('/products', data);
//   return res.data;
// };

// /* DELETE PRODUCT */
// export const deleteProduct = async (id: number) => {
//   const res = await api.delete(`/products/${id}`);
//   return res.data;
// };