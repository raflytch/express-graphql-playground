import { GetUsersUseCase } from "../../application/use-cases/user/GetUsersUseCase";
import { GetUserByIdUseCase } from "../../application/use-cases/user/GetUserByIdUseCase";
import { CreateUserUseCase } from "../../application/use-cases/user/CreateUserUseCase";
import { GetPostsUseCase } from "../../application/use-cases/post/GetPostsUseCase";
import { GetPostsByUserIdUseCase } from "../../application/use-cases/post/GetPostsByUserIdUseCase";
import { CreatePostUseCase } from "../../application/use-cases/post/CreatePostUseCase";
import { UserPgRepository } from "../../infrastructure/repositories/UserPgRepository";
import { PostPgRepository } from "../../infrastructure/repositories/PostPgRepository";

export interface AppContext extends Record<PropertyKey, unknown> {
  getUsers: GetUsersUseCase;
  getUserById: GetUserByIdUseCase;
  createUser: CreateUserUseCase;
  getPosts: GetPostsUseCase;
  getPostsByUserId: GetPostsByUserIdUseCase;
  createPost: CreatePostUseCase;
}

export function createContext(): AppContext {
  const userRepository = new UserPgRepository();
  const postRepository = new PostPgRepository();

  return {
    getUsers: new GetUsersUseCase(userRepository),
    getUserById: new GetUserByIdUseCase(userRepository),
    createUser: new CreateUserUseCase(userRepository),
    getPosts: new GetPostsUseCase(postRepository),
    getPostsByUserId: new GetPostsByUserIdUseCase(postRepository),
    createPost: new CreatePostUseCase(postRepository, userRepository),
  };
}
