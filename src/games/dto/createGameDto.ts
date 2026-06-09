import { Platform } from "../../../generated/prisma/client.js";


export class CreateGameDto {
    title: string;
    genre: string;
    price: number;
    platform: Platform;
    releaseDate: Date;

    constructor(title: string, genre: string, price: number, platform: Platform, releaseDate: Date) {
        this.title = title;
        this.genre = genre;
        this.price = price;
        this.platform = platform;
        this.releaseDate = releaseDate;
    }

}