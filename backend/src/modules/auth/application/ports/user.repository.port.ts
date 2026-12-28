export type UserRecord = {
  id: string;
  email: string | null;
  phone: string | null;
  passwordHash: string;
};

export type CreateUserInput = {
  email: string | null;
  phone: string | null;
  passwordHash: string;
};

export type PublicUser = {
  id: string;
  email: string | null;
  phone: string | null;
};

export function toPublicUser(user: UserRecord): PublicUser {
  return {
    id: user.id,
    email: user.email,
    phone: user.phone,
  };
}

export abstract class UserRepositoryPort {
  abstract create(input: CreateUserInput): Promise<UserRecord>;
  abstract findById(id: string): Promise<UserRecord | null>;
  abstract findByEmail(email: string): Promise<UserRecord | null>;
  abstract findByPhone(phone: string): Promise<UserRecord | null>;
}