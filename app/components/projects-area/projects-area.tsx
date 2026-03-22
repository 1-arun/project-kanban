

import {Card} from "../../../components/ui/card";
import ProjectsAreaHeader from "@/app/components/projects-area/project-area-header/projects-area-header";   
import ProjectsAreaBoards from "@/app/components/projects-area/project-area-tasks-board/projects-area-boards";


export default function ProjectsArea() {   
    return (
        <Card className="p-7 shadow-none rounded-3xl px-7 flex  flex-col gap-8"> 
        <ProjectsAreaHeader />
        <ProjectsAreaBoards />

        </Card>
    )
}