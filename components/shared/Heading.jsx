import React from "react";
import { twMerge } from "tailwind-merge";

const sizes = {
  sm: "text-xl md:text-2xl",
  md: "text-2xl md:text-4xl",
  lg: "text-4xl md:text-6xl",
  xl: "text-5xl md:text-7xl",
  hero: "text-[28.3vw]", // giant hero text, scales with screen width
};

const Heading = ({
  as: Tag = "h1",
  size = "md",
  children,
  className = "",
  ...props
}) => {
  return (
    <Tag className={twMerge("font-heading", sizes[size], className)} {...props}>
      {children}
    </Tag>
  );
};

export default Heading;
