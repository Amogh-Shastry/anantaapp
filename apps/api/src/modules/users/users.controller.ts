import { Body, Controller, Delete, Get, Patch, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';
import type { JwtPayload } from '../auth/jwt.strategy';
import { UsersService } from './users.service';

@Controller('users')
@UseGuards(JwtAuthGuard)
export class UsersController {
  constructor(private readonly users: UsersService) {}

  @Get('me')
  me(@CurrentUser() user: JwtPayload) {
    return this.users.me(user.sub);
  }

  @Post('me/onboarding')
  completeOnboarding(@CurrentUser() user: JwtPayload, @Body() body: unknown) {
    return this.users.completeOnboarding(user.sub, body);
  }

  @Patch('me/preferences')
  updatePreferences(@CurrentUser() user: JwtPayload, @Body() body: unknown) {
    return this.users.updatePreferences(user.sub, body);
  }

  @Get('me/stats')
  stats(@CurrentUser() user: JwtPayload) {
    return this.users.stats(user.sub);
  }

  @Get('me/export')
  exportData(@CurrentUser() user: JwtPayload) {
    return this.users.exportData(user.sub);
  }

  @Delete('me')
  deleteAccount(@CurrentUser() user: JwtPayload) {
    return this.users.deleteAccount(user.sub);
  }
}
