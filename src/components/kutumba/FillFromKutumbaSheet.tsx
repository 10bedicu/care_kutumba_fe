import { useMutation } from "@tanstack/react-query";
import { CircleAlert, Search, Users } from "lucide-react";
import { FC, useState } from "react";

import { RC_NUMBER_LENGTH } from "@/lib/constants";
import { parseHttpError } from "@/lib/errors";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetBody,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Spinner } from "@/components/ui/spinner";

import { kutumbaApis } from "@/apis/kutumba";
import type { KutumbaMember } from "@/types/kutumba";

import MemberCard from "./MemberCard";
import MemberCardSkeleton from "./MemberCardSkeleton";

interface FillFromKutumbaSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onMemberSelect: (member: KutumbaMember, allMembers: KutumbaMember[]) => void;
  title?: string;
  confirmLabel?: string;
}

const FillFromKutumbaSheet: FC<FillFromKutumbaSheetProps> = ({
  open,
  onOpenChange,
  onMemberSelect,
  title = "Fill from Kutumba",
  confirmLabel = "Register Patient",
}) => {
  const [rcNumber, setRcNumber] = useState("");
  const [selectedMemberIndex, setSelectedMemberIndex] = useState<number | null>(
    null,
  );

  const lookupMutation = useMutation({
    mutationFn: kutumbaApis.lookupByRcNumber,
    onSuccess: () => {
      setSelectedMemberIndex(null);
    },
  });

  const isRcNumberComplete = rcNumber.length === RC_NUMBER_LENGTH;

  const handleSearch = () => {
    if (!isRcNumberComplete || lookupMutation.isPending) return;
    lookupMutation.mutate({ rc_number: rcNumber });
  };

  const handleConfirm = () => {
    if (selectedMemberIndex !== null && members[selectedMemberIndex]) {
      onMemberSelect(members[selectedMemberIndex], members);
      onOpenChange(false);
    }
  };

  const members = lookupMutation.data?.members ?? [];
  const showMemberCardSkeletons = lookupMutation.isPending;

  return (
    <Sheet
      open={open}
      onOpenChange={(isOpen) => {
        if (!isOpen) setSelectedMemberIndex(null);
        onOpenChange(isOpen);
      }}
    >
      <SheetContent side="right" size="md">
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription>
            Enter a Ration Card number to search for family members in the
            Kutumba database.
          </SheetDescription>
        </SheetHeader>

        <Field className="shrink-0 px-4 pt-4">
          <FieldLabel htmlFor="rc-number">Ration Card Number</FieldLabel>
          <Field orientation="horizontal">
            <Input
              id="rc-number"
              inputMode="numeric"
              placeholder="Enter Ration Card number"
              aria-describedby="rc-number-hint"
              value={rcNumber}
              onChange={(e) =>
                setRcNumber(
                  e.target.value.replace(/\D/g, "").slice(0, RC_NUMBER_LENGTH),
                )
              }
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSearch();
              }}
            />
            <Button
              onClick={handleSearch}
              disabled={!isRcNumberComplete || lookupMutation.isPending}
            >
              {lookupMutation.isPending ? <Spinner /> : <Search />}
              Search
            </Button>
          </Field>
          <FieldDescription
            id="rc-number-hint"
            className="flex justify-between gap-2"
          >
            <span>{RC_NUMBER_LENGTH}-digit number</span>
            <span className="tabular-nums">
              {rcNumber.length}/{RC_NUMBER_LENGTH}
            </span>
          </FieldDescription>
        </Field>

        <SheetBody>
          <div className="space-y-3">
            {showMemberCardSkeletons && (
              <>
                {Array.from({ length: 3 }, (_, index) => (
                  <MemberCardSkeleton key={index} />
                ))}
                <p className="text-muted-foreground px-1 text-center text-sm">
                  Searching Kutumba database...
                </p>
              </>
            )}

            {lookupMutation.isError &&
              (() => {
                const { message, referenceId } = parseHttpError(
                  lookupMutation.error,
                  "Failed to fetch members. Please try again.",
                );
                return (
                  <Alert variant="destructive">
                    <CircleAlert />
                    <AlertTitle>{message}</AlertTitle>
                    {referenceId && (
                      <AlertDescription>
                        Reference: {referenceId}
                      </AlertDescription>
                    )}
                  </Alert>
                );
              })()}

            {lookupMutation.isSuccess &&
              !showMemberCardSkeletons &&
              members.length === 0 && (
                <EmptyState
                  icon={<Users />}
                  title="No members found"
                  description="No members were found for this Ration Card number."
                />
              )}

            {!showMemberCardSkeletons &&
              members.map((member, index) => (
                <MemberCard
                  key={member.health_id || index}
                  member={member}
                  selected={selectedMemberIndex === index}
                  onSelect={() => setSelectedMemberIndex(index)}
                />
              ))}
          </div>
        </SheetBody>

        {members.length > 0 && (
          <SheetFooter>
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleConfirm}
              disabled={selectedMemberIndex === null}
            >
              {confirmLabel}
            </Button>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
};

export default FillFromKutumbaSheet;
