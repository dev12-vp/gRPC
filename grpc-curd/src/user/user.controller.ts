import { Controller, Logger } from '@nestjs/common';
import { UserService } from './user.service';
import { GrpcMethod, Payload } from '@nestjs/microservices'

@Controller('user')
export class UserController {
    private readonly logger = new Logger(UserController.name)

    constructor(private readonly userService: UserService) { }

    @GrpcMethod('UserService', 'CreateUser')
    async createUser(data: any) {
        this.logger.log(`gRPC CreateUser called with: ${JSON.stringify(data)}`);
        return this.userService.createUser(data)
    }

    @GrpcMethod('UserService', 'GetUser')
    async getUser(data: any) {
        return this.userService.getUser(data.id)
    }

    @GrpcMethod('UserService', 'UpdateUser')
    async updateUser(data: any) {
        return this.userService.updateUser(data.id, data.name, data.email, data.workEmail, data.password)
    }

    @GrpcMethod('UserService', 'DeleteUser')
    async deleteUser(data: any) {
        return this.userService.deleteUser(data.id)
    }
}
