import { Check, User } from "lucide-react";
import { FC } from "react";

import { cn } from "@/lib/utils";

import { Badge } from "@/components/ui/badge";

import type { KutumbaMember } from "@/types/kutumba";

interface MemberCardProps {
  member: KutumbaMember;
  selected: boolean;
  onSelect: () => void;
}

const MemberCard: FC<MemberCardProps> = ({ member, selected, onSelect }) => {
  const genderLabel =
    { M: "Male", F: "Female", O: "Other" }[member.gender] ?? member.gender;

  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={cn(
        "bg-card text-card-foreground hover:border-primary-500 focus-visible:outline-ring flex w-full items-start gap-3 rounded-lg border p-4 text-left text-sm shadow-xs outline-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2",
        selected
          ? "border-primary bg-primary/5 ring-primary ring-1"
          : "border-border",
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "flex size-10 shrink-0 items-center justify-center rounded-md [&>svg]:size-5",
          selected
            ? "bg-primary-100 text-primary-800 dark:bg-primary-400/15 dark:text-primary-300"
            : "bg-muted text-muted-foreground",
        )}
      >
        {selected ? <Check /> : <User />}
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="flex items-center justify-between gap-2">
          <span className="text-foreground truncate font-semibold">
            {member.name}
          </span>
          {member.relation_name && (
            <Badge variant="secondary" size="sm">
              {member.relation_name}
            </Badge>
          )}
        </span>
        <span className="text-muted-foreground grid grid-cols-2 gap-x-4 gap-y-0.5 text-xs">
          {member.date_of_birth && <span>DOB: {member.date_of_birth}</span>}
          {member.gender && <span>Gender: {genderLabel}</span>}
          {member.mobile_no && <span>Mobile: {member.mobile_no}</span>}
          {member.rc_number && <span>RC: {member.rc_number}</span>}
          {member.pincode && <span>Pincode: {member.pincode}</span>}
          {member.health_id && (
            <span className="col-span-2">Health ID: {member.health_id}</span>
          )}
          {member.education_id && (
            <span className="col-span-2">
              Education ID: {member.education_id}
            </span>
          )}
        </span>
      </span>
    </button>
  );
};

export default MemberCard;
