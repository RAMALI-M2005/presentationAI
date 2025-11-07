"use client";

import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { usePromptStore } from "@/store/usePromptStore";
import CreatePage from "./CreatePage/CreatePage";
import CreateAI from "./GenerateAI/CreateAI";
import ScratchPage from "./Scratch/ScratchPage";

export default function RenderPage() {
  const router = useRouter();

  const page = usePromptStore((state) => state.page);
  const setPage = usePromptStore((state) => state.setPage);

  const handleSelectOption = (option: string) => {
    if (option === "template") {
      router.push("/templates");
    } else if (option === "create-scratch") {
      setPage("create-scratch");
    } else {
      setPage("creative-ai");
    }
  };


  const renderStep = () => {
    switch (page) {
      case "create":
        return <CreatePage onSelectOption={handleSelectOption} />;
      case "creative-ai":
        return <CreateAI/>;
      case "create-scratch":
        return <ScratchPage/>;

      default:
        return null;
    }
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={page}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{ duration: 0.3 }}
      >
        {renderStep()}
      </motion.div>
    </AnimatePresence>
  );
}
