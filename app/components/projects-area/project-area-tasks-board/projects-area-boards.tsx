
import SingleBoard , { Board } from "./single-board";   

export default function ProjectsAreaTasksBoards() {

    // 
    const boards: Board[] = [  
        {name: "Yet To Start", createdAt:  new Date(),  tasks: []},
        {name: "In Progress", createdAt:  new Date(),  tasks: []},
        {name: "Completed", createdAt:  new Date(),  tasks: []},
     ]
    return (
        <div className="h-full rounded-2xl flex items-center mt-4 gap-3">

            {boards.map((board) => (
                <SingleBoard key={board.name} board={board} />
            ))}
        </div>
    )
}