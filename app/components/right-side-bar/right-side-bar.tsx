import { Card } from "@/components/ui/card";
import CircularProgress from "./circular-progress";
import Taskstats from "./tasks-stats";
import ProjectSelectionDropdown, {
  Project,
} from "../drop-downs/project-selection/project-selection";
import { TaskItem } from "@/app/components/projects-area/project-area-tasks-board/task-types";

export default function RightSideBar({
  tasks,
  projects,
}: {
  tasks: TaskItem[];
  projects: Project[];
}) {
  const completedTasks = tasks.filter(
    (task) => task.status === "Completed",
  ).length;
  const percentage =
    tasks.length === 0 ? 0 : Math.round((completedTasks / tasks.length) * 100);

  return (
    <Card className="shadow-none p-6 rounded-3xl max-h-182">
      <div className="flex flex-col gap-0">
        <ProjectSelectionDropdown projects={projects} />
        <CircularProgress percentage={percentage} />
      </div>
      <Taskstats tasks={tasks} />
    </Card>
  );
}
