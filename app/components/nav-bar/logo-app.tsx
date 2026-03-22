import { FaProjectDiagram } from "react-icons/fa";

export default function AppNameAndLogo() {
  return <div className="flex items-center gap-2">
    {/* Logo */}
    <div className="bg-primary size-10 text-lg text-white rounded-xl flex justify-center items-center ">
        <FaProjectDiagram />
    </div>
    {/* Container for Name */}
    <div className="flex  gap-1 items-center text-xl">
        <span className="text-xl font-bold">Pro</span>
        <span className="text-xl">Kanban</span>
    </div>
  </div>;
}
