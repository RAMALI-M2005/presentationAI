'use client'
import { containerVariants } from "@/lib/constants";
import { Project } from "@prisma/client";

import { motion } from "framer-motion";
import ProjectCard from "./project-card";

export default function Projects({ projects }: Readonly<{ projects: Project[] }>) {
  return (
    <motion.div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {projects.map((project) => {
        return (
          <ProjectCard
            key={project.id}
            projectId={project?.id}
            title={project.title}
            createdAt={project.createdAt.toString()}
            isDelete={project?.isDeleted}
            slideData={project.slides}
                      themName={project.themeName}
                      />
        );
      })}
    </motion.div>
  );
}
