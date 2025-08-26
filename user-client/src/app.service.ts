import { Inject, Injectable, Logger, OnModuleInit } from '@nestjs/common';
import type { ClientGrpc } from '@nestjs/microservices';
import { Observable } from 'rxjs';

interface UserService {
  CreateUser(data: { name: string; email: string; workEmail: string; password: string }): Observable<any>;
  GetUser(data: { id: number }): Observable<any>;
}

@Injectable()
export class AppService implements OnModuleInit {
  private userService: UserService;
  private readonly logger = new Logger(AppService.name);

  constructor(@Inject('USER_PACKAGE') private client: ClientGrpc) { }

  onModuleInit() {
    this.userService = this.client.getService<UserService>('UserService');
  }

  createUser(name: string, email: string, workEmail: string, password: string) {
    this.logger.log(`Sending gRPC request to CreateUser`);
    return this.userService.CreateUser({ name, email, workEmail, password }).toPromise();
  }

  getUser(id: number) {
    this.logger.log(`Sending gRPC request to GetUser`);
    return this.userService.GetUser({ id }).toPromise();
  }
}
