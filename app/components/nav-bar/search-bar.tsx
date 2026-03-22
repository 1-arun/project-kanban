"use client";

import { Input } from "@/components/ui/input";
import { IoSearch } from "react-icons/io5";

export default function SearchBar() {
  return (
    <div className="relative ">
      <IoSearch className="absolute text-2xl left-3 top-2 text-gray-400" />
      <Input
        placeholder="Search..."
        className="bg-background rounded-3xl h-10 pl-11 shadow-none"
      />
    </div>
  );
}
