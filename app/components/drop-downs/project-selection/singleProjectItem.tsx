import { CommandItem } from "@/components/ui/command";
import { Project } from "./project-selection";
import { IoMdCheckmark } from "react-icons/io";

export function SingleProjectCommandItem({
  project,
  onSelectedItem,
  isSelected,
}: {
  project: Project;
  onSelectedItem: (project: Project) => void;
  isSelected: boolean;
}) {
  // Destructure the project Object
  const { name: projectName, tasks, icon: ProjectIcon } = project;
  return (
    <CommandItem
      value={projectName}
      // when the user selected the project
      onSelect={() => {
        onSelectedItem(project);
      }}
      className="cursor-pointer hover:bg-gray-100 rounded-lg p-2"
    >
      <div className="flex items-center justify-between w-full">
        {/* container for project icon and name  */}
        <div className="flex items-center gap-3">
          {/* Project icon */}
          <div className="size-8 bg-primary flex items-center justify-center rounded-md text-white">
            <ProjectIcon />
          </div>
          {/* Project name and tasks number */}
          <div className="flex flex-col">
            <span className="text-sm font-medium">{projectName}</span>
            <span className="text-[12px] text-gray-500">
              {tasks.length} Tasks
            </span>
          </div>
        </div>
        {/* checkmark for selected project */}
        {isSelected && (
          <div className="text-primary">
            <IoMdCheckmark size={12} />
          </div>
        )}
      </div>
    </CommandItem>
  );
}
