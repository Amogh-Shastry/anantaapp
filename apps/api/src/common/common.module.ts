import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';
import { EnvService } from './env.service';

/** Shared infrastructure providers, available app-wide. */
@Global()
@Module({
  providers: [PrismaService, EnvService],
  exports: [PrismaService, EnvService],
})
export class CommonModule {}
