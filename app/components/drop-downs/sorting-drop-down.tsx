"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { IoMdArrowDown } from "react-icons/io";
import { IoMdArrowUp } from "react-icons/io";

const options = ["A-Z", "Z-A"];

export default function SortingDropDowns() {
  // selection option state
  const [selectedOption, setSelectedOption] = React.useState("A-Z");
  return (
    <DropdownMenu>
      {/* Trigger button */}

      <DropdownMenuTrigger asChild>
        <Button variant="ghost">
          <span className="font-medium text-sm">{selectedOption}</span>
          {/* optinal renderign of the icon based on the selected option  state */}
          {selectedOption === "A-Z" ? (
            <IoMdArrowDown className="text-sm" />
          ) : (
            <IoMdArrowUp className="text-sm" />
          )}
        </Button>
      </DropdownMenuTrigger>
      {/* Drop down content with options     */}
      <DropdownMenuContent className="w-20 poppins">
        {options.map((option, index) => (
          <DropdownMenuCheckboxItem
            key={index}
            className="h-9"
            // if check will be based on the condition of the selected option state is equal to the current option in the map function  
            checked={selectedOption === option}
            onCheckedChange={() => setSelectedOption(option)}
          >
            {option}
          </DropdownMenuCheckboxItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
