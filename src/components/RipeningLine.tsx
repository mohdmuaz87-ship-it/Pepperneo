type RipeningLineProps = {
  className?: string;
  size?: "sm" | "md" | "lg";
  /** Active step index 0–3 for How it works markers. */
  activeIndex?: number | null;
  onDark?: boolean;
};

const sizes = {
  sm: "h-2 w-2",
  md: "h-2.5 w-2.5",
  lg: "h-3.5 w-3.5",
} as const;

const colours = [
  "bg-[var(--ripening-green)]",
  "bg-[var(--ripening-red)]",
  "bg-[var(--ripening-black)]",
  "bg-[var(--ripening-white)]",
] as const;

/**
 * Four circles: green → red → black → white. Use sparingly.
 */
export function RipeningLine({
  className = "",
  size = "sm",
  activeIndex = null,
  onDark = false,
}: RipeningLineProps) {
  const dot = sizes[size];
  const whiteBorder = onDark
    ? "border border-white/80"
    : "border border-ink";
  const blackOnDark = onDark
    ? "bg-[var(--ripening-black)] ring-1 ring-white/35"
    : "bg-[var(--ripening-black)]";

  return (
    <span
      className={`inline-flex items-center gap-1.5 ${className}`}
      aria-hidden="true"
    >
      {colours.map((colour, index) => {
        const isWhite = index === 3;
        const isBlack = index === 2;
        const isActive = activeIndex === index;
        const fill = isBlack && onDark ? blackOnDark : colour;
        return (
          <span
            key={colour}
            className={`${dot} rounded-full ${fill} ${isWhite ? whiteBorder : ""} ${
              isActive ? "ripening-active ring-2 ring-honey/70 ring-offset-2" : ""
            } ${isActive && onDark ? "ring-offset-transparent" : ""}`}
          />
        );
      })}
    </span>
  );
}

type RipeningDividerProps = {
  className?: string;
};

/** Quiet section divider using the ripening motif. */
export function RipeningDivider({ className = "" }: RipeningDividerProps) {
  return (
    <div
      className={`flex items-center gap-4 py-2 ${className}`}
      aria-hidden="true"
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-ink/15 to-transparent" />
      <RipeningLine size="sm" />
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-ink/15 to-transparent" />
    </div>
  );
}
