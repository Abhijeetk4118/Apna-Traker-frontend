import api from './http';
import type { Brand } from '../types';

export const getBrands = async (): Promise<Brand[]> => {
  const res = await api.get<Brand[]>('/brands');
  return res.data;
};

export const createBrand = async (name: string) => {
  const res = await api.post('/brands', { name });
  return res.data;
};

export const updateBrand = async (id: number, name: string) => {
  const res = await api.patch(`/brands/${id}`, { name });
  return res.data;
};

export const deleteBrand = async (id: number) => {
  const res = await api.delete(`/brands/${id}`);
  return res.data;
};
