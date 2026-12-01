import { z } from 'zod';

// Validate runtime environment variables before the application starts
export const envSchema = z.object({
  DATABASE_URL: z.string().min(1),
  DB_SSL: z.enum(['true', 'false']).default('false'),
  PORT: z.coerce.number().int().default(3000),
  JWT_SECRET: z.string().min(32),
  JWT_EXPIRES_IN: z.string().min(1).default('4h'),
  CORS_ORIGIN: z.string().min(1),
  LOAN_DAYS: z.coerce.number().int().positive().default(30),
});

export type EnvSchema = z.infer<typeof envSchema>;