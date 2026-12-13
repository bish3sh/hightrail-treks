import React from "react";

const variants = {
  solid: "bg-primary text-main2 border-primary hover:bg-secondary",
  reverse: "bg-main2 text-primary border-primary hover:bg-sub2",  
  outline: "bg-transparent text-primary border-2 border-primary hover:bg-primary hover:text-white",
  subtle: "bg-main2 text-main border border-main/15 hover:border-primary/60 hover:text-primary",
  glass: "bg-white/10 backdrop-blur-md text-white hover:bg-white/20 hover:border-white/40 transition-all duration-200"
};

const sizes = {
  sm: "px-4 py-1.5 text-sm gap-1.5",
  md: "px-8 py-2 text-base gap-2",
  lg: "px-10 py-3.5 text-lg gap-2.5",
};

const Button = ({
  label,
  variant = "solid",
  size = "md",
  href,
  icon,
  onClick,
  type = "button",
  disabled = false,
  className = "",
}) => {
  const classes = `inline-flex items-center justify-center rounded-full font-medium transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${sizes[size]} ${variants[variant]} ${className}`;

  const content = (
    <>
      <span>{label}</span>
      {icon && <span>{icon}</span>}
    </>
  );

  // If an href is given, render a link instead of a button
  if (href) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {content}
    </button>
  );
};

export default Button;