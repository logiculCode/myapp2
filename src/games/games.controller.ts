import { Body, Controller, Delete, Get, Param, Post, Put, Render } from '@nestjs/common';
import { GamesService } from './games.service.js';
import { CreateGameDto } from './dto/createGameDto.js';
import { updateGameDto } from './dto/updateGameDto.js';

@Controller('games')
export class GamesController {

    constructor(private readonly gameService: GamesService){}

    

    @Get("/")
    getGames() {
        return this.gameService.getGames();
    }

    @Get('/:id')
    getGameById(@Param('id') id: string){
        return this.gameService.getGameById(Number(id));
    }

    @Post('add')
    addGame(@Body() game: CreateGameDto) {
        return this.gameService.addGame( game);
    }

    @Put('update/:id')
    updateGame(@Param('id') id: number, @Body() game: updateGameDto) {
        return this.gameService.updateGame(Number(id), game);
    }

    @Delete('delete/:id')
    deleteGame(@Param('id') id: number) {
        return this.gameService.deleteGame(Number(id));
    }
}
