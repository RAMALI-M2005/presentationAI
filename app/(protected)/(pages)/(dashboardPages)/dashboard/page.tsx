import { getAllProjects } from "@/actions/project";
import NotFound from "@/components/global/NotFound";
import Projects from "@/components/global/projects";




export default async function DashbaordPage ()  {

  const allProjects = await getAllProjects();

  return (
    <div className="w-full flex flex-col gap-6 relative">
      <div className="flex flex-col-reverse items-start w-full gap-6 sm:flex-row sm:justify-between sm:items-center">
        <div className="flex flex-col items-start">
          <h1 className="text-2xl font-semibold text-primary backdrop-blur-lg">
            Projects
          </h1>
          <p className="text-base font-normal text-acceent-foreground">
            All of your work in one place
          </p>
        </div>
      </div>

      {/* projects */}
          {
            allProjects?.projects && allProjects.projects.length > 0 ? (
              
              <Projects projects={allProjects.projects}/>

            ) : (
              <NotFound/>
            )
          }

    </div>
  );
};
