import { Controller, Get, Post, Body, Param, UnauthorizedException } from '@nestjs/common';
import { UsersService } from './users.service';
import type { LoginRequestDto, LoginResponseDto, UserDto } from '@app/shared';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  async findAll(): Promise<UserDto[]> {
    return this.usersService.findAll();
  }

  @Get(':username')
  async findOne(@Param('username') username: string): Promise<UserDto> {
    const user = await this.usersService.findOne(username);
    if (!user) {
      throw new UnauthorizedException('User not found');
    }
    return user;
  }

  @Post('login')
  async login(@Body() loginRequest: LoginRequestDto): Promise<LoginResponseDto> {
    // In a real app, you would validate credentials against a database
    // and use a proper authentication strategy
    const user = await this.usersService.findOne(loginRequest.username);
    
    if (!user || loginRequest.password !== 'password') { // Hardcoded for demo
      throw new UnauthorizedException('Invalid credentials');
    }

    return {
      user,
      token: 'mock-jwt-token-' + user.id, // In a real app, generate a JWT
    };
  }
}