import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { json, urlencoded } from 'express';
import helmet from 'helmet';
import compression from 'compression';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';

const logger = new Logger('Bootstrap');

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: ['error', 'warn', 'log', 'debug', 'verbose'],
  });

  const port = process.env.PORT ?? 3001;
  const nodeEnv = process.env.NODE_ENV ?? 'development';
  const frontendUrl = process.env.FRONTEND_URL ?? 'http://localhost:3000';

  // ── Security ──
  app.use(helmet());

  // ── Compression ──
  app.use(compression());

  // ── Payload limits ──
  app.use(json({ limit: '10mb' }));
  app.use(urlencoded({ limit: '10mb', extended: true }));

  // ── CORS ──
  app.enableCors({
    origin: frontendUrl,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  // ── Global pipes ──
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );

  // ── Global filters ──
  app.useGlobalFilters(new HttpExceptionFilter());

  // ── API prefix ──
  app.setGlobalPrefix('api/v1');

  // ── Graceful shutdown ──
  process.on('SIGTERM', async () => {
    logger.log('SIGTERM signal received: closing HTTP server');
    await app.close();
    process.exit(0);
  });

  process.on('SIGINT', async () => {
    logger.log('SIGINT signal received: closing HTTP server');
    await app.close();
    process.exit(0);
  });

  // ── Start ──
  await app.listen(port);
  logger.log(`✓ Application running on http://localhost:${port}/api/v1`);
  logger.log(`✓ Environment: ${nodeEnv}`);
  logger.log(`✓ Frontend CORS: ${frontendUrl}`);
}

bootstrap().catch((err) => {
  logger.error('Failed to bootstrap application:', err);
  process.exit(1);
});
