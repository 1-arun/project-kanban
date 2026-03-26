"use client";

import { useMemo, useState } from "react";
import Navbar from "./components/nav-bar/nav-bar";
import ProjectsArea from "@/app/components/projects-area/projects-area";
import RightSideBar from "@/app/components/right-side-bar/right-side-bar";
import TaskDialog from "@/app/components/window-dialogs/task-dialog";
import {
  defaultProjects,
  Project,
} from "@/app/components/drop-downs/project-selection/project-selection";
import {
  TaskItem,
  TaskPriority,
  TaskStatus,
} from "@/app/components/projects-area/project-area-tasks-board/task-types";
import { FaFlagCheckered } from "react-icons/fa";

type TaskFormValues = {
  title: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
};

const initialTasks: TaskItem[] = [
  {
    id: "task-1",
    title: "Copywriting Content",
    description: "Create content for the client campaign.",
    priority: "Low",
    status: "Yet To Start",
  },
  {
    id: "task-2",
    title: "Design Landing Page",
    description: "Finalize hero section and CTA blocks.",
    priority: "Medium",
    status: "In Progress",
  },
  {
    id: "task-3",
    title: "Send Weekly Report",
    description: "Share project update with stakeholders.",
    priority: "High",
    status: "Completed",
  },
];

export default function Home() {
  const [tasks, setTasks] = useState<TaskItem[]>(initialTasks);
  const [projects, setProjects] = useState<Project[]>(defaultProjects);
  const [isTaskDialogOpen, setIsTaskDialogOpen] = useState(false);
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);

  const editingTask = useMemo(
    () => tasks.find((task) => task.id === editingTaskId) ?? null,
    [editingTaskId, tasks],
  );

  function handleOpenAddTaskDialog() {
    setEditingTaskId(null);
    setIsTaskDialogOpen(true);
  }

  function handleOpenEditTaskDialog(taskId: string) {
    setEditingTaskId(taskId);
    setIsTaskDialogOpen(true);
  }

  function handleDeleteTask(taskId: string) {
    setTasks((previousTasks) =>
      previousTasks.filter((task) => task.id !== taskId),
    );
  }

  function handleSubmitTask(formValues: TaskFormValues) {
    if (editingTaskId) {
      setTasks((previousTasks) =>
        previousTasks.map((task) =>
          task.id === editingTaskId
            ? {
                ...task,
                ...formValues,
              }
            : task,
        ),
      );
    } else {
      setTasks((previousTasks) => [
        ...previousTasks,
        {
          id: crypto.randomUUID(),
          ...formValues,
        },
      ]);
    }

    setIsTaskDialogOpen(false);
    setEditingTaskId(null);
  }

  function handleCreateProject(
    projectName: string,
    projectDescription: string,
  ) {
    void projectDescription;

    const duplicateExists = projects.some(
      (project) => project.name.toLowerCase() === projectName.toLowerCase(),
    );

    if (duplicateExists) {
      return;
    }

    setProjects((previousProjects) => [
      ...previousProjects,
      {
        id: crypto.randomUUID(),
        name: projectName,
        icon: FaFlagCheckered,
        createdAt: new Date(),
        tasks: [],
      },
    ]);
  }

  return (
    <div className="bg-background min-h-screen border w-full">
      <Navbar onCreateProject={handleCreateProject} />
      <div className="px-6 mt-8 poppins">
        <div className="grid grid-cols-[3fr_1fr] gap-6 ml-8">
          <ProjectsArea
            tasks={tasks}
            onAddTask={handleOpenAddTaskDialog}
            onEditTask={handleOpenEditTaskDialog}
            onDeleteTask={handleDeleteTask}
          />
          <RightSideBar tasks={tasks} projects={projects} />
        </div>
      </div>
      <TaskDialog
        key={`${editingTaskId ?? "new"}-${isTaskDialogOpen ? "open" : "closed"}`}
        open={isTaskDialogOpen}
        onOpenChange={(open) => {
          setIsTaskDialogOpen(open);
          if (!open) {
            setEditingTaskId(null);
          }
        }}
        onSubmit={handleSubmitTask}
        initialTask={editingTask}
      />
    </div>
  );
}
