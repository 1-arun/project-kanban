import { Button } from "@/components/ui/button";
import { MdOutlineSortByAlpha } from "react-icons/md";
import SortingDropDowns from "@/app/components/drop-downs/sorting-drop-down";

export default function ProjectsAreaHeader({
  onAddTask,
}: {
  onAddTask: () => void;
}) {
  return (
    <div className="flex justify-between items-center ">
      <div className=" flex gap-3 items-center ">
        <span className="text-2xl font-bold ">Projects</span>
        {/* AllProjectsDialog */}
      </div>
      <div className="flex items-center gap-4">
        {/* Sorting controls */}
        <div className="flex items-center gap-2">
          {/* Sort Label and icon */}
          <div className="flex items-center gap-1">
            <MdOutlineSortByAlpha className="text-lg text-gray-500" />
            <span className="text-gray-500 text-sm">Sort</span>
          </div>
          {/* SortingDropDown */}
          <SortingDropDowns />
        </div>
        {/* Button to add new tasks */}
        <Button className="rounded-3xl px-4" onClick={onAddTask}>
          {" "}
          Add Task{" "}
        </Button>
      </div>
    </div>
  );
}
