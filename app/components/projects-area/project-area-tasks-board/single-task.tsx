import { Card, CardContent, CardHeader } from "../../../../components/ui/card";

import { MdKeyboardDoubleArrowDown } from "react-icons/md";
import {
  MdKeyboardDoubleArrowRight,
  MdOutlineKeyboardDoubleArrowUp,
} from "react-icons/md";
import TasksDropDown from "@/app/components/drop-downs/tasks-drop-down";
import { TaskItem } from "./task-types";

const priorityUiConfig = {
  Low: {
    icon: MdKeyboardDoubleArrowDown,
    pillClassName: "bg-green-500/15 text-green-900",
  },
  Medium: {
    icon: MdKeyboardDoubleArrowRight,
    pillClassName: "bg-yellow-500/15 text-yellow-900",
  },
  High: {
    icon: MdOutlineKeyboardDoubleArrowUp,
    pillClassName: "bg-red-500/15 text-red-900",
  },
} as const;

export default function SingleTask({
  task,
  onEdit,
  onDelete,
}: {
  task: TaskItem;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const PriorityIcon = priorityUiConfig[task.priority].icon;

  return (
    <Card className="shadow-none ">
      {/* single task header */}
      <CardHeader className="p-4">
        <div className="flex items-center justify-between">
          {/* Pritority Container  */}
          <div
            className={`p-1 py-1 rounded-3xl px-2 pr-4 font-medium flex items-center gap-1 ${priorityUiConfig[task.priority].pillClassName}`}
          >
            {/* Priority icon */}
            <PriorityIcon className="mb-0.5" />
            {/* priority */}
            <span className="text-[12px]">{task.priority}</span>
          </div>
          {/* Task options drop-down */}
          <TasksDropDown onEdit={onEdit} onDelete={onDelete} />
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-3 mt-1">
        <span className="font-bold text-lg">{task.title}</span>
        <span className=" text-sm text-gray-600">{task.description}</span>
      </CardContent>
    </Card>
  );
}
