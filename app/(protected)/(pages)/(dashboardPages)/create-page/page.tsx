import { Suspense } from "react";
import CreatePageSkeleton from "./_components/CreatePage/create-page-skeleton";
import RenderPage from "./_components/RenderPage";




export default function Page ()  {
  return (
    <main className="w-full h-full pt-4">
        <Suspense fallback={<CreatePageSkeleton/>}>
            <RenderPage/>
        </Suspense>
    </main>
  );
};
