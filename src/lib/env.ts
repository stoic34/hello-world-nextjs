export const env = {
  isProduction: process.env.NODE_ENV === 'production',
  isDevelopment: process.env.NODE_ENV === 'development',
  isTest: process.env.NODE_ENV === 'test',
  api: {
    url: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api',
  },
  app: {
    name: process.env.NEXT_PUBLIC_APP_NAME || 'Next.js App',
    description: process.env.NEXT_PUBLIC_APP_DESCRIPTION || 'A Next.js application',
    url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  },
} as const;

export type Env = typeof env; 