import { describe, expect, it } from 'vitest';
import { envSchema } from './env.schema.js';

describe('envSchema', () => {
  const validBaseEnv = {
    DATABASE_URL: 'postgres://shelfspot:secret@localhost:5432/shelfspot',
    JWT_SECRET: 'a'.repeat(32),
    CORS_ORIGIN: 'http://localhost:4200',
  };

  it('accepts a valid configuration and applies default values', () => {
    // Parse minimal valid input to confirm defaults are populated
    const parsed = envSchema.parse(validBaseEnv);

    expect(parsed.PORT).toBe(3000);
    expect(parsed.LOAN_DAYS).toBe(30);
    expect(parsed.JWT_EXPIRES_IN).toBe('4h');
    expect(parsed.DB_SSL).toBe('false');
  });

  it('rejects JWT_SECRET shorter than 32 characters', () => {
    // Ensure short secrets fail startup validation
    expect(() =>
      envSchema.parse({
        ...validBaseEnv,
        JWT_SECRET: 'short_secret_key',
      }),
    ).toThrow();
  });

  it('rejects missing DATABASE_URL', () => {
    // Ensure missing database connection string fails validation
    const { DATABASE_URL: _, ...withoutDbUrl } = validBaseEnv;

    expect(() => envSchema.parse(withoutDbUrl)).toThrow();
  });
});