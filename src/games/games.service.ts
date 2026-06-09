import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateGameDto } from './dto/createGameDto.js';
import { updateGameDto } from './dto/updateGameDto.js';
import { PrismaService } from '../../prisma/prisma.service.js';

@Injectable()
export class GamesService {

    constructor(private readonly prisma: PrismaService) { }

    // get games
    async getGames() {
        return await this.prisma.game.findMany();
    }

    async getGameById(id: number) {
        const selectedGame = await this.prisma.game.findUnique({ where: { id } });
        if (!selectedGame) {
            // return new Games(0, "Game not found", "N/A", 0, new Date());
            throw new NotFoundException(`Game with ID ${id} not found`);
        }
        return selectedGame;
    }

    async addGame(game: CreateGameDto) {

        const data = {
            title: game.title,
            genre: game.genre,
            price: game.price,
            platform: game.platform,
            releaseDate: game.releaseDate
        }
        const createdGame = await this.prisma.game.create({data:data});
        return createdGame;
    }

    async updateGame(id: number, game: updateGameDto) {

        const gameData = await this.prisma.game.findUnique({where:{id}})

        const data = {
            title: game.title,
            genre: game.genre,
            price: game.price,
            platform: game.platform,
            releaseDate: game.releaseDate
        };

        return await this.prisma.game.update({ where: { id }, data })
    }

    async deleteGame(id: number) {

        const result = await this.prisma.game.delete({ where: { id } });
        if (result) {
            return {
                deleted: true,
                data: result,
            }
        }
        return { deleted: false, message: "Game not found" };
    }
}
