import SingleTask from "./single-task";
import { TaskItem, TaskStatus } from "./task-types";

export default function SingleBoard({
  boardName,
  tasks,
  onEditTask,
  onDeleteTask,
}: {
  boardName: TaskStatus;
  tasks: TaskItem[];
  onEditTask: (taskId: string) => void;
  onDeleteTask: (taskId: string) => void;
}) {
  // sorting the tasks number
  const numberTasks = tasks.length;

  return (
    // parent container
    <div className={`border p-4 rounded-2xl w-full h-full`}>
      {/* board header  */}
      <div className="flex justify-between bg-muted p-4 rounded-lg items-center">
        {/* header name */}
        <span className="font-medium text-md">{boardName}</span>
        {/* container for the number of tasks in the board */}
        <div className="size-6 rounded-full bg-primary text-white flex items-center justify-center ">
          <span className=" text-sm mt-0.5">{numberTasks}</span>
        </div>
      </div>
      {/* Task container */}
      <div className="mt-7 flex flex-col gap-3">
        {tasks.length === 0 && (
          <div className="rounded-xl border border-dashed p-4 text-center text-sm text-muted-foreground">
            No tasks yet
          </div>
        )}
        {tasks.map((task) => (
          <SingleTask
            key={task.id}
            task={task}
            onEdit={() => onEditTask(task.id)}
            onDelete={() => onDeleteTask(task.id)}
          />
        ))}
      </div>
    </div>
  );
}
