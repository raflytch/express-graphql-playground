export interface Post {
  id: number;
  title: string;
  content: string | null;
  user_id: number;
  created_at: Date;
}
