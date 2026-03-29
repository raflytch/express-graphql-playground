import { Post } from "../../../domain/entities/post";
import { IPostRepository } from "../../../domain/repositories/IPostRepository";

export class GetPostsByUserIdUseCase {
  constructor(private readonly postRepository: IPostRepository) {}

  async execute(userId: number): Promise<Post[]> {
    return this.postRepository.findByUserId(userId);
  }
}
