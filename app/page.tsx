import Navbar from "./components/nav-bar/nav-bar";
import ProjectsArea from "@/app/components/projects-area/projects-area";

export default function Home() {
  return (
    <div className="bg-background min-h-screen border w-full">
      <Navbar />
      <div className="px-6 mt-8 poppins">
        <div className="grid grid-cols-[2fr_1fr] gap-6 ml-8">
          <ProjectsArea />
          {/* Right side content will go here */}
          <div></div>
        </div>
      </div>
    </div>
  );
}
