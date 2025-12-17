import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { User } from './user.model';
import { createUser } from './create-user';
import { getUsers } from './get-users';
import { getUserById } from './get-user-by-id';
import { updateUser } from './update-user';
import type { UpdateUserData } from './update-user';
import { deleteUser } from './delete-user';

@Controller('users')
export class UsersController {
  @Post()
  async create(
    @Body() body: { email: string; password: string; name: string },
  ): Promise<User> {
    return createUser(body.email, body.password, body.name);
  }

  @Get()
  async findAll(): Promise<User[]> {
    return getUsers();
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<User> {
    const user = await getUserById(parseInt(id, 10));
    if (!user) {
      throw new HttpException('User not found', HttpStatus.NOT_FOUND);
    }
    return user;
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() body: UpdateUserData,
  ): Promise<User> {
    const user = await updateUser(parseInt(id, 10), body);
    if (!user) {
      throw new HttpException('User not found', HttpStatus.NOT_FOUND);
    }
    return user;
  }

  @Delete(':id')
  async remove(@Param('id') id: string): Promise<{ deleted: boolean }> {
    const deleted = await deleteUser(parseInt(id, 10));
    if (!deleted) {
      throw new HttpException('User not found', HttpStatus.NOT_FOUND);
    }
    return { deleted: true };
  }
}
