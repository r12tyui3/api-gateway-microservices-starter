import { Injectable } from '@nestjs/common';
import { UserDto } from '@app/shared';

@Injectable()
export class UsersService {
  private readonly users: UserDto[] = [
    {
      id: '1',
      username: 'john',
      email: 'john@example.com',
    },
    {
      id: '2',
      username: 'maria',
      email: 'maria@example.com',
    },
  ];

  async findOne(username: string): Promise<UserDto | undefined> {
    return this.users.find(user => user.username === username);
  }

  async findAll(): Promise<UserDto[]> {
    return this.users;
  }
}