export type TaskList = {
  id: string;
  owner_id: string;
  title: string;
  created_at: string;
  updated_at: string;
  open_count?: number;
};

export type TaskItem = {
  id: string;
  list_id: string;
  user_id: string;
  body: string;
  is_done: boolean;
  due_date: string | null;
  position: number;
  created_at: string;
  updated_at: string;
};
