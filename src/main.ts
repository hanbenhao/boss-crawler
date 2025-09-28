import { NestFactory } from '@nestjs/core';
import minimist from 'minimist';
import { AppModule } from './app.module';

async function bootstrap() {
  const argv = minimist(process.argv.slice(2));
  const env = (argv.env as 'test' | 'pre') || 'test';

  // 现在您可以使用 env 变量
  console.log(`Running in ${env} environment`);

  const app = await NestFactory.create(AppModule);
  await app.listen(3000);
}
bootstrap();
