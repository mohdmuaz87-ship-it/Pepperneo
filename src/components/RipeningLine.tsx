type RipeningLineProps = {
  className?: string;
  size?: "sm" | "md";
};

const sizes = {
  sm: "h-2 w-2",
  md: "h-2.5 w-2.5",
} as const;

/**
 * Four circles: green → red → black → white. Use sparingly.
 */
export function RipeningLine({ className = "", size = "sm" }: RipeningLineProps) {
  const dot = sizes[size];
  return (
    <span
      className={`inline-flex items-center gap-1.5 ${className}`}
      aria-hidden="true"
    >
      <span
        className={`${dot} rounded-full bg-[var(--ripening-green)]`}
      />
      <span
        className={`${dot} rounded-full bg-[var(--ripening-red)]`}
      />
      <span
        className={`${dot} rounded-full bg-[var(--ripening-black)]`}
      />
      <span
        className={`${dot} rounded-full border border-ink bg-[var(--ripening-white)]`}
      />
    </span>
  );
}
