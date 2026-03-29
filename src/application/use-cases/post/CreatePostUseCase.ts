import { Post } from "../../../domain/entities/post";
import {
  CreatePostInput,
  IPostRepository,
} from "../../../domain/repositories/IPostRepository";
import { IUserRepository } from "../../../domain/repositories/IUserRepository";

export class CreatePostUseCase {
  constructor(
    private readonly postRepository: IPostRepository,
    private readonly userRepository: IUserRepository,
  ) {}

  async execute(input: CreatePostInput): Promise<Post> {
    const user = await this.userRepository.findById(input.user_id);
    if (!user) throw new Error(`User with id ${input.user_id} not found`);
    return this.postRepository.create(input);
  }
}
