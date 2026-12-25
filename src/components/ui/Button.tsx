// reusable Button ui component
// Three types of Button (primary, secondary, choice)
import type { MouseEventHandler, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "choice";

interface ButtonProps {
  label: string;
  variant?: ButtonVariant;
  type?: "button" | "submit" | "reset";
  onClick?: MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean;
  icon?: ReactNode;
}

const baseStyles =
  "inline-flex items-center justify-center gap-2 h-12 px-5 rounded-button text-base font-semibold transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
const variantStyles: Record<ButtonVariant, string> = {
  primary: "bg-primary text-white enabled:hover:bg-primary-dark",

  secondary: "bg-white text-ink border border-line enabled:hover:bg-background",

  choice:
    "bg-primary-light text-primary-dark border border-primary-border enabled:hover:bg-primary-border",
};

const Button = ({
  label,
  variant = "primary",
  type = "button",
  onClick,
  disabled = false,
  icon,
}: ButtonProps) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variantStyles[variant]}`}
    >
      {label}
      {icon}
    </button>
  );
};

export default Button;
