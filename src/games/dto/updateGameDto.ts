import { Platform } from "../../../generated/prisma/client.js";

export class updateGameDto {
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