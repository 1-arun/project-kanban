import { TaskItem } from "@/app/components/projects-area/project-area-tasks-board/task-types";

// define  the type of each card
type TaskCard = {
  label: string;
  value: number;
};

export default function TasksStats({ tasks }: { tasks: TaskItem[] }) {
  const totalTasks = tasks.length;
  const inProgressTasks = tasks.filter(
    (task) => task.status === "In Progress",
  ).length;
  const waitingTasks = tasks.filter(
    (task) => task.status === "Yet To Start",
  ).length;
  const doneTasks = tasks.filter((task) => task.status === "Completed").length;

  // Statistic card array
  const statisticCards: TaskCard[] = [
    { label: "total", value: totalTasks },
    { label: "In Progress", value: inProgressTasks },
    { label: "waiting", value: waitingTasks },
    { label: "Done", value: doneTasks },
  ];

  return (
    <div className="flex flex-col gap-2">
      {/* tasks tabel */}
      <span className="font-bold text-xl text-foreground">Task</span>
      {/* mapping the array */}
      <div className="grid grid-cols-2 gap-3 mt-3">
        {statisticCards.map((statcard, index) => (
          <SingleCard key={index} statcard={statcard} />
        ))}
      </div>
    </div>
  );
}

// component for each card
function SingleCard({ statcard }: { statcard: TaskCard }) {
  return (
    <div className="rounded-xl bg-muted/70 p-3 border border-border/60">
      {/* label of each stat card */}
      <span className="text-[12px] text-muted-foreground">
        {statcard.label.toLocaleUpperCase()}
      </span>
      {/* verticle line and the nubmer value  */}
      <div className="flex gap-2 mt-1 items-center">
        <span className="h-5 w-1 rounded-full bg-primary" />
        <span className="font-bold text-lg text-foreground">
          {statcard.value}
        </span>
      </div>
    </div>
  );
}
