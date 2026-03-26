import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { IoIosArrowDropdown } from "react-icons/io";
import { RiArrowDownDoubleFill } from "react-icons/ri";
import { MdKeyboardDoubleArrowRight } from "react-icons/md";
import { MdOutlineKeyboardDoubleArrowUp } from "react-icons/md";
import { IconType } from "react-icons";
import { useMemo } from "react";
import { IoCheckmark } from "react-icons/io5";
import { TaskPriority } from "@/app/components/projects-area/project-area-tasks-board/task-types";

type PriorityItem = {
  name: string;
  icon: IconType;
  textColor: string;
  backgroundColor: string;
};

const priorityListArray: PriorityItem[] = [
  {
    name: "Low",
    icon: RiArrowDownDoubleFill,
    textColor: "text-green-700",
    backgroundColor: "bg-green-500/10",
  },
  {
    name: "Medium",
    icon: MdKeyboardDoubleArrowRight,
    textColor: "text-yellow-700",
    backgroundColor: "bg-yellow-500/10",
  },
  {
    name: "High",
    icon: MdOutlineKeyboardDoubleArrowUp,
    textColor: "text-red-700",
    backgroundColor: "bg-red-500/10",
  },
];
export default function PriorityList({
  value,
  onChange,
}: {
  value?: TaskPriority;
  onChange?: (value: TaskPriority) => void;
}) {
  const selectedPriority = useMemo(
    () =>
      priorityListArray.find((priorityItem) => priorityItem.name === value) ??
      priorityListArray[0],
    [value],
  );

  // funcion to render the selected priority
  function renderSelectedPriority() {
    return (
      <div className="flex items-center gap-2 ">
        <div
          className={`size-6 rounded-md flex items-center justify-center text-lg ${selectedPriority.backgroundColor} ${selectedPriority.textColor}`}
        >
          <selectedPriority.icon />
        </div>
        <span className={` ${selectedPriority.textColor}`}>
          {selectedPriority.name}
        </span>
      </div>
    );
  }

  // function to render each drop down item
  function renderDropDownMenuItem(priorityItem: PriorityItem) {
    return (
      <div className="flex items-center gap-2">
        <div
          className={`size-6 rounded-md flex items-center justify-center text-lg ${priorityItem.backgroundColor} ${priorityItem.textColor}`}
        >
          <priorityItem.icon />
        </div>
        <span className={` ${priorityItem.textColor}`}>
          {priorityItem.name}
        </span>
      </div>
    );
  }

  // function to render checked icon
  function isDropDownItemChecked(priorityItem: PriorityItem) {
    if (priorityItem.name === selectedPriority.name) {
      return (
        <>{priorityItem.name === selectedPriority.name && <IoCheckmark />}</>
      );
    }
  }

  return (
    <div className="">
      {/* label */}
      <label className="opacity-75 text-sm font-medium">Priority</label>
      <div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              id="priority-dropdow"
              variant="outline"
              className="w-full h-11 flex justify-between"
            >
              {renderSelectedPriority()}
              <IoIosArrowDropdown className="text-gray-600" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="start"
            className="w-full min-w-[--radix-dropdown-menu-trigger-width] poppins"
          >
            {priorityListArray.map((priorityItem, index) => (
              <DropdownMenuItem
                key={index}
                onClick={() => onChange?.(priorityItem.name as TaskPriority)}
                className="flex items-center justify-between"
              >
                {/* call the function to render each item */}
                {renderDropDownMenuItem(priorityItem)}
                {/* render the checkbox */}
                {isDropDownItemChecked(priorityItem)}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
