import React from "react";

interface props {
  children: React.ReactNode;
}

const LayoutContainer: React.FC<props> = ({ children }) => {
  return <div className="w-full min-w-0 flex overflow-x-clip">{children}</div>;
};

export default LayoutContainer;
