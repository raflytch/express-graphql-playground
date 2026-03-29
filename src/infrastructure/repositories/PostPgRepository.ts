import pool from "../../db";
import { Post } from "../../domain/entities/post";
import {
  CreatePostInput,
  IPostRepository,
} from "../../domain/repositories/IPostRepository";

export class PostPgRepository implements IPostRepository {
  async findAll(): Promise<Post[]> {
    const result = await pool.query<Post>(
      "SELECT * FROM posts ORDER BY created_at DESC",
    );
    return result.rows;
  }

  async findByUserId(userId: number): Promise<Post[]> {
    const result = await pool.query<Post>(
      "SELECT * FROM posts WHERE user_id = $1 ORDER BY created_at DESC",
      [userId],
    );
    return result.rows;
  }

  async create(input: CreatePostInput): Promise<Post> {
    const { title, content, user_id } = input;
    const result = await pool.query<Post>(
      "INSERT INTO posts (title, content, user_id) VALUES ($1, $2, $3) RETURNING *",
      [title, content ?? null, user_id],
    );
    return result.rows[0];
  }
}
