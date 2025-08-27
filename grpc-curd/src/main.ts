import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { join } from 'path';
import { addReflectionToGrpcConfig } from 'nestjs-grpc-reflection'; 

async function bootstrap() {
  const grpcOptions: MicroserviceOptions = {
    transport: Transport.GRPC,
    options: {
      package: 'user',
      protoPath: join(__dirname, '../src/proto/user.proto'),
      url: 'localhost:50051',
    },
  };

  addReflectionToGrpcConfig(grpcOptions);

  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    grpcOptions,
  );
  await app.listen();
  console.log(`gRPC server running on localhost:50051 with reflection`);
}
bootstrap();
