import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import cookieParser from 'cookie-parser';
import { ConfigService } from '@nestjs/config';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const configService = app.get(ConfigService);
  const frontendOrigin =
    configService.get<string>('FRONTEND_ORIGIN') || 'http://localhost:3000';
  const appPort = configService.get<number>('APP_PORT') || 3001;
  const cookieName = configService.get<string>('COOKIE_NAME') || 'qid';

  app.getHttpAdapter().getInstance().set('COOKIE_NAME', cookieName);
  app.use(cookieParser());
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );
  app.enableCors({
    origin: frontendOrigin,
    credentials: true,
  });

  await app.listen(appPort);
  // eslint-disable-next-line no-console
  console.log(`🚀 API ready at http://localhost:${appPort}/graphql`);
}

bootstrap();

