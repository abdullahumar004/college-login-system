/**
 * Authentication Service
 * Handles user authentication operations
 */

import apiClient from './api';

export interface RegisterData {
  username: string;
  password: string;
}

export interface LoginData {
  username: string;
  password: string;
}

export interface User {
  id: number;
  username: string;
  createdAt?: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}

/**
 * Register a new user
 */
export async function register(data: RegisterData): Promise<{ message: string; userId: number }> {
  const response = await apiClient.post('/api/register', data);
  return response.data;
}

/**
 * Login user and store token
 */
export async function login(data: LoginData): Promise<LoginResponse> {
  const response = await apiClient.post('/api/login', data);
  const { token, user } = response.data;
  
  // Store token in localStorage
  localStorage.setItem('token', token);
  
  return { token, user };
}

/**
 * Get current authenticated user
 */
export async function getUser(): Promise<User> {
  const response = await apiClient.get('/api/user');
  return response.data;
}

/**
 * Logout user
 */
export function logout(): void {
  localStorage.removeItem('token');
}

/**
 * Check if user is authenticated
 */
export function isAuthenticated(): boolean {
  return !!localStorage.getItem('token');
}

/**
 * Get stored token
 */
export function getToken(): string | null {
  return localStorage.getItem('token');
}
