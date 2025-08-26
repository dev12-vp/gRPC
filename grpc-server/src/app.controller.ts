import { Controller, Get, Logger } from '@nestjs/common';
import { AppService } from './app.service';
import { GrpcMethod } from '@nestjs/microservices';
import type { HelloReply, HelloRequest } from './interfaces/hello.interface';

@Controller()
export class AppController {
  private readonly logger = new Logger(AppController.name);
  constructor(private readonly appService: AppService) { }

  @GrpcMethod('Greeter', 'SayHello')
  sayHello(data: HelloRequest): HelloReply {
    this.logger.log(`Received gRPC request with name: ${data.name}`);
    const response = this.appService.sayHello(data);
    this.logger.log(`Sending gRPC response: ${JSON.stringify(response)}`);
    return response;
  }
}
