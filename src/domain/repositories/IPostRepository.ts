import { Post } from "../entities/post";

export interface CreatePostInput {
  title: string;
  content?: string | null;
  user_id: number;
}

export interface IPostRepository {
  findAll(): Promise<Post[]>;
  findByUserId(userId: number): Promise<Post[]>;
  create(input: CreatePostInput): Promise<Post>;
}
