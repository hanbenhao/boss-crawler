import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { Role, RoleType } from '../entities/role.entity';
import { User } from '../entities/user.entity';
import { LoginDto, RegisterDto } from './dto/auth.dto';

interface UserResponse {
  id: number;
  username: string;
  email: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  roles: Role[];
}

interface JwtPayload {
  sub: number;
  username: string;
  roles: string[];
}

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(Role)
    private roleRepository: Repository<Role>,
    private jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterDto): Promise<UserResponse> {
    const { username, email, password } = registerDto;

    // 检查用户名和邮箱是否已存在
    const existingUser = await this.userRepository.findOne({
      where: [{ username }, { email }],
    });

    if (existingUser) {
      throw new ConflictException('用户名或邮箱已存在');
    }

    // 获取普通用户角色
    const userRole = await this.roleRepository.findOne({
      where: { name: RoleType.USER },
    });

    if (!userRole) {
      throw new Error('用户角色不存在，请先初始化角色数据');
    }

    // 创建新用户
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = this.userRepository.create({
      username,
      email,
      password: hashedPassword,
      roles: [userRole],
    });

    await this.userRepository.save(newUser);

    // 返回用户信息（不包含密码）
    const userResponse = { ...newUser } as UserResponse;
    delete (userResponse as any).password;
    return userResponse;
  }

  async login(
    loginDto: LoginDto,
  ): Promise<{ access_token: string; user: UserResponse }> {
    const { username, password } = loginDto;

    // 查找用户并加载角色
    const user = await this.userRepository.findOne({
      where: { username },
      select: ['id', 'username', 'email', 'password', 'isActive'],
      relations: ['roles'],
    });

    if (!user) {
      throw new UnauthorizedException('用户名或密码错误');
    }

    // 验证密码
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('用户名或密码错误');
    }

    // 检查用户是否被禁用
    if (!user.isActive) {
      throw new UnauthorizedException('用户已被禁用');
    }

    // 生成JWT令牌
    const payload: JwtPayload = {
      sub: user.id,
      username: user.username,
      roles: user.roles.map((role) => role.name),
    };

    // 返回令牌和用户信息
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        isActive: user.isActive,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
        roles: user.roles,
      },
    };
  }

  async validateUser(userId: number): Promise<UserResponse | null> {
    const user = await this.userRepository.findOne({
      where: { id: userId },
      relations: ['roles'],
    });

    if (!user) {
      return null;
    }

    const userResponse = { ...user } as UserResponse;
    delete (userResponse as any).password;
    return userResponse;
  }

  // 初始化角色数据的方法
  async initRoles(): Promise<void> {
    const adminRoleExists = await this.roleRepository.findOne({
      where: { name: RoleType.ADMIN },
    });

    if (!adminRoleExists) {
      const adminRole = this.roleRepository.create({
        name: RoleType.ADMIN,
        description: '系统管理员，拥有所有权限',
      });
      await this.roleRepository.save(adminRole);
    }

    const userRoleExists = await this.roleRepository.findOne({
      where: { name: RoleType.USER },
    });

    if (!userRoleExists) {
      const userRole = this.roleRepository.create({
        name: RoleType.USER,
        description: '普通用户，拥有基本权限',
      });
      await this.roleRepository.save(userRole);
    }
  }
}
