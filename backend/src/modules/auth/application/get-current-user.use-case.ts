import { Injectable, UnauthorizedException } from '@nestjs/common';
import {
  toPublicUser,
  UserRepositoryPort,
} from './ports/user.repository.port.js';

@Injectable()
export class GetCurrentUserUseCase {
  constructor(private readonly users: UserRepositoryPort) {}

  async execute(userId: string) {
    const user = await this.users.findById(userId);
    if (!user) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    return toPublicUser(user);
  }
}