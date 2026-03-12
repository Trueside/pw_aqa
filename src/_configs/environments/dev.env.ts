import type { EnvironmentShema } from './environment.shema.js';

export const devConfig: EnvironmentShema = {
  baseUrl: 'https://playwright.dev',
  apiUrl: 'https://api.example.com',
  timeout: 30000,
  retries: 1,
};