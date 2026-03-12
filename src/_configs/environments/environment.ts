import { prodConfig, devConfig, EnvironmentShema } from './index.js';

const environments = {
  dev: devConfig,
  prod: prodConfig,
} as const;

//WTF is keyof typeof
type EnvironmentKey = keyof typeof environments;

export function getEnvironment(): EnvironmentShema {
  const env = (process.env['TEST_ENV'] ?? 'dev') as EnvironmentKey;

  if (!(env in environments)) {
    throw new Error(`Unknown environment: ${env}`);
  }

  return environments[env];
}