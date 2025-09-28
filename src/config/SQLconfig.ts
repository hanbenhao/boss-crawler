import { ConfigService } from '@nestjs/config';
import { ENV } from './env';

// 定义环境类型
type EnvType = 'test' | 'pre' | 'default';

// 定义配置类型
interface SQLConfigType {
  host: string;
  port: number;
  user: string;
  password: string;
  database: string;
}

// 根据不同环境配置的默认值
const envConfigs: Record<EnvType, SQLConfigType> = {
  test: {
    host: '8.140.216.215',
    port: 3306,
    user: 'test_user',
    password: 'test_password',
    database: 'data-crawling-test',
  },
  pre: {
    host: '8.140.216.215',
    port: 3306,
    user: 'pre_user',
    password: 'pre_password',
    database: 'data-crawling-pre',
  },
  // 默认环境配置
  default: {
    host: '8.140.216.215',
    port: 3306,
    user: 'hanbenhao',
    password: 'han762547265...',
    database: `data-crawling-${ENV}`,
  },
};

// 获取当前环境配置，使用类型断言确保类型安全
export const SQLconfig = envConfigs[ENV as EnvType] || envConfigs.default;

export const getSQLConfig = (configService: ConfigService) => {
  return {
    host: configService.get<string>('DB_HOST') || SQLconfig.host,
    port:
      configService.get<number>('DB_PORT') || Number(SQLconfig.port) || 3306,
    username: configService.get<string>('DB_USERNAME') || SQLconfig.user,
    password: configService.get<string>('DB_PASSWORD') || SQLconfig.password,
    database: configService.get<string>('DB_DATABASE') || SQLconfig.database,
  };
};
