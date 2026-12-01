import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestExpressApplication } from '@nestjs/platform-express';
import helmet from 'helmet';
import { EnvSchema } from './src/config/env.schema.js';

// Configure shared HTTP settings for both main.ts and e2e test suites
export function configureApp(app: NestExpressApplication): void {
  const configService = app.get<ConfigService<EnvSchema, true>>(ConfigService);
  const corsOrigin = configService.get('CORS_ORIGIN', { infer: true });

  // Prefix all controller routes with /api/v1
  app.setGlobalPrefix('api/v1');

  // Enforce strict DTO validation and payload transformation globally
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Add standard HTTP security headers
  app.use(helmet());

  // Restrict cross-origin browser access to the configured frontend origin
  app.enableCors({ origin: corsOrigin });
}