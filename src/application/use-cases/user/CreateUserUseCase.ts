import { User } from "../../../domain/entities/user";
import {
  CreateUserInput,
  IUserRepository,
} from "../../../domain/repositories/IUserRepository";

export class CreateUserUseCase {
  constructor(private readonly userRepository: IUserRepository) {}

  async execute(input: CreateUserInput): Promise<User> {
    return this.userRepository.create(input);
  }
}
