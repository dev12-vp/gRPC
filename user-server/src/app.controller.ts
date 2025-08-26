import { Controller, Logger } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { AppService } from './app.service';
import type { CreateUserRequest, GetUserRequest, UserResponse } from './interfaces/user.interface';

@Controller()
export class AppController {
  private readonly logger = new Logger(AppController.name);

  constructor(private readonly appService: AppService) {}

  @GrpcMethod('UserService', 'CreateUser')
  async createUser(data: CreateUserRequest): Promise<UserResponse> {
    this.logger.log(`gRPC CreateUser called with: ${JSON.stringify(data)}`);
    return this.appService.createUser(data);
  }

  @GrpcMethod('UserService', 'GetUser')
  async getUser(data: GetUserRequest): Promise<UserResponse> {
    this.logger.log(`gRPC GetUser called with: ${JSON.stringify(data)}`);
    return this.appService.getUser(data);
  }
}
