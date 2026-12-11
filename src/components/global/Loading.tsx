import LayoutContainer from "@/components/global/LayoutContainer";
import { Loader2 } from "lucide-react";
import React from "react";

export default function Loading() {
  return (
    <LayoutContainer>
      <div className="flex min-h-[60dvh] flex-col gap-2 grow my-auto justify-center items-center">
        <Loader2 className=" animate-spin w-16 h-16 stroke-1" />
        <h1>Loading</h1>
      </div>
    </LayoutContainer>
  );
}
