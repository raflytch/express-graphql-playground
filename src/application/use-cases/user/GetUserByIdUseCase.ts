import { User } from "../../../domain/entities/user";
import { IUserRepository } from "../../../domain/repositories/IUserRepository";

export class GetUserByIdUseCase {
  constructor(private readonly userRepository: IUserRepository) {}

  async execute(id: number): Promise<User | null> {
    return this.userRepository.findById(id);
  }
}
