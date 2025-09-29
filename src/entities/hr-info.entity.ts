import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('hr_infos')
export class HRInfo {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 50 })
  name: string; // HR姓名

  @Column({ length: 50, nullable: true })
  position: string; // HR职位，如"招聘经理"

  @Column({ type: 'timestamp', nullable: true })
  lastActiveTime: Date; // 最后活跃时间

  @Column({ type: 'int', default: 0 })
  todayReplyCount: number; // 今日回复数量

  @CreateDateColumn()
  createdAt: Date; // 创建时间

  @UpdateDateColumn()
  updatedAt: Date; // 更新时间
}
