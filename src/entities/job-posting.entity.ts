import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Company } from './company.entity';

@Entity('job_postings')
export class JobPosting {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  title: string; // 职位名称

  @Column({ type: 'text', nullable: true })
  description: string; // 职位描述

  @Column({ type: 'text', nullable: true })
  requirements: string; // 职位要求

  @Column({ type: 'text', nullable: true })
  responsibilities: string; // 工作职责

  @Column({ length: 50, nullable: true })
  jobType: string; // 工作类型，如"全职"、"兼职"、"实习"

  @Column({ length: 50, nullable: true })
  experienceRequirement: string; // 经验要求，如"3-5年"

  @Column({ length: 50, nullable: true })
  educationRequirement: string; // 学历要求，如"本科"

  @Column({ length: 255, nullable: true })
  location: string; // 工作地点

  @Column({ type: 'int', nullable: true })
  salaryMin: number; // 薪资范围最小值(单位：元/月)

  @Column({ type: 'int', nullable: true })
  salaryMax: number; // 薪资范围最大值(单位：元/月)

  @Column({ length: 50, nullable: true })
  salaryPeriod: string; // 薪资周期，如"月"、"年"

  @Column({ type: 'int', default: 0 })
  views: number; // 浏览次数

  @Column({ type: 'int', default: 0 })
  applications: number; // 申请人数

  @Column({ type: 'timestamp', nullable: true })
  publishedAt: Date; // 发布时间

  @Column({ type: 'timestamp', nullable: true })
  lastRefreshedAt: Date; // 最后刷新时间

  @Column({ length: 50, nullable: true })
  status: string; // 招聘状态，如"招聘中"、"已结束"

  @Column({ type: 'simple-array', nullable: true })
  tags: string[]; // 职位标签，如["五险一金", "年终奖", "弹性工作"]

  @Column({ length: 50, nullable: true })
  department: string; // 所属部门

  @Column({ type: 'int', nullable: true })
  headcount: number; // 招聘人数

  @JoinColumn({ name: 'company_id' })
  company: Company; // 关联的公司

  @Column({ nullable: false })
  companyId: number;

  @Column({ nullable: true })
  hrId: number;

  @Column({ type: 'text', nullable: true })
  benefits: string; // 福利待遇

  @Column({ length: 255, nullable: true })
  sourceUrl: string; // 招聘信息来源URL

  @Column({ length: 50, nullable: true })
  source: string; // 招聘信息来源平台，如"BOSS直聘"

  @CreateDateColumn()
  createdAt: Date; // 创建时间(爬取时间)

  @UpdateDateColumn()
  updatedAt: Date; // 更新时间
}
