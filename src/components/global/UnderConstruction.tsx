import React from "react";
import PaddedContainer from "./PaddedContainer";

export default function UnderConstruction() {
  return (
    <PaddedContainer className="text-center">
      <div className="text-3xl md:text-5xl mb-6">501 Not Implemented</div>
      <div className="text-lg md:text-xl">This feature will be available soon</div>
    </PaddedContainer>
  );
}
