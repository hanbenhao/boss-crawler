import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Like, Repository } from 'typeorm';
import { Company } from '../entities/company.entity';
import { HRInfo } from '../entities/hr-info.entity';
import { JobPosting } from '../entities/job-posting.entity';

@Injectable()
export class GetBossDataService {
  constructor(
    @InjectRepository(JobPosting)
    private jobPostingRepository: Repository<JobPosting>,
    @InjectRepository(Company)
    private companyRepository: Repository<Company>,
    @InjectRepository(HRInfo)
    private hrInfoRepository: Repository<HRInfo>,
  ) {}

  async crawlJobData(keyword: string, city: string): Promise<any> {
    // 这里实现爬取BOSS直聘数据的逻辑
    // 1. 发送HTTP请求获取页面数据
    // 2. 解析HTML提取职位信息
    // 3. 保存到数据库
    // 添加一个await操作以满足async方法需要await表达式的要求
    await new Promise((resolve) => setTimeout(resolve, 100));

    return {
      success: true,
      message: `开始爬取关键词 ${keyword} 在 ${city} 的职位数据`,
    };
  }

  async findAllJobs(
    page = 1,
    limit = 10,
  ): Promise<{ data: JobPosting[]; total: number }> {
    const [data, total] = await this.jobPostingRepository.findAndCount({
      skip: (page - 1) * limit,
      take: limit,
      relations: ['company', 'hr'],
    });
    return { data, total };
  }

  async findJobsByKeyword(
    keyword: string,
    page = 1,
    limit = 10,
  ): Promise<{ data: JobPosting[]; total: number }> {
    const [data, total] = await this.jobPostingRepository.findAndCount({
      where: [
        { title: Like(`%${keyword}%`) },
        { description: Like(`%${keyword}%`) },
      ],
      skip: (page - 1) * limit,
      take: limit,
      relations: ['company', 'hr'],
    });

    return { data, total };
  }
}
