import { Test, TestingModule } from '@nestjs/testing';
import { NestExpressApplication } from '@nestjs/platform-express';
import request from 'supertest';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { AppModule } from './../src/app.module.js';
import { configureApp } from './../src/configure-app.js';

describe('Health & Global Prefix (e2e)', () => {
  let app: NestExpressApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    // Match the Express application type used in main.ts and configureApp
    app = moduleFixture.createNestApplication<NestExpressApplication>();

    // Apply global prefix, validation pipe, helmet, and CORS before initializing
    configureApp(app);

    await app.init();
  });

  it('GET /api/v1/health returns 200 and { status: "ok" }', async () => {
    const response = await request(app.getHttpServer())
      .get('/api/v1/health')
      .expect(200);

    expect(response.body).toEqual({ status: 'ok' });
  });

  it('GET /health without prefix returns 404', async () => {
    // Confirm routes are only exposed under the configured /api/v1 prefix
    await request(app.getHttpServer()).get('/health').expect(404);
  });

  afterEach(async () => {
    await app.close();
  });
});