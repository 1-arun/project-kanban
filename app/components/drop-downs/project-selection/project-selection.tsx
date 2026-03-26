"use client";

import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { FaMobileRetro } from "react-icons/fa6";
import { IconType } from "react-icons";
import { FaFlagCheckered } from "react-icons/fa";
import ProjectCommandItems from "../project-selection/project-command-items";
import { useMemo, useState } from "react";

export type Project = {
  id: string;
  name: string;
  icon: IconType;
  createdAt: Date;
  tasks: string[];
};

export const defaultProjects: Project[] = [
  {
    id: "1",
    name: "Project Alpha",
    icon: FaMobileRetro,
    createdAt: new Date(),
    tasks: [],
  },
  {
    id: "2",
    name: "Project Beta",
    icon: FaFlagCheckered,
    createdAt: new Date(),
    tasks: [],
  },
];

export default function ProjectSelectionDropdown({
  projects,
}: {
  projects: Project[];
}) {
  const [selectedProjectId, setSelectedProjectId] = useState(
    projects[0]?.id ?? "",
  );

  const selectedProject = useMemo(
    () =>
      projects.find((project) => project.id === selectedProjectId) ??
      projects[0],
    [projects, selectedProjectId],
  );

  if (!selectedProject) {
    return null;
  }

  return (
    <Popover>
      {/* Trigger button */}
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="flex w-full  justify-between py-9 rounded-xl bg-muted/70 hover:bg-muted"
        >
          {/* show the name of the selected project state  */}
          <div className="flex items-start flex-col text-[16px] gap-1">
            <p className="text-[13px] text-slate-500">PROJECT</p>
            <p className="font-bold">{selectedProject.name}</p>
          </div>
          <div className="size-10 bg-primary rounded-full flex items-center justify-center text-2xl text-white">
            {/* render the icon of the selected project state  */}
            <selectedProject.icon className="text-lg" />
          </div>
        </Button>
      </PopoverTrigger>
      {/* Popover content with project options */}
      <PopoverContent className="p-2 rounded-xl poppins">
        <ProjectCommandItems
          projects={projects}
          selectedProjectId={selectedProject.id}
          onSelectProject={setSelectedProjectId}
        />
      </PopoverContent>
    </Popover>
  );
}
