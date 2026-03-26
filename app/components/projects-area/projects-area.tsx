"use client";

import { Card } from "../../../components/ui/card";
import ProjectsAreaHeader from "@/app/components/projects-area/project-area-header/projects-area-header";
import ProjectsAreaBoards from "@/app/components/projects-area/project-area-tasks-board/projects-area-boards";
import { TaskItem } from "@/app/components/projects-area/project-area-tasks-board/task-types";

export default function ProjectsArea({
  tasks,
  onAddTask,
  onEditTask,
  onDeleteTask,
}: {
  tasks: TaskItem[];
  onAddTask: () => void;
  onEditTask: (taskId: string) => void;
  onDeleteTask: (taskId: string) => void;
}) {
  return (
    <Card className="p-7 shadow-none rounded-3xl px-7 flex  flex-col gap-8">
      <ProjectsAreaHeader onAddTask={onAddTask} />
      <ProjectsAreaBoards
        tasks={tasks}
        onEditTask={onEditTask}
        onDeleteTask={onDeleteTask}
      />
    </Card>
  );
}
