import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandList,
} from "@/components/ui/command";
import { Project } from "./project-selection";
import { SingleProjectCommandItem } from "../project-selection/singleProjectItem";

export default function ProjectCommandItems({
  projects,
  selectedProjectId,
  onSelectProject,
}: {
  projects: Project[];
  selectedProjectId: string;
  onSelectProject: (projectId: string) => void;
}) {
  function handleProjectSelect(project: Project) {
    onSelectProject(project.id);
  }
  return (
    <Command>
      <CommandInput placeholder="Search project..." />
      <CommandList className="my-3">
        <CommandEmpty>No results found.</CommandEmpty>
      </CommandList>
      {/* map through the projects array and call it the single project command item and pass the props */}
      <div className="flex flex-col gap-3 ">
        {projects.map((project, index) => (
          <SingleProjectCommandItem
            // project item
            project={project}
            // key index
            key={index}
            // callback function
            onSelectedItem={handleProjectSelect}
            // the isSelected based on the condition of selected project name is equal of the project name in the array
            isSelected={selectedProjectId === project.id}
          />
        ))}
      </div>
    </Command>
  );
}
