import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { NestExpressApplication } from '@nestjs/platform-express';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module.js';
import { configureApp } from '../configure-app.js';
import { EnvSchema } from './config/env.schema.js';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  const configService = app.get<ConfigService<EnvSchema, true>>(ConfigService);

  // Apply shared global prefix, validation pipe, helmet, and CORS settings
  configureApp(app);

  // Expose interactive API documentation at /docs
  const swaggerConfig = new DocumentBuilder()
    .setTitle('ShelfSpot API')
    .setDescription('Backend API for ShelfSpot')
    .setVersion('1.0')
    .build();
  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('docs', app, document);

  const port = configService.get('PORT', { infer: true });

  // Bind to 0.0.0.0 so containerized and cloud platforms can reach the server
  await app.listen(port, '0.0.0.0');
}

void bootstrap();