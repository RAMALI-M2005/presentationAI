"use client";
import { itemVariants, themes } from "@/lib/constants";
import { useSlideStore } from "@/store/useSlideStore";
import { JsonValue } from "@prisma/client/runtime/library";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import ThumnailPreview from "./thumnail-preview";
import { timeAgo } from "@/lib/helpers";
import AlertDialogBox from "../alert-dialog";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { deleteProject, recoverProject } from "@/actions/project";

type Props = {
  projectId: string;
  title: string;
  createdAt: string;
  isDelete?: boolean;
  slideData: JsonValue;
  themName: string;
};

export default function ProjectCard({
  projectId,
  title,
  createdAt,
  isDelete,
  slideData,
  themName,
}: Readonly<Props>) {
  const setSlides = useSlideStore((state) => state.setSlides);
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  const handleNavigation = () => {
    setSlides(JSON.parse(JSON.stringify(slideData)));
    router.push(`/presentation/${projectId}`);
  };

  const theme = themes.find((theme) => theme.name === themName) || themes[0];

  const handleRecover = async () => {
    setLoading(true);
    if (!projectId) {
      setLoading(false);
      toast.error("Error", {
        description: "Project not found",
      });
      return;
    }

    try {
      const res = await recoverProject(projectId);

      if (res.status !== 200) {
                 toast.error("Oppse!", {
        description: res.error || "something went wrong.try again",
      });
      return;
      }
      setOpen(false);
      router.refresh();
      toast.success("Success", {
        description: "project recovered successfully",
      });
    } catch {
         toast.error("Oppse!", {
        description: "something went wrong.try again",
      });
    }
  };

  const handleDelete = async ()=>{
      setLoading(true);
    if (!projectId) {
      setLoading(false);
      toast.error("Error", {
        description: "Project not found",
      });
      return;
    }

    try {

        const res = await deleteProject(projectId);
         if (res.status !== 200) {
                 toast.error("Oppse!", {
        description: res.error || "Failed to delete the project",
      });
      return;
      }
      setOpen(false);
      router.refresh();
      toast.success("Success", {
        description: "project deleted successfully",
      });
        
    } catch {
           toast.error("Oppse!", {
        description: "something went wrong.try again",
      });
    }
  }

  return (
    <motion.div
      variants={itemVariants}
      className={`group w-full flex flex-col gap-y-3 rounded-xl p-3 transition-colors ${
        !isDelete && "hover:bg-muted/50"
      }`}
    >
      <Button
        className="relative aspect-16/10 overflow-hidden rounded-lg cursor-pointer"
        onClick={() => handleNavigation()}
      >
        {/* <ThumnailPreview
          theme={theme}
          //  slide={JSON.parse(JSON.stringify(slideData))?.[0]}
        /> */}
      </Button>
      <div className="w-full">
        <div className="space-y-1">
          <h3 className="font-semibold text-base text-primary line-clamp-1">
            {title}
          </h3>
          <div className="flex w-full justify-between items-center gap-2">
            <p
              className="text-sm text-muted-foreground"
              suppressHydrationWarning
            >
              {timeAgo(createdAt)}
            </p>
            {isDelete ? (
              <AlertDialogBox
                className="bg-green-500 text-white dark:bg-green-600 hover:bg-green-600 dark:hover:bg-green-700"
                description="This will recover your project and restore your data."
                loading={loading}
                open={open}
                handleOpen={() => setOpen(!open)}
                onClick={handleRecover}
              >
                <Button
                  className="bg-background-80 dark:hover:bg-background-90"
                  variant="ghost"
                  size="sm"
                  disabled={loading}
                >
                  Recover
                </Button>
              </AlertDialogBox>
            ) : (
             <AlertDialogBox
                className="bg-red-500 text-white dark:bg-red-600 hover:bg-red-600 dark:hover:bg-red-700"
                description="This will delete your project and send to trash."
                loading={loading}
                open={open}
                handleOpen={() => setOpen(!open)}
                onClick={handleDelete}
              >
                <Button
                  className="bg-background-80 dark:hover:bg-background-90"
                  variant="ghost"
                  size="sm"
                  disabled={loading}
                >
                  Delete
                </Button>
              </AlertDialogBox>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
