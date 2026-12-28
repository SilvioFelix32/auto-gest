import { Injectable, OnModuleInit } from '@nestjs/common';
import argon2 from 'argon2';
import { PasswordHasherPort } from '../application/ports/password-hasher.port.js';

@Injectable()
export class Argon2PasswordHasher
  extends PasswordHasherPort
  implements OnModuleInit
{
  private dummyHash = '';

  async onModuleInit(): Promise<void> {
    this.dummyHash = await argon2.hash('timing-safe-dummy-password');
  }

  hash(password: string): Promise<string> {
    return argon2.hash(password);
  }

  verify(password: string, hash: string): Promise<boolean> {
    return argon2.verify(hash, password);
  }

  async verifyDummy(password: string): Promise<boolean> {
    try {
      return await argon2.verify(this.dummyHash, password);
    } catch {
      return false;
    }
  }
}