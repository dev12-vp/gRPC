import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { Repository } from 'typeorm';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UserService {
    private readonly logger = new Logger(UserService.name);

    constructor(@InjectRepository(User) private userRepository: Repository<User>) { }

    async createUser(createUserDto: CreateUserDto) {
        this.logger.log(`Creating user: ${createUserDto}`);
        const userData = this.userRepository.create(createUserDto)
        return await this.userRepository.save(userData)
    }

    async getUser(id: number) {
        const getUserData = await this.userRepository.findOneBy({ id });
        return getUserData
    }

    async updateUser(id: number, name: string, email: string, workEmail: string, password: string) {
        const userUpdate = this.userRepository.update(id, { name, email, workEmail, password })
        return this.userRepository.findOneBy({ id })
    }

    async deleteUser(id: number) {
        this.logger.log(`Deleting user ID: ${id}`);
        const result = await this.userRepository.delete(id);
        return { message : "delete user" };
    }
}
