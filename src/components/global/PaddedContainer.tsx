import clsx from "clsx";
import React from "react";

interface props {
  children: React.ReactNode;
  className?: string;
}

const PaddedContainer: React.FC<props> = ({ children, className }) => {
  return (
    <div className={clsx("w-full min-w-0 px-4 py-6 md:overflow-auto md:px-24 md:py-16", className)}>
      {children}
    </div>
  );
};

export default PaddedContainer;
