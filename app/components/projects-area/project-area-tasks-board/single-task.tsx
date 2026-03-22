import { Card, CardContent, CardHeader } from "../../../../components/ui/card";

import { MdKeyboardDoubleArrowDown } from "react-icons/md";
import TasksDropDown from "@/app/components/drop-downs/tasks-drop-down";

export default function SingleTask() {
  return (
    <Card className="shadow-none ">
      {/* single task header */}
      <CardHeader className="p-4">
        <div className="flex items-center justify-between">
          {/* Pritority Container  */}
          <div className="p-1 py-1 bg-green-500/15 rounded-3xl px-2 pr-4 font-medium  text-green-900 flex items-center gap-1">
            {/* Priority icon */}
            <MdKeyboardDoubleArrowDown className="mb-0.5" />
            {/* priority */}
            <span className="text-[12px]">Low</span>
          </div>
          {/* Task options drop-down */}
          <TasksDropDown />
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-3 mt-1">
        <span className="font-bold text-lg">CopyWriting Content </span>
        <span className=" text-sm text-gray-600">
          Create content for a client today every day{" "}
        </span>
      </CardContent>
    </Card>
  );
}
