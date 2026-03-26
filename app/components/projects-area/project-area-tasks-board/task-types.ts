export type TaskPriority = "Low" | "Medium" | "High";
export type TaskStatus = "Yet To Start" | "In Progress" | "Completed";

export type TaskItem = {
  id: string;
  title: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
};
