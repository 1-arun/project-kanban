import SingleTask from "./single-task";

export type Board = {
  name: string;
  createdAt: Date;
  tasks: string[];
};

export default function SingleBoard({ board }: { board: Board }) {
  // destructure the board prop
  const { name: boardName, tasks } = board;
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
        {[1, 2].map((index) => (
          <SingleTask key={index} />
        ))}
      </div>
    </div>
  );
}
