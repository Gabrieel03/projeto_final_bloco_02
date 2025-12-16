import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  app.useGlobalPipes(new ValidationPipe())
  app.enableCors();

  const config = new DocumentBuilder()
    .setTitle('Farmacia API')
    .setDescription('Projeto Farmacia - Gabriel Andrade')
    .setContact("Gabriel Andrade", "https://github.com/Gabrieel03", "gabriel_.brito@hotmail.com")
    .setVersion('1.0')
    .addTag('Usuario')
    .addTag('Produto')
    .addTag('Categoria')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('/swagger', app, document);
  
  await app.listen(process.env.PORT ?? 4000);
}
bootstrap();
