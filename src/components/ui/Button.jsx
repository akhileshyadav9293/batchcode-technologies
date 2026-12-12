import Link from "next/link";

export default function Button({
  variant = "primary",
  href,
  type = "button",
  className = " cursor-pointer",
  children,
  ...props
}) {
  const variantClass =
    variant === "secondary" ? "button-secondary" : "button-primary";
  const classes = `${variantClass} ${className}`.trim();

  if (href !== undefined) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
