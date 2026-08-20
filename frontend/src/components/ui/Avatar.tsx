import type { User } from "@/lib/types";

const SIZE_CLASSES = {
  xs: "h-5 w-5 text-[10px]",
  sm: "h-6 w-6 text-[11px]",
  md: "h-8 w-8 text-xs",
  lg: "h-10 w-10 text-sm",
};

function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function Avatar({
  user,
  size = "md",
  ring = false,
}: {
  user: Pick<User, "fullName" | "avatarColor">;
  size?: keyof typeof SIZE_CLASSES;
  ring?: boolean;
}) {
  return (
    <div
      className={`shrink-0 inline-flex items-center justify-center rounded-full font-semibold text-white select-none ${
        SIZE_CLASSES[size]
      } ${ring ? "ring-2 ring-surface" : ""}`}
      style={{ backgroundColor: user.avatarColor }}
      title={user.fullName}
    >
      {initials(user.fullName)}
    </div>
  );
}
