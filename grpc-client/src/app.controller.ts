import { Controller, Get, Query } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) { }

  @Get('hello')
  async getHello(@Query('name') name: string) {
    const response = await this.appService.sayHello(name || 'World')
    return response
  }
}
