import { Controller, Get, Post, Body, Param, Logger } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  private readonly logger = new Logger(AppController.name);

  constructor(private readonly appService: AppService) { }

  @Post('create-user')
  async createUser(@Body() body: { name: string; email: string, workEmail: string, password: string }) {
    this.logger.log(`HTTP Request → CreateUser`);
    const res = await this.appService.createUser(body.name, body.email, body.workEmail, body.password);
    this.logger.log(`HTTP Response ← ${JSON.stringify(res)}`);
    return res;
  }

  @Get('get-user/:id')
  async getUser(@Param('id') id: number) {
    this.logger.log(`HTTP Request → GetUser`);
    const res = await this.appService.getUser(Number(id));
    this.logger.log(`HTTP Response ← ${JSON.stringify(res)}`);
    return res;
  }
}
