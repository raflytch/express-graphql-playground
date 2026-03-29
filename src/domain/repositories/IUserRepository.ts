import { User } from "../entities/user";

export interface CreateUserInput {
  name: string;
  email: string;
  age?: number | null;
}

export interface IUserRepository {
  findAll(): Promise<User[]>;
  findById(id: number): Promise<User | null>;
  create(input: CreateUserInput): Promise<User>;
}
