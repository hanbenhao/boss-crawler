import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { CurrentUser } from './decorators/current-user.decorator';
import { LoginDto, RegisterDto } from './dto/auth.dto';
import {
  InitRolesResponseDto,
  LoginResponseDto,
  RegisterResponseDto,
  UserProfileDto,
} from './dto/auth.response.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @ApiOperation({
    summary: '用户注册',
    description: '创建新用户并返回用户信息，不包含密码',
  })
  @ApiResponse({
    status: 201,
    description: '注册成功',
    type: RegisterResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: '请求参数错误',
  })
  @ApiResponse({
    status: 409,
    description: '用户名或邮箱已存在',
  })
  @Post('register')
  async register(
    @Body() registerDto: RegisterDto,
  ): Promise<RegisterResponseDto> {
    return this.authService.register(registerDto);
  }

  @ApiOperation({
    summary: '用户登录',
    description: '验证用户凭据并返回JWT令牌',
  })
  @ApiResponse({
    status: 200,
    description: '登录成功',
    type: LoginResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: '请求参数错误',
  })
  @ApiResponse({
    status: 401,
    description: '用户名或密码错误',
  })
  @Post('login')
  async login(@Body() loginDto: LoginDto): Promise<LoginResponseDto> {
    return this.authService.login(loginDto);
  }

  @ApiBearerAuth()
  @ApiOperation({
    summary: '获取用户资料',
    description: '获取当前登录用户的详细信息',
  })
  @ApiResponse({
    status: 200,
    description: '获取成功',
    type: UserProfileDto,
  })
  @ApiResponse({
    status: 401,
    description: '未授权访问',
  })
  @UseGuards(JwtAuthGuard)
  @Get('profile')
  getProfile(@CurrentUser() user: UserProfileDto): UserProfileDto {
    return user;
  }

  @ApiOperation({
    summary: '初始化角色',
    description: '创建系统默认角色，通常在系统首次部署时使用',
  })
  @ApiResponse({
    status: 200,
    description: '初始化成功',
    type: InitRolesResponseDto,
  })
  @ApiResponse({
    status: 500,
    description: '服务器错误',
  })
  @Get('init-roles')
  async initRoles(): Promise<InitRolesResponseDto> {
    await this.authService.initRoles();
    return { message: '角色初始化成功' };
  }
}
