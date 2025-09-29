import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GetBossDataService } from './getBossData.service';
import { GetBossDataController } from './getBossData.controller';
import { JobPosting } from '../entities/job-posting.entity';
import { Company } from '../entities/company.entity';
import { HRInfo } from '../entities/hr-info.entity';

@Module({
  imports: [TypeOrmModule.forFeature([JobPosting, Company, HRInfo])],
  controllers: [GetBossDataController],
  providers: [GetBossDataService],
  exports: [GetBossDataService],
})
export class GetBossDataModule {}
