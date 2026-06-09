import { Module } from '@nestjs/common';
import { GamesService } from './games.service.js';
import { GamesController } from './games.controller.js';
import { PrismaService } from '../../prisma/prisma.service.js';

@Module({
  providers: [GamesService,PrismaService],
  controllers: [GamesController]
})
export class GamesModule {}
