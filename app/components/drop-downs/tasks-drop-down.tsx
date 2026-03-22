"use client";
import { FaRegEdit } from "react-icons/fa";
import { MdOfflineBolt } from "react-icons/md";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MoreHorizontal } from "lucide-react";
import { JSX } from "react";

type MenuItem = {
  icon: JSX.Element;
  label: string;
  className?: string;
  separator?: undefined;
};


export default function TasksDropDown() {
    const menuItems: MenuItem[] = [ 
        {icon: <FaRegEdit />, label: "Edit Task" }, 
        {icon: <MdOfflineBolt className="text-lg" />, label: "Delete Task",  className: "text-red-600" }, 
    ]
    return (
        <div>
            <DropdownMenu>
                {/* Trigger drop down which is the more icon */}
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0 " >
                    <MoreHorizontal  className="h-4 w-4"/>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className=" poppins"   >
                    {menuItems.map((item, index) => 
                        item.separator ? (
                            <DropdownMenuSeparator key={index} className="my-1" />
                        ) : (
                             
                        <DropdownMenuItem key={index} className={`${item.className} flex items-center gap-1 p-[10x]`}>
                            {item.icon}
                            <span>{item.label}</span>
                        </DropdownMenuItem>
                    ))}
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    )
}