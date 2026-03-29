import { Post } from "../../../domain/entities/post";
import { IPostRepository } from "../../../domain/repositories/IPostRepository";

export class GetPostsUseCase {
  constructor(private readonly postRepository: IPostRepository) {}

  async execute(): Promise<Post[]> {
    return this.postRepository.findAll();
  }
}
