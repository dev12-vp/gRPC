import { Injectable } from '@nestjs/common';
import { HelloReply, HelloRequest } from './interfaces/hello.interface';

@Injectable()
export class AppService {
  sayHello(data: HelloRequest): HelloReply {
    console.log(`Hello ,${data.name}`)
    return { message: `Hello, ${data.name}` };
  }
}
