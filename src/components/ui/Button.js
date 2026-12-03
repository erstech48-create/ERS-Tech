import React from "react";
import Link from "next/link";

const SIZE_CLASSES = {
  sm: "ers-btn--sm",
  md: "",
  lg: "ers-btn--lg",
};

export default function Button({
  href,
  onClick,
  variant = "primary",
  size = "md",
  dark = false,
  className = "",
  type = "button",
  children,
  ...props
}) {
  const variantClass =
    variant === "ghost"
      ? dark
        ? "ers-btn--ghost ers-btn--ghost-dark"
        : "ers-btn--ghost"
      : "";
  const sizeClass = SIZE_CLASSES[size] || "";
  const classes = `ers-btn ${variantClass} ${sizeClass} ${className}`.trim();

  if (href) {
    return (
      <Link href={href} onClick={onClick} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} {...props}>
      {children}
    </button>
  );
}
