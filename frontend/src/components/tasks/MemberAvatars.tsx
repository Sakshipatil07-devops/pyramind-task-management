import { Avatar } from "@/components/ui/Avatar";
import type { User } from "@/lib/types";

export function MemberAvatars({
  members,
  max = 3,
}: {
  members: User[];
  max?: number;
}) {
  if (members.length === 0) {
    return <span className="text-xs text-muted">—</span>;
  }
  const shown = members.slice(0, max);
  const extra = members.length - shown.length;
  return (
    <div className="flex items-center -space-x-1.5">
      {shown.map((m) => (
        <Avatar key={m.id} user={m} size="sm" ring />
      ))}
      {extra > 0 && (
        <div className="h-6 w-6 rounded-full bg-surface-hover border-2 border-surface flex items-center justify-center text-[10px] font-medium text-muted-strong">
          +{extra}
        </div>
      )}
    </div>
  );
}
