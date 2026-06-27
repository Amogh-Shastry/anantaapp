import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { Logger, ValidationPipe } from '@nestjs/common';
import { loadServerEnv } from '@ananta/config';
import { AppModule } from './app.module';

async function bootstrap() {
  // Fail fast if the environment is misconfigured.
  const env = loadServerEnv();

  const app = await NestFactory.create(AppModule, {
    logger: env.NODE_ENV === 'production' ? ['log', 'warn', 'error'] : ['debug', 'log', 'warn', 'error'],
  });

  app.setGlobalPrefix('', { exclude: ['health'] });
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  app.enableCors({
    origin: env.CORS_ORIGINS === '*' ? true : env.CORS_ORIGINS.split(','),
    credentials: true,
  });
  app.enableShutdownHooks();

  await app.listen(env.PORT);
  Logger.log(`🪷 Ananta API listening on http://localhost:${env.PORT}`, 'Bootstrap');
}

void bootstrap();
