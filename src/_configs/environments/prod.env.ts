import type { EnvironmentShema } from './environment.shema.js';

export const prodConfig: EnvironmentShema = {
  baseUrl: 'https://automationexercise.com',
  apiUrl: 'https://api.example.com',
  timeout: 30000,
  retries: 1,
};