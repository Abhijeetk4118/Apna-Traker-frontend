import axios from 'axios';
import { API_BASE_URL } from './http';

/** No Authorization header — login/register must not send a stale Bearer token. */
const authClient = axios.create({
  baseURL: API_BASE_URL,
});

export type AuthBody = {
  email: string;
  password: string;
};

export type AuthSuccess = {
  access_token: string;
};

export type RegisterPending = {
  pendingApproval: true;
  message: string;
};

export const login = (body: AuthBody) =>
  authClient.post<AuthSuccess>('/auth/login', body);

export const register = (body: AuthBody) =>
  authClient.post<AuthSuccess | RegisterPending>('/auth/register', body);

export type MeResponse = {
  id: number;
  email: string;
  approved: boolean;
};

export const fetchMe = (token: string) =>
  authClient.get<MeResponse>('/auth/me', {
    headers: { Authorization: `Bearer ${token}` },
  });
