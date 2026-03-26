import React, { useState, useRef, useEffect } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { IoCheckmark } from "react-icons/io5";
import { MdOutlineCategory } from "react-icons/md";
import { AiFillSafetyCertificate } from "react-icons/ai";
import { IoMdSearch } from "react-icons/io";
import { Button } from "@/components/ui/button";

type ProjectItem = {
  name: string;
  icon: React.ElementType; // use React.ElementType for icon
};

const ProjectsArray: ProjectItem[] = [
  {
    name: "Project 1",
    icon: MdOutlineCategory,
  },
  {
    name: "Project 2",
    icon: AiFillSafetyCertificate,
  },
];

export default function ProjectList() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem>(
    ProjectsArray[0],
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const filterBySearchQuery = ProjectsArray.filter((project) =>
    project.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );
  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // render the selected project in the dropdown trigger
  function renderSelectedProject() {
    const Icon = selectedProject.icon;
    return (
      <div className="flex items-center gap-2 ">
        <div className="size-7 rounded-md flex items-center justify-center text-lg text-primary bg-primary/10">
          <Icon />
        </div>
        <span>{selectedProject.name}</span>
      </div>
    );
  }

  // Render each dropdown item
  function renderDropDownItem(projectItem: ProjectItem) {
    const Icon = projectItem.icon;
    return (
      <div
        className="flex items-center justify-between cursor-pointer hover:bg-gray-100 rounded-lg  bg-gray-200"
        onClick={() => {
          setSelectedProject(projectItem);
          setIsOpen(false); // close dropdown after selecting an item
        }}
      >
        <div className="size-7 rounded-md flex items-center justify-center text-[15px] text-primary bg-primary/10">
          <Icon />
        </div>
        <span>{projectItem.name}</span>
        {/* Show checkmark if this item is the selected project */}
        {projectItem.name === selectedProject.name && (
          <IoCheckmark className="ml-auto" />
        )}
      </div>
    );
  }

  return (
    <div className="relative" ref={dropdownRef}>
      {/* label  */}
      <label className="opacity-75 text-sm font-medium">Projects</label>
      {/* Dropdown trigger */}
      <div>
        <Button
          variant={"outline"}
          className="w-full h-11 flex justify-between items-center border"
          onClick={() => setIsOpen(!isOpen)}
        >
          {renderSelectedProject()}
          <IoIosArrowDown className="text-gray-600" />
        </Button>
      </div>

      {/* Dropdown menu */}
      {isOpen && (
        <div className="absolute overflow-hidden z-10 mt-2 w-full bg-white border border-gray-300  rounded-lg shadow-lg">
          {/* Search input */}

          <input
            type="text"
            placeholder="Search projects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-11 p-2 pl-8 text-sm border-b border-gray-300 focus:outline-none overflow-hidden"
            autoFocus // Automatically focus the input when dropdown opens
          />
          <IoMdSearch className="absolute left-2 top-13px text-lg text-gray-500" />

          {/* Dropdown Item  */}
          <div className="max-h-60 overflow-y-auto my-2">
            {filterBySearchQuery.map((projectItem, index) => (
              <div key={index} className="text-sm">
                {renderDropDownItem(projectItem)}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
