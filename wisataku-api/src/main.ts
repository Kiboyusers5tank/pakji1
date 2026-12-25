
import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle('WisataKu API')
    .setDescription('API untuk aplikasi WisataKu')
    .setVersion('1.0')
    .build();

  const document = SwaggerModule.createDocument(app, config);

  SwaggerModule.setup('api', app, document);

  await app.listen(3000, '0.0.0.0');

  console.log('WisataKu API berjalan di: http://127.0.0.1:3000');
  console.log('Swagger tersedia di: http://127.0.0.1:3000/api');
}

bootstrap();
