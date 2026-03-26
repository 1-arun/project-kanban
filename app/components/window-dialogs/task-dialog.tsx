"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";

import { BiTask } from "react-icons/bi";
import TaskName from "./sub-components/task-name";
import TaskDescription from "./sub-components/task-description";
import ProjectList from "./sub-components/project-list";
import PriorityList from "./sub-components/priority-list";
import {
  TaskItem,
  TaskPriority,
  TaskStatus,
} from "@/app/components/projects-area/project-area-tasks-board/task-types";

type TaskFormValues = {
  title: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
};

const defaultFormValues: TaskFormValues = {
  title: "",
  description: "",
  priority: "Low",
  status: "Yet To Start",
};

export default function TaskDialog({
  open,
  onOpenChange,
  onSubmit,
  initialTask,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (formValues: TaskFormValues) => void;
  initialTask: TaskItem | null;
}) {
  const [formValues, setFormValues] = useState<TaskFormValues>(() =>
    initialTask
      ? {
          title: initialTask.title,
          description: initialTask.description,
          priority: initialTask.priority,
          status: initialTask.status,
        }
      : defaultFormValues,
  );

  function handleFormSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!formValues.title.trim() || !formValues.description.trim()) {
      return;
    }

    onSubmit({
      ...formValues,
      title: formValues.title.trim(),
      description: formValues.description.trim(),
    });
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {/* Dialog Content */}
      <DialogContent className="poppins max-w-3xl">
        {/* Dialog Header */}
        <DialogHeader className="">
          <div className="size-10 bg-gray-200 rounded-full flex justify-center items-center">
            <BiTask className="text-xl text-gray-700" />
          </div>

          <div className="pt-2">
            <DialogTitle className="text-lg p-0 h-7">
              {initialTask ? "Edit Task" : "New Task"}
            </DialogTitle>
            <DialogDescription className="p-0">
              Fill in the form below to create or modify a task.
            </DialogDescription>
          </div>
          <div className="">
            <Separator className="mt-4 left-0 absolute" />
          </div>
        </DialogHeader>
        <form onSubmit={handleFormSubmit}>
          {/* Content  */}
          <div className="grid grid-cols-2 gap-6 mt-8">
            <div className="flex flex-col gap-3">
              <TaskName
                value={formValues.title}
                onChange={(value) =>
                  setFormValues((previousValues) => ({
                    ...previousValues,
                    title: value,
                  }))
                }
              />
              <TaskDescription
                value={formValues.description}
                onChange={(value) =>
                  setFormValues((previousValues) => ({
                    ...previousValues,
                    description: value,
                  }))
                }
              />
            </div>

            <div className="flex flex-col gap-13.25">
              <ProjectList />
              <PriorityList
                value={formValues.priority}
                onChange={(value) =>
                  setFormValues((previousValues) => ({
                    ...previousValues,
                    priority: value,
                  }))
                }
              />
            </div>
          </div>

          {/* Footer with action buttons */}
          <div className="">
            <Separator className="mb-4 left-0 absolute" />
          </div>

          <div className="flex justify-end gap-1 mt-6">
            <Button
              type="button"
              variant={"secondary"}
              onClick={() => onOpenChange(false)}
            >
              Close
            </Button>
            <Button className="ml-5 px-5" type="submit">
              {initialTask ? "Save Changes" : "Add New Task"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
