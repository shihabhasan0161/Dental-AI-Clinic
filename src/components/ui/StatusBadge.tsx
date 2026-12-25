// Reusable StatusBadge ui component
type BadgeVariant = "positive" | "review" | "neutral" | "info" | "danger";

interface StatusBadgeProps {
  label: string;
  variant?: BadgeVariant;
}

const baseStyles =
  "inline-flex items-center justify-center h-7 px-[11px] rounded-full text-[13px] font-semibold whitespace-nowrap";

const variantStyles: Record<BadgeVariant, string> = {
  positive: "bg-status-positive-bg text-status-positive-text",
  review: "bg-status-review-bg text-status-review-text",
  neutral: "bg-status-neutral-bg text-status-neutral-text",
  info: "bg-status-info-bg text-status-info-text",
  danger: "bg-status-danger-bg text-status-danger-text",
};

const StatusBadge = ({ label, variant = "neutral" }: StatusBadgeProps) => {
  return (
    <span className={`${baseStyles} ${variantStyles[variant]}`}>{label}</span>
  );
};

export default StatusBadge;
