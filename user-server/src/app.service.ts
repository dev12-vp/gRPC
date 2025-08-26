import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entity/user.entity';
import { CreateUserRequest, GetUserRequest, UserResponse } from './interfaces/user.interface';

@Injectable()
export class AppService {
  private readonly logger = new Logger(AppService.name);

  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) { }

  async createUser(data: CreateUserRequest): Promise<UserResponse> {
    this.logger.log(`DB: Saving user - ${JSON.stringify(data)}`);
    const user = this.userRepo.create(data);
    const saved = await this.userRepo.save(user);
    this.logger.log(`DB: User saved - id=${saved.id}`);
    return saved;
  }

  async getUser(data: GetUserRequest): Promise<UserResponse> {
    this.logger.log(`DB: Fetching user - id=${data.id}`);
    const user = await this.userRepo.findOneBy({ id: data.id });
    if (!user) throw new Error('User not found');
    return user;
  }
}
