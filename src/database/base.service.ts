import { Injectable } from '@nestjs/common';
import {
  DeepPartial,
  FindManyOptions,
  FindOptionsWhere,
  ObjectLiteral,
  Repository,
} from 'typeorm';

@Injectable()
export class BaseService<T extends ObjectLiteral> {
  constructor(private readonly repository: Repository<T>) {}

  /**
   * 通用查询方法
   * @param conditions 查询条件
   * @returns 查询结果
   */
  async findAll(conditions?: FindManyOptions<T>): Promise<T[]> {
    return this.repository.find(conditions);
  }

  /**
   * 通用分页查询方法
   * @param page 页码
   * @param limit 每页数量
   * @param conditions 查询条件
   * @returns 分页查询结果
   */
  async findByPage(
    page: number,
    limit: number,
    conditions?: FindManyOptions<T>,
  ): Promise<[T[], number]> {
    const [items, total] = await this.repository.findAndCount({
      ...conditions,
      skip: (page - 1) * limit,
      take: limit,
    });
    return [items, total];
  }

  /**
   * 通用查询单个记录方法
   * @param conditions 查询条件
   * @returns 查询结果
   */
  async findOne(conditions: FindOptionsWhere<T>): Promise<T | null> {
    return this.repository.findOne({ where: conditions });
  }

  /**
   * 通用插入方法
   * @param entity 要插入的实体
   * @returns 插入结果
   */
  async create(entity: DeepPartial<T>): Promise<T> {
    const newEntity = this.repository.create(entity);
    return this.repository.save(newEntity);
  }

  /**
   * 通用批量插入方法
   * @param entities 要插入的实体数组
   * @returns 插入结果
   */
  async createMany(entities: DeepPartial<T>[]): Promise<T[]> {
    const newEntities = entities.map((entity) =>
      this.repository.create(entity),
    );
    return this.repository.save(newEntities);
  }

  /**
   * 通用更新方法
   * @param conditions 更新条件
   * @param entity 要更新的实体
   * @returns 更新结果
   */
  async update(
    conditions: FindOptionsWhere<T>,
    entity: DeepPartial<T>,
  ): Promise<any> {
    return this.repository.update(conditions, entity as any);
  }

  /**
   * 通用删除方法
   * @param conditions 删除条件
   * @returns 删除结果
   */
  async delete(conditions: FindOptionsWhere<T>): Promise<any> {
    return this.repository.delete(conditions);
  }

  /**
   * 通用软删除方法（如果实体支持软删除）
   * @param conditions 软删除条件
   * @returns 软删除结果
   */
  async softDelete(conditions: FindOptionsWhere<T>): Promise<any> {
    return this.repository.softDelete(conditions);
  }

  /**
   * 通用恢复软删除方法（如果实体支持软删除）
   * @param conditions 恢复条件
   * @returns 恢复结果
   */
  async restore(conditions: FindOptionsWhere<T>): Promise<any> {
    return this.repository.restore(conditions);
  }

  /**
   * 获取原始Repository对象，用于执行更复杂的操作
   * @returns Repository对象
   */
  getRepository(): Repository<T> {
    return this.repository;
  }
}
