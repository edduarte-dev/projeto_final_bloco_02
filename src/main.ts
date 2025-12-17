import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

   const config = new DocumentBuilder()
    .setTitle('API - Farmácia')
    .setDescription('Documentação da API de Farmácia')
    .setContact('Eduardo D. Cunha', 'https://github.com/edduarte-dev', 'edu.duartecunha@gmail.com')
    .setVersion('1.0.0')
    .build();

    const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('swagger', app, document);


  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );


  
  await app.listen(4000);
}
bootstrap();


