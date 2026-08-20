export function PyramidLogo({ size = 32 }: { size?: number }) {
  return (
    <div
      className="inline-flex items-center justify-center rounded-lg bg-primary shrink-0"
      style={{ width: size, height: size }}
    >
      <svg
        width={size * 0.5}
        height={size * 0.5}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden
      >
        <path
          d="M12 3 L21 20 H3 Z"
          fill="var(--primary-foreground)"
        />
      </svg>
    </div>
  );
}
