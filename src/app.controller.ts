import { Controller, Get, Redirect, Render } from '@nestjs/common';
import { AppService } from './app.service.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) { }

  @Get()
  @Render("index.hbs")
  homePage() {
    return {
      title: "Welcome to the Game Store",
      message: "Find your next favorite game here!"
    }
  }

  @Get('about')
  @Render("about.hbs")
  aboutPage() {
    return {
      title: "About Us",
      message: "We are passionate gamers dedicated to bringing you the best gaming experience."
    }
  }
}
