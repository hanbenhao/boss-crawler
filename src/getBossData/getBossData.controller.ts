import { Controller, Get, Query } from '@nestjs/common';
import { GetBossDataService } from './getBossData.service';

@Controller('boss-data')
export class GetBossDataController {
  constructor(private readonly getBossDataService: GetBossDataService) {}

  @Get('jobs')
  async findAllJobs(@Query('page') page = 1, @Query('limit') limit = 10) {
    return this.getBossDataService.findAllJobs(+page, +limit);
  }

  @Get('search')
  async findJobsByKeyword(
    @Query('keyword') keyword: string,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
  ) {
    return this.getBossDataService.findJobsByKeyword(keyword, +page, +limit);
  }
}
