export type TaskStatus = "open" | "in_progress" | "done";

export type Task = {
  id: number;
  title: string;
  status: TaskStatus;
  createdAt: string;
};

export type TaskListResponse = {
  items: Task[];
};
