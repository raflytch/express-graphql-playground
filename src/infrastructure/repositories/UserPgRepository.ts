import pool from "../../db";
import { User } from "../../domain/entities/user";
import {
  CreateUserInput,
  IUserRepository,
} from "../../domain/repositories/IUserRepository";

export class UserPgRepository implements IUserRepository {
  async findAll(): Promise<User[]> {
    const result = await pool.query<User>(
      "SELECT * FROM users ORDER BY created_at DESC",
    );
    return result.rows;
  }

  async findById(id: number): Promise<User | null> {
    const result = await pool.query<User>("SELECT * FROM users WHERE id = $1", [
      id,
    ]);
    return result.rows[0] ?? null;
  }

  async create(input: CreateUserInput): Promise<User> {
    const { name, email, age } = input;
    const result = await pool.query<User>(
      "INSERT INTO users (name, email, age) VALUES ($1, $2, $3) RETURNING *",
      [name, email, age ?? null],
    );
    return result.rows[0];
  }
}
