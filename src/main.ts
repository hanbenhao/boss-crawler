import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 配置Swagger文档
  const config = new DocumentBuilder()
    .setTitle('Boss爬虫API')
    .setDescription('Boss爬虫系统的API文档')
    .setVersion('1.0')
    .addTag('auth', '认证相关接口')
    .addTag('getBossData', '爬虫数据相关接口')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  await app.listen(3000);
}
bootstrap();
