import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('companies')
export class Company {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  name: string; // 公司名称

  @Column({ length: 50, nullable: true })
  industry: string; // 所属行业

  @Column({ length: 50, nullable: true })
  companySize: string; // 公司规模，如"100-499人"

  @Column({ length: 50, nullable: true })
  financingStage: string; // 融资阶段，如"A轮"、"上市公司"

  @Column({ type: 'text', nullable: true })
  description: string; // 公司描述

  @Column({ length: 255, nullable: true })
  address: string; // 公司地址

  @CreateDateColumn()
  createdAt: Date; // 创建时间

  @UpdateDateColumn()
  updatedAt: Date; // 更新时间
}
