import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { AstrologyModule } from '../astrology/astrology.module';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';

@Module({
  imports: [AuthModule, AstrologyModule],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}
