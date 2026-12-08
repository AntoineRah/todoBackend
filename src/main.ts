import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { NodeAdapter } from '@nestjs/platform-node';
import { NestExpressApplication } from '@nestjs/platform-express';
import QueryString from 'qs';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(
    AppModule,
    new NodeAdapter({
      querystringParser: (str) => QueryString.parse(str),
    }),
  );
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
