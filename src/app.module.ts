import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { DatabaseModule } from './database/database.module';
import { Company } from './entities/company.entity';
import { HRInfo } from './entities/hr-info.entity';
import { JobPosting } from './entities/job-posting.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: `src/config/environments/${process.env.NODE_ENV}.env`,
      isGlobal: true,
    }),
    DatabaseModule,
    AuthModule,
    TypeOrmModule.forFeature([Company, HRInfo, JobPosting]),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
