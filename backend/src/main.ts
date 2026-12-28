import { NestFactory } from '@nestjs/core';
import { AppEnvironment } from './config/app-environment.js';
import { AppModule } from './app.module.js';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  const environment = app.get(AppEnvironment);

  app.enableCors({
    origin: environment.corsOrigins,
    credentials: true,
  });
  app.enableShutdownHooks();

  await app.listen(environment.port);
}
await bootstrap();