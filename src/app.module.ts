import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { GamesController } from './games/games.controller.js';
import { GamesService } from './games/games.service.js';
import { GamesModule } from './games/games.module.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Module({
  imports: [GamesModule],
  controllers: [AppController, GamesController],
  providers: [AppService, GamesService, PrismaService],
})
export class AppModule {}
