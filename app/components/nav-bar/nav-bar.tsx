"use client";

import { Separator } from "@/components/ui/separator";

import SearchBar from "./search-bar";
import { ModeToggle } from "@/app/mode-toggle";
import AppNameAndLogo from "./logo-app";
import ProjectDialog from "@/app/components/window-dialogs/project-dialog";

export default function Navbar({
  onCreateProject,
}: {
  onCreateProject: (projectName: string, projectDescription: string) => void;
}) {
  return (
    <div className="poppins p-6 flex justify-between items-center">
      <div className="flex items-center gap-16">
        <AppNameAndLogo />
        <SearchBar />
      </div>
      <div className="flex items-center gap-5">
        <ModeToggle />
        <Separator
          orientation="vertical"
          className="h-7! w-0.5! bg-gray-400 dark:bg-gray-500"
        />
        <ProjectDialog onCreateProject={onCreateProject} />
      </div>
    </div>
  );
}
