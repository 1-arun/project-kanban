"use client";

import SingleBoard from "./single-board";
import { TaskItem, TaskStatus } from "./task-types";

export default function ProjectsAreaTasksBoards({
  tasks,
  onEditTask,
  onDeleteTask,
}: {
  tasks: TaskItem[];
  onEditTask: (taskId: string) => void;
  onDeleteTask: (taskId: string) => void;
}) {
  const boards: TaskStatus[] = ["Yet To Start", "In Progress", "Completed"];

  return (
    <div className="h-full rounded-2xl flex items-center mt-4 gap-3">
      {boards.map((boardName) => (
        <SingleBoard
          key={boardName}
          boardName={boardName}
          tasks={tasks.filter((task) => task.status === boardName)}
          onEditTask={onEditTask}
          onDeleteTask={onDeleteTask}
        />
      ))}
    </div>
  );
}
