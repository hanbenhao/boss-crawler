import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: `src/config/environments/${process.env.NODE_ENV}.env`,
      isGlobal: true,
    }),
    // 其他模块
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
