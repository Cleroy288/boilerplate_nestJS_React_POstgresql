import { Module } from '@nestjs/common';
import { UsersModule } from './users';
import { AuthModule } from './auth';
import { SessionModule } from './session';

@Module({
  imports: [SessionModule, UsersModule, AuthModule],
})
export class AppModule {}
