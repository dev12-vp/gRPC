import { Get, Inject, Injectable, Logger, OnModuleInit } from '@nestjs/common';
import type { ClientGrpc } from '@nestjs/microservices';
import { Observable } from 'rxjs';

interface GreeterService {
  SayHello(data: { name: string }): Observable<{ message: string }>
}

@Injectable()
export class AppService implements OnModuleInit {
  private readonly logger = new Logger(AppService.name);
  private greeterService: GreeterService

  constructor(@Inject('GREETER_PACKAGE') private client: ClientGrpc) { }

  onModuleInit() {
    this.greeterService = this.client.getService<GreeterService>('Greeter')
  }

  async sayHello(name: string) {
    this.logger.log(`Calling gRPC service with name: ${name}`);
    const response = await this.greeterService.SayHello({ name }).toPromise();
    this.logger.log(`Received gRPC response: ${JSON.stringify(response)}`);
    return response;
  }
}
