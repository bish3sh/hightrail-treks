import React from "react";

// Each value is a CSS variable set up in layout.jsx
const fonts = {
  inter: "var(--font-inter)",
  oswald: "var(--font-oswald)",
};

const sizes = {
  xs: "text-xs",
  sm: "text-sm",
  md: "text-sm md:text-base",
  lg: "text-base md:text-lg",
};

const Paragraph = ({
  children,
  as: Tag = "p", // p, span, div...
  size = "md", // xs | sm | md | lg
  font = "inter", // key from the fonts object above
  className = "",
}) => {
  return (
    <Tag
      style={{ fontFamily: fonts[font] }}
      className={`leading-relaxed ${sizes[size]} ${className}`}
    >
      {children}
    </Tag>
  );
};

export default Paragraph;