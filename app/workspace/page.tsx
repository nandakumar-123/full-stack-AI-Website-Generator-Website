// app/workspace/page.tsx
import React, { Suspense } from "react";
import Hero from "../_components/Hero";

const WorkspacePage = () => {
  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        <Hero lookup={true} />
      </Suspense>
    </div>
  );
};

export default WorkspacePage;
